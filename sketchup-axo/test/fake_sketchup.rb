# A small stand-in for the parts of the SketchUp API the plugin uses.
# It follows the documented behaviour; it is not SketchUp.
$LOAD_PATH.unshift(File.join(__dir__, 'stubs'))
require 'json'
module Geom
  class Vector3d
    attr_reader :x, :y, :z
    def initialize(x, y, z) = (@x, @y, @z = x.to_f, y.to_f, z.to_f)
    def to_a = [x, y, z]
    def length = Math.sqrt(x * x + y * y + z * z)
    def normalize = Vector3d.new(x / length, y / length, z / length)
    def *(o) = Vector3d.new(y * o.z - z * o.y, z * o.x - x * o.z, x * o.y - y * o.x)
  end
  class Point3d < Vector3d; end
  class Transformation
    def initialize(m = nil) = @m = m || [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1].map(&:to_f)
    def to_a = @m
    def self.move(x, y, z) = new([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1].map(&:to_f))
    def self.uniform(s) = new([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1.0 / s])
    def self.scaling(x, y, z) = new([x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1].map(&:to_f))
    def self.axes(o, x, y, z) = new([*x.to_a, 0, *y.to_a, 0, *z.to_a, 0, *o.to_a, 1].map(&:to_f))
    def origin = Point3d.new(*@m[12, 3].map { |v| v / @m[15] })
    def xaxis = Vector3d.new(*@m[0, 3])
    def zaxis = Vector3d.new(*@m[8, 3])
    def inverse # rigid moves only, enough here
      r = [0, 4, 8, 1, 5, 9, 2, 6, 10].map { |i| @m[i] }
      Transformation.new([*r[0, 3], 0, *r[3, 3], 0, *r[6, 3], 0, 0, 0, 0, 1])
    end
    def *(o)
      return Transformation.new((0..3).flat_map { |c| (0..3).map { |r| (0..3).sum { |k| @m[k * 4 + r] * o.to_a[c * 4 + k] } } }) if o.is_a?(Transformation)
      a = o.to_a
      Vector3d.new(*(0..2).map { |r| (0..2).sum { |k| @m[k * 4 + r] * a[k] } })
    end
  end
end
module Sketchup
  class AppObserver; end
  Color = Struct.new(:red, :green, :blue)
  Material = Struct.new(:color, :opacity) { def alpha = opacity || 1.0 }
  Layer = Struct.new(:shown, :folder, :name) { def visible? = shown }
  class Entity
    @@id = 100
    attr_accessor :layer, :material, :hidden, :persistent_id
    def initialize = (@persistent_id = (@@id += 1))
    def entityID = persistent_id
    def hidden? = !!hidden
  end
  Vertex = Struct.new(:position)
  class Edge < Entity
    attr_accessor :soft
    def initialize(a, b) = (super(); @a = a; @b = b)
    def start = Vertex.new(@a)
    def end = Vertex.new(@b)
    def soft? = !!soft
    def smooth? = false
  end
  Mesh = Struct.new(:points, :polygons)
  class Face < Entity
    def initialize(p) = (super(); @p = p)
    def mesh(_flags) = Mesh.new(@p, [(1..@p.length).map { |i| i.even? ? -i : i }])
  end
  Behavior = Struct.new(:face) { def always_face_camera? = face }
  class Definition < Entity
    attr_reader :entities, :behavior
    attr_accessor :name
    def initialize(e, face = false) = (super(); @entities = e; @behavior = Behavior.new(face))
  end
  class ComponentInstance < Entity
    attr_reader :definition, :transformation
    attr_accessor :name
    def initialize(d, t) = (super(); @definition = d; @transformation = t)
  end
  class Group < ComponentInstance; end
  Camera = Struct.new(:eye, :target, :up, :persp, :fov, :height) do
    def perspective? = persp
    def fov_is_height? = false
    def direction = Geom::Vector3d.new(*eye.to_a.zip(target.to_a).map { |a, b| b - a }).normalize
  end
  class Camera
    class << self
      alias full new
      def new(e, t, u, persp = true, fov = 30.0, height = 0.0) = full(e, t, u, persp, fov, height)
    end
  end
  View = Struct.new(:camera, :vpwidth, :vpheight)
  Bounds = Struct.new(:center) { def empty? = false }
  class Model
    attr_accessor :entities, :active_view, :bounds, :title, :attrs, :ops, :path
    def layers = (@layers ||= [Layer.new(true, nil, 'Untagged')])
    def initialize = (@attrs = {}; @ops = 0)
    def get_attribute(d, k) = @attrs[[d, k]]
    def set_attribute(d, k, v) = @attrs[[d, k]] = v
    def start_operation(*) = @ops += 1
    def commit_operation = true
  end
  class << self
    attr_accessor :active_model
    def defaults = @defaults ||= {}
    def read_default(a, b, d = nil) = defaults[[a, b]] || d
    def write_default(a, b, v) = defaults[[a, b]] = v
    def add_observer(_) = true
    def register_extension(_, _) = true
  end
end
module UI
  class HtmlDialog
    STYLE_DIALOG = 0
    attr_reader :sent, :cb
    def initialize(**) = (@sent = []; @cb = {})
    def add_action_callback(n, &b) = @cb[n] = b
    def set_file(_) = nil
    def show = @open = true
    def visible? = @open
    def close = @open = false
    def execute_script(s) = @sent << s
  end
  class Command
    attr_accessor :tooltip, :small_icon, :large_icon
    def initialize(_) = nil
  end
  class Toolbar
    def initialize(_) = nil
    def add_item(_) = nil
    def restore = nil
  end
  class << self
    attr_accessor :path
    def menu(_) = Toolbar.new('')
    def start_timer(*) = yield
    def savepanel(*) = path
    def select_directory(**) = path
    def openURL(_) = true
  end
end
def file_loaded?(_) = false
def file_loaded(_) = nil

M = 39.37007874015748
def pt(x, y, z) = Geom::Point3d.new(x * M, y * M, z * M)
# Box in metres as six faces and twelve edges.
def box(x0, x1, y0, y1, h, z = 0)
  c = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  f = [Sketchup::Face.new(c.map { |a, b| pt(a, b, z) }), Sketchup::Face.new(c.map { |a, b| pt(a, b, h) })]
  e = []
  4.times do |i|
    a, b = c[i], c[(i + 1) % 4]
    f << Sketchup::Face.new([pt(*a, z), pt(*b, z), pt(*b, h), pt(*a, h)])
    e << Sketchup::Edge.new(pt(*a, z), pt(*b, z)) << Sketchup::Edge.new(pt(*a, h), pt(*b, h)) << Sketchup::Edge.new(pt(*a, z), pt(*a, h))
  end
  f + e
end
def group(e, t = Geom::Transformation.new) = Sketchup::Group.new(Sketchup::Definition.new(e), t)

# A courtyard block far from the origin, as in models placed on survey coordinates.
def sample_model(persp: false)
  ox, oy = 180_000, 660_000
  mv = ->(x, y, z = 0) { Geom::Transformation.move(x * M, y * M, z * M) }
  hidden = group(box(-5, 5, -5, 5, 90), mv.(ox, oy)); hidden.layer = Sketchup::Layer.new(false, nil, 'כבוי')
  red = Sketchup::Material.new(Sketchup::Color.new(200, 40, 30))
  # One building: a group holding a shaft and a nested, uniformly scaled unit box.
  tower = group([group(box(-8, 8, -7, 7, 30)), group(box(-3, 3, -3, 3, 2), mv.(0, 0, 30) * Geom::Transformation.uniform(2))], mv.(ox - 22, oy + 15)); tower.material = red
  parts = [[-14, 2, 10, 22, 18], [10, 30, 10, 22, 24], [-30, -18, -22, 8, 18], [-18, 4, -22, -10, 9], [14, 30, -22, -10, 12]].map { |a| group(box(*a), mv.(ox, oy)) }
  # Two loose volumes drawn straight in the model, one with a soft edge.
  loose = box(ox - 80, ox - 55, oy - 20, oy + 20, 8) + box(ox + 55, ox + 80, oy - 20, oy + 20, 10)
  loose.grep(Sketchup::Edge).last.soft = true
  site = group([Sketchup::Face.new([pt(-42, -34, 0), pt(42, -34, 0), pt(42, 34, 0), pt(-42, 34, 0)])], mv.(ox, oy))
  # Layers: on a group, on a nested group inside it, and on a loose edge; one entity on the default layer.
  tag = ->(n) { Sketchup::Layer.new(true, nil, n) }
  tower.layer = tag.('מגדל'); tower.definition.entities.last.layer = tag.('גג'); site.layer = tag.('מגרש'); loose.grep(Sketchup::Edge).first.layer = tag.('קווי עזר')
  # Glass on a group, and on one loose face; only where a test asks for it.
  if ENV['GLASS']
    parts[4].material = Sketchup::Material.new(Sketchup::Color.new(120, 180, 200), 0.35)
    loose.first.material = Sketchup::Material.new(Sketchup::Color.new(120, 180, 200), 0.5)
  end
  tree = Sketchup::Definition.new([Sketchup::Face.new([pt(-2, 0, 0), pt(2, 0, 0), pt(2, 0, 6), pt(-2, 0, 6)])], true)
  tree_i = Sketchup::ComponentInstance.new(tree, mv.(ox + 6, oy + 2))
  m = Sketchup::Model.new
  m.title = 'בדיקה'; tower.name = 'מגדל'; parts[0].layer = m.layers[0]; m.entities = [tower, *parts, *loose, site, hidden, tree_i]
  if ENV['ALTS'] # three designs on one plot, as in the Outliner: one open, one hidden, one on a tag that is off
    alt = ['חלופה 10', 'חלופה 2', 'חלופה 1'].each_with_index.map { |n, i| group([group(box(50, 60, -20, 0, 20 + i * 10))], mv.(0, 0)).tap { |g| g.name = n } }
    alt[0].layer = Sketchup::Layer.new(false, nil, 'כבוי'); alt[2].hidden = true
    alt[2].definition.entities << group(box(0, 1, 0, 1, 5)).tap { |g| g.hidden = true }
    m.entities << group([*alt, Sketchup::Face.new([pt(48, -22, 0), pt(62, -22, 0), pt(62, 2, 0), pt(48, 2, 0)])], mv.(ox, oy)).tap { |g| g.name = 'חלופות צפון' }
  end
  m.bounds = Sketchup::Bounds.new(pt(ox, oy, 19))
  t = pt(ox, oy, 8); e = pt(ox + 150, oy - 150, 150)
  up = Geom::Vector3d.new(0, 0, 1)
  m.active_view = Sketchup::View.new(Sketchup::Camera.new(e, t, up, persp, 35.0, 110 * M), 1600, 900)
  m
end
