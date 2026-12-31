# frozen_string_literal: true

module AxoDiagrams
  # Reads the visible geometry and the camera. Never changes the model.
  # Lengths are inches as in the SketchUp API; the page converts to metres.
  class Extractor
    INCH = 0.0254

    def initialize(model, view)
      @model = model
      @view = view
      @defs = []
      @cache = {}
      @inst = []
      @layers = []
      @layer_index = {}
      @names = {}
      @alts = []
    end

    def scene
      walk(@model.entities, Geom::Transformation.new, '', nil, 'root', [], nil)
      b = @model.bounds
      { v: 1, title: clean(@model.title), origin: b.empty? ? [0, 0, 0] : xyz(b.center),
        cam: camera, defs: @defs, inst: @inst, layers: @layers, names: @names, alts: @alts }
    end

    def camera
      c = @view.camera
      w = @view.vpwidth.to_f
      h = @view.vpheight.to_f
      out = { eye: xyz(c.eye), target: xyz(c.target), up: c.up.to_a.map(&:to_f), persp: c.perspective?, w: w, h: h }
      if c.perspective?
        fov = c.fov.to_f
        unless c.fov_is_height?
          fov = 2 * Math.atan(Math.tan(fov * Math::PI / 360) * h / w) * 180 / Math::PI
        end
        out[:fov] = fov
      else
        out[:height] = c.height.to_f
      end
      out
    end

    private

    def xyz(p)
      p.to_a.map(&:to_f)
    end

    def shown?(e)
      return false if e.hidden?

      layer = e.layer
      return true unless layer
      return false unless layer.visible?

      folder = layer.respond_to?(:folder) ? layer.folder : nil
      while folder
        return false unless folder.visible?

        folder = folder.folder
      end
      true
    end

    # Index of the entity's layer (tag) in the list sent to the page; -1 when it has none of its own.
    def layer_of(e)
      layer = e.layer
      return -1 if layer.nil? || layer == @model.layers[0]

      @layer_index[layer.name] ||= (@layers << clean(layer.name)).length - 1
    end

    def color_of(material)
      return -1 unless material

      c = material.color
      (c.red << 16) | (c.green << 8) | c.blue
    end

    # 1 is solid, 0 is clear.
    def alpha_of(material)
      return 1 unless material

      material.alpha.to_f.round(3)
    end

    # Names from old files may hold broken bytes, which cannot be sent.
    def clean(s)
      s.to_s.dup.force_encoding('UTF-8').scrub('?')
    end

    # `material`: of the group around it, for faces that have none of their own.
    # `pivot`: where the thing around it stands, when it always turns to the viewer; the page goes on turning it.
    # A group whose name starts like this holds alternatives: each group in it is one, also when it is hidden.
    HOLDER = /\A\s*(חלופות|אלטרנטיבות|alternatives)/i

    # `set`: the alternatives of the group whose content this is; false inside an alternative, where no more are looked for.
    def walk(entities, tr, path, material, cache_key, layers, pivot, set = nil)
      index = @cache[cache_key] ||= pack(entities)
      unless index == :empty
        one = { d: index, t: tr.to_a.map(&:to_f), k: path, c: color_of(material), a: alpha_of(material), l: layers }
        one[:r] = pivot if pivot
        @inst << one
      end
      entities.each do |e|
        next unless e.is_a?(Sketchup::Group) || e.is_a?(Sketchup::ComponentInstance)
        seen = shown?(e)
        next unless seen || set

        d = e.definition
        turns = d.behavior.always_face_camera?
        local = turns ? facing(e.transformation, tr) : e.transformation
        own = layer_of(e)
        key = path.empty? ? e.persistent_id.to_s : "#{path}/#{e.persistent_id}"
        name = name_of(e)
        @names[key] = name unless name.empty?
        set[:o] << { k: key, n: name, v: seen } if set
        inner = set ? false : set
        @alts << (inner = { k: key, n: name.strip, o: [] }) if set.nil? && name =~ HOLDER
        walk(d.entities, tr * local, key, e.material || material, d.entityID, own.negative? ? layers : layers | [own],
             pivot || (turns ? xyz((tr * local).origin) : nil), inner)
      end
    end

    # What the user called it; a component without a name of its own goes by its definition.
    def name_of(e)
      own = clean(e.name).strip
      return own unless own.empty? && !e.is_a?(Sketchup::Group)

      clean(e.definition.name).strip
    end

    # 2D trees and people are turned towards the viewer, as SketchUp draws them.
    def facing(local, parent)
      dir = parent.inverse * @view.camera.direction
      flat = Geom::Vector3d.new(dir.x, dir.y, 0)
      return local if flat.length < 1e-6

      z = Geom::Vector3d.new(0, 0, 1)
      y = flat.normalize
      sx = local.xaxis.length
      sz = local.zaxis.length
      # Uniform scale may be stored in the last element of the matrix.
      w = local.to_a[15].to_f
      Geom::Transformation.axes(local.origin, y * z, y, z) * Geom::Transformation.scaling(sx / w, sx / w, sz / w)
    end

    def pack(entities)
      pos = []
      tri_face = []
      pids = []
      colors = []
      alphas = []
      edges = []
      face_layers = []
      edge_layers = []
      edge_ids = []
      entities.each do |e|
        if e.is_a?(Sketchup::Face)
          next unless shown?(e)

          mesh = e.mesh(0)
          pts = mesh.points
          mesh.polygons.each do |poly|
            idx = poly.map { |i| i.abs - 1 }
            (1..idx.length - 2).each do |k|
              [idx[0], idx[k], idx[k + 1]].each { |i| pos.concat(xyz(pts[i])) }
              tri_face << pids.length
            end
          end
          pids << e.persistent_id
          colors << color_of(e.material)
          alphas << alpha_of(e.material)
          face_layers << layer_of(e)
        elsif e.is_a?(Sketchup::Edge)
          next if e.soft? || e.smooth? || !shown?(e)

          edges.concat(xyz(e.start.position)).concat(xyz(e.end.position))
          edge_layers << layer_of(e)
          edge_ids << e.persistent_id
        end
      end
      return :empty if pos.empty? && edges.empty?

      # Points are stored relative to a local origin so that models drawn at
      # map coordinates keep their precision in 32-bit floats.
      o = (pos.empty? ? edges : pos)[0, 3]
      @defs << { o: o, p: b64(shift(pos, o), 'e*'), f: b64(tri_face, 'V*'), fp: pids, fc: colors, fa: alphas, fl: face_layers, el: edge_layers, ep: edge_ids, e: b64(shift(edges, o), 'e*') }
      @defs.length - 1
    end

    def shift(a, o)
      a.each_with_index.map { |v, i| v - o[i % 3] }
    end

    def b64(a, fmt)
      [a.pack(fmt)].pack('m0')
    end
  end
end
