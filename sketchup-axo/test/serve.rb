# The real plugin code serving its page, as when the button is pressed in SketchUp. Prints the address, then
# takes a line at a time: `grow` changes the model, `other` opens another file, `state` prints what is saved.
$stdout.sync = true
require_relative 'fake_sketchup'
Sketchup.active_model = sample_model
Sketchup.active_model.path = ARGV[0] || 'C:/עבודה/מתחם.skp'
module UI
  LATER = []
  class << self
    attr_accessor :pick, :reply, :asked
    def start_timer(_, again = true, &b) = again ? 1 : (LATER << b; 2)
    def openpanel(*) = pick
    def savepanel(*) = pick && 'C:/עבודה/נשמר'
    def messagebox(t, *) = (self.asked = t; reply)
  end
end
require_relative '../plugin/axo_diagrams/main'
module AxoDiagrams
  def self.launch(url) = puts(url)
end
MB_YESNOCANCEL = 3
IDYES = 6
IDNO = 7
OPENED = []
SAVED = []
module Sketchup
  class Model
    def modified? = true
    def save(p = nil) = (self.path = p if p; SAVED << title)
  end
  def self.open_file(path)
    self.active_model = sample_model
    active_model.path = path
    OPENED << path
    AxoDiagrams::Observer.new.onOpenModel(active_model)
    true
  end
end
AxoDiagrams.open_window
server = AxoDiagrams.instance_variable_get(:@server) or abort('no server')
loop do
  server.tick
  UI::LATER.shift.call while UI::LATER.any?
  next unless IO.select([$stdin], nil, nil, 0.01)

  case $stdin.gets&.chomp
  when nil then break
  when 'grow' then Sketchup.active_model.entities.concat([group(box(180_100, 180_110, 660_100, 660_110, 40))]); puts 'ok'
  when /\Apick (\w+)/ # the next answers of the native windows: the file, and whether to save
    UI.pick = $1 == 'cancel' ? nil : 'C:/עבודה/חדש.skp'
    UI.reply = { 'yes' => IDYES, 'no' => IDNO }[$1] || 2
    puts 'ok'
  when 'unsaved' then Sketchup.active_model.path = ''; puts 'ok'
  when 'path' then puts Sketchup.active_model.path
  when 'opened' then puts JSON.generate([OPENED, SAVED.length, UI.asked.to_s])
  when 'other' then AxoDiagrams::Observer.new.onOpenModel(nil); puts 'ok'
  when 'state' then puts Sketchup.active_model.attrs.to_a.flatten.last.to_s
  end
end
