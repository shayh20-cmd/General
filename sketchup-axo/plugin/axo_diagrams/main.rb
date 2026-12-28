# frozen_string_literal: true

require 'json'
require_relative 'extract'

module AxoDiagrams
  DICT = 'AxoDiagrams'
  CHUNK = 400_000
  # Ruby on Windows can mislabel non-ASCII paths, e.g. a Hebrew user name.
  DIR = __dir__.dup.force_encoding('UTF-8')

  class << self
    def open
      if @dialog && @dialog.visible?
        @dialog.bring_to_front
        return
      end
      @model = Sketchup.active_model
      @dialog = UI::HtmlDialog.new(
        dialog_title: 'סכימות אקסונומטריות', preferences_key: 'AxoDiagrams.v1',
        width: 1360, height: 860, min_width: 900, min_height: 600,
        resizable: true, style: UI::HtmlDialog::STYLE_DIALOG
      )
      callbacks(@dialog)
      @dialog.set_file(File.join(DIR, 'ui', 'index.html'))
      @dialog.show
    end

    def close
      @dialog.close if @dialog && @dialog.visible?
      @dialog = nil
    end

    def callbacks(dlg)
      on(dlg, 'ready') { send_scene(true) }
      on(dlg, 'refresh') { send_scene(false) }
      on(dlg, 'refresh_view') do
        send_data('camera', Extractor.new(@model, @model.active_view).camera)
      end
      on(dlg, 'set_view') { |json| set_view(JSON.parse(json)) }
      on(dlg, 'save_state') { |json| save_state(json) }
      on(dlg, 'export_begin') do |name, multi, ext|
        # Outside the callback: a native window inside it can hang on macOS.
        UI.start_timer(0, false) { guard { export_begin(name, multi, ext) } }
      end
      on(dlg, 'export_file') { |name| @export_name = safe_name(name); @export_data = +'' }
      on(dlg, 'export_chunk') { |s| @export_data << s }
      on(dlg, 'export_write') { export_write }
      on(dlg, 'export_done') { UI.openURL("file:///#{@export_dir}") if @export_dir }
    end

    def on(dlg, name)
      dlg.add_action_callback(name) { |_ctx, *args| guard { yield(*args) } }
    end

    def guard
      yield
    rescue StandardError => e
      puts "Axo Diagrams: #{e.class}: #{e.message}", e.backtrace.first(8)
      js("AXO.error(#{"#{e.class}: #{e.message}".to_json})")
    end

    def js(code)
      @dialog.execute_script(code) if @dialog
    end

    def send_data(kind, data)
      json = JSON.generate(data)
      js("AXO.begin(#{kind.to_json})")
      (0...json.length).step(CHUNK) { |i| js("AXO.chunk(#{json[i, CHUNK].to_json})") }
      js('AXO.end()')
    end

    def send_scene(with_state)
      data = Extractor.new(@model, @model.active_view).scene
      if with_state
        data[:state] = @model.get_attribute(DICT, 'state')
        saved = Sketchup.read_default(DICT, 'office')
        data[:office] = saved && saved.unpack1('m0').force_encoding('UTF-8')
      end
      send_data('scene', data)
    end

    # Turns the SketchUp window to an angle saved in the diagrams. Only on request.
    def set_view(c)
      view = @model.active_view
      cam = Sketchup::Camera.new(Geom::Point3d.new(*c['eye']), Geom::Point3d.new(*c['target']), Geom::Vector3d.new(*c['up']), c['persp'])
      c['persp'] ? cam.fov = c['fov'] : cam.height = c['height']
      view.camera = cam
      now = view.camera
      return unless c['persp'] && !now.fov_is_height?

      now.fov = 2 * Math.atan(Math.tan(c['fov'] * Math::PI / 360) * view.vpwidth / view.vpheight) * 180 / Math::PI
    end

    # The diagrams are kept as one attribute in the SKP file; no geometry changes.
    def save_state(json)
      state = JSON.parse(json)
      @model.start_operation('Axo Diagrams', true, false, true)
      @model.set_attribute(DICT, 'state', json)
      @model.commit_operation
      office = JSON.generate(state.select { |k, _| %w[v arrowTypes fillTypes style].include?(k) })
      Sketchup.write_default(DICT, 'office', [office].pack('m0'))
    end

    def safe_name(name)
      s = name.to_s.gsub(%r{[\\/:*?"<>|\x00-\x1f]}, ' ').strip.sub(/\A\.+/, '').sub(/[. ]+\z/, '')
      s.empty? ? 'diagram' : s[0, 80]
    end

    def export_begin(name, multi, ext = nil)
      ext = ext == 'mp4' ? 'mp4' : 'png'
      @export_path = @export_dir = nil
      if multi
        base = UI.select_directory(title: 'תיקייה לייצוא')
        if base
          @export_dir = File.join(base, "axo_#{Time.now.strftime('%Y-%m-%d_%H%M%S')}")
          Dir.mkdir(@export_dir)
        end
      else
        @export_path = UI.savepanel(ext == 'mp4' ? 'שמירת סרטון' : 'שמירת תמונה', '', "#{safe_name(name)}.#{ext}")
        @export_path += ".#{ext}" if @export_path && File.extname(@export_path).downcase != ".#{ext}"
      end
      js("AXO.exportReady(#{@export_path || @export_dir ? true : false})")
    end

    def export_write
      path = @export_path || File.join(@export_dir, "#{@export_name}.png")
      File.binwrite(path, @export_data.unpack1('m0'))
      @export_data = nil
    end
  end

  # A dialog left open must not write one file's diagrams into another file.
  class Observer < Sketchup::AppObserver
    def onNewModel(_model)
      AxoDiagrams.close
    end

    def onOpenModel(_model)
      AxoDiagrams.close
    end
  end

  unless file_loaded?(__FILE__)
    cmd = UI::Command.new('סכימות אקסונומטריות') { AxoDiagrams.open }
    cmd.tooltip = 'סכימות אקסונומטריות'
    cmd.small_icon = File.join(DIR, 'icon24.png')
    cmd.large_icon = File.join(DIR, 'icon48.png')
    UI.menu('Extensions').add_item(cmd)
    toolbar = UI::Toolbar.new('Axo Diagrams')
    toolbar.add_item(cmd)
    toolbar.restore
    Sketchup.add_observer(Observer.new)
    file_loaded(__FILE__)
  end
end
