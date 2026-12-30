# frozen_string_literal: true

require 'json'
require_relative 'extract'

module AxoDiagrams
  DICT = 'AxoDiagrams'
  CHUNK = 400_000
  # Ruby on Windows can mislabel non-ASCII paths, e.g. a Hebrew user name.
  DIR = __dir__.dup.force_encoding('UTF-8')

  class << self
    # The diagrams in a window of their own, drawn by the Chrome or Edge of this computer.
    def open_window
      require_relative 'server'
      @server ||= Server.new(DIR) { |*a| answer(*a) }
      @timer ||= UI.start_timer(0.05, true) { @server.tick }
      close
      launch(@server.url)
    rescue StandardError, LoadError => e
      puts "Axo Diagrams: #{e.class}: #{e.message}"
      open
    end

    def launch(url)
      args = ["--app=#{url}", '--window-size=1500,950']
      if RUBY_PLATFORM.include?('darwin')
        app = ['Google Chrome', 'Microsoft Edge'].find { |n| File.exist?("/Applications/#{n}.app") }
        cmd = app && ['open', '-na', app, '--args', *args]
      else
        roots = %w[ProgramFiles ProgramFiles(x86) LOCALAPPDATA].map { |k| ENV[k] }.compact
        exe = ['Google/Chrome/Application/chrome.exe', 'Microsoft/Edge/Application/msedge.exe'].flat_map { |f| roots.map { |r| File.join(r, f) } }.find { |f| File.exist?(f) }
        cmd = exe && [exe, *args]
      end
      begin
        return Process.detach(Process.spawn(*cmd)) if cmd
      rescue SystemCallError => e
        puts "Axo Diagrams: #{e.message}"
      end
      UI.openURL(url)
    end

    # A call from the window. Only the last window that opened may write.
    def answer(name, client, body)
      if name == 'ready'
        @model = Sketchup.active_model
        @client = client
        @gone = 'moved'
      end
      return [409, @gone] unless client && client == @client

      case name
      when 'ready', 'refresh'
        [200, JSON.generate(scene_data(name == 'ready')), { 'X-Kind' => 'scene', 'X-Doc' => [@model.path.to_s].pack('m0') }]
      when 'refresh_view'
        [200, JSON.generate(Extractor.new(@model, @model.active_view).camera), { 'X-Kind' => 'camera' }]
      when 'set_view' then set_view(JSON.parse(body)); [200, '']
      when 'save_state' then save_state(body); [200, '']
      when 'open_model' then open_model; [200, '']
      when 'save_model' then [200, JSON.generate(save_model || {})]
      when 'alive'
        news = @news
        @news = nil
        [200, news ? JSON.generate(news) : '']
      else [404, '']
      end
    rescue StandardError => e
      puts "Axo Diagrams: #{e.class}: #{e.message}", e.backtrace.first(8)
      [500, "#{e.class}: #{e.message}"]
    end

    def open
      @client = nil
      @gone = 'moved'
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

    def model_changed
      close
      @client = nil
      @gone = 'other'
    end

    def callbacks(dlg)
      on(dlg, 'ready') { send_scene(true) }
      on(dlg, 'refresh') { send_scene(false) }
      on(dlg, 'refresh_view') do
        send_data('camera', Extractor.new(@model, @model.active_view).camera)
      end
      on(dlg, 'save_model') { r = save_model; r && tell(r) }
      on(dlg, 'open_model') { open_model(true) }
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
      send_data('scene', scene_data(with_state))
    end

    def scene_data(with_state)
      data = Extractor.new(@model, @model.active_view).scene
      if with_state
        data[:state] = @model.get_attribute(DICT, 'state')
        saved = Sketchup.read_default(DICT, 'office')
        data[:office] = saved && saved.unpack1('m0').force_encoding('UTF-8')
      end
      data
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

    # Another file, asked for from the diagrams. Outside the call, which must be answered first.
    # A timer whose block opens a native window can fire again meanwhile, so it works only once.
    def open_model(inside = false)
      return if @picking

      later { change_model(inside) }
    end

    def later
      @picking = true
      begun = false
      UI.start_timer(0, false) do
        next if begun

        begun = true
        begin
          yield
        rescue StandardError => e
          puts "Axo Diagrams: #{e.class}: #{e.message}", e.backtrace.first(8)
          UI.messagebox("הפעולה לא הושלמה: #{e.message}")
        ensure
          @picking = false
        end
      end
    end

    # Saves the SKP file, with the diagrams in it. A file that has no place yet asks for one in SketchUp, and the answer comes later.
    def save_model
      model = @model
      return saved(model, model.save) unless model.path.to_s.empty?
      return { where: true } if @picking

      later do
        path = UI.savepanel('שמירת הקובץ', '', 'model.skp')
        path += '.skp' if path && !path.downcase.end_with?('.skp')
        tell(path ? saved(model, model.save(path)) : { cancelled: true })
      end
      @dialog ? nil : { where: true }
    end

    def saved(model, done)
      { saved: done ? true : false, title: model.title.to_s.dup.force_encoding('UTF-8') }
    end

    # To the dialog at once, to the window with its next sign of life.
    def tell(news)
      @dialog ? js("AXO.saved(#{JSON.generate(news)})") : @news = news
    end

    def change_model(inside)
      now = Sketchup.active_model
      path = UI.openpanel('פתיחת קובץ לסכימות', '', 'SketchUp|*.skp||')
      return if path.nil? || same_file?(path, now.path) || !kept?(now)
      return UI.messagebox('הקובץ לא נפתח') unless Sketchup.open_file(path)

      model_changed
      self.open if inside
    end

    def same_file?(a, b)
      a, b = [a, b].map { |s| s.to_s.dup.force_encoding('UTF-8').tr('\\', '/').downcase }
      a == b
    end

    # The open file is never left with unsaved work, unless the user says so.
    def kept?(model)
      return true unless model.modified?

      name = model.title.to_s.empty? ? 'הקובץ הנוכחי' : "\"#{model.title}\""
      case UI.messagebox("לשמור את #{name} לפני שפותחים קובץ אחר? גם הסכימות נשמרות בתוך הקובץ.", MB_YESNOCANCEL)
      when IDNO then return true
      when IDYES
        path = model.path.to_s.empty? ? UI.savepanel('שמירת הקובץ', '', 'model.skp') : ''
        return false unless path

        path += '.skp' unless path.empty? || path.downcase.end_with?('.skp')
        return true if path.empty? ? model.save : model.save(path)

        UI.messagebox('הקובץ לא נשמר, ולכן לא נפתח קובץ אחר')
      end
      false
    end

    # The diagrams are kept as one attribute in the SKP file; no geometry changes.
    def save_state(json)
      state = JSON.parse(json)
      @model.start_operation('Axo Diagrams', true, false, true)
      @model.set_attribute(DICT, 'state', json)
      @model.commit_operation
      office = JSON.generate(state.select { |k, _| %w[v arrowTypes fillTypes style styles look].include?(k) })
      Sketchup.write_default(DICT, 'office', [office].pack('m0'))
    end

    def safe_name(name)
      s = name.to_s.gsub(%r{[\\/:*?"<>|\x00-\x1f]}, ' ').strip.sub(/\A\.+/, '').sub(/[. ]+\z/, '')
      s.empty? ? 'diagram' : s[0, 80]
    end

    def export_begin(name, multi, ext = nil)
      ext = 'png' unless %w[mp4 json].include?(ext)
      @export_path = @export_dir = nil
      if multi
        base = UI.select_directory(title: 'תיקייה לייצוא')
        if base
          @export_dir = File.join(base, "axo_#{Time.now.strftime('%Y-%m-%d_%H%M%S')}")
          Dir.mkdir(@export_dir)
        end
      else
        @export_path = UI.savepanel({ 'mp4' => 'שמירת סרטון', 'json' => 'שמירת הסכימות' }[ext] || 'שמירת תמונה', '', "#{safe_name(name)}.#{ext}")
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
      AxoDiagrams.model_changed
    end

    def onOpenModel(_model)
      AxoDiagrams.model_changed
    end
  end

  unless file_loaded?(__FILE__)
    cmd = UI::Command.new('סכימות אקסונומטריות') { AxoDiagrams.open_window }
    cmd.tooltip = 'סכימות אקסונומטריות'
    cmd.small_icon = File.join(DIR, 'icon24.png')
    cmd.large_icon = File.join(DIR, 'icon48.png')
    menu = UI.menu('Extensions')
    menu.add_item(cmd)
    menu.add_item('סכימות אקסונומטריות (בתוך סקצ\'אפ)') { AxoDiagrams.open }
    toolbar = UI::Toolbar.new('Axo Diagrams')
    toolbar.add_item(cmd)
    toolbar.restore
    Sketchup.add_observer(Observer.new)
    file_loaded(__FILE__)
  end
end
