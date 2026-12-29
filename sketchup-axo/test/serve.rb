# The real plugin code serving its page, as when the button is pressed in SketchUp. Prints the address, then
# takes a line at a time: `grow` changes the model, `other` opens another file, `state` prints what is saved.
$stdout.sync = true
require_relative 'fake_sketchup'
Sketchup.active_model = sample_model
Sketchup.active_model.path = 'C:/עבודה/מתחם.skp'
module UI
  def self.start_timer(*) = 1
end
require_relative '../plugin/axo_diagrams/main'
module AxoDiagrams
  def self.launch(url) = puts(url)
end
AxoDiagrams.open_window
server = AxoDiagrams.instance_variable_get(:@server) or abort('no server')
loop do
  server.tick
  next unless IO.select([$stdin], nil, nil, 0.01)

  case $stdin.gets&.chomp
  when nil then break
  when 'grow' then Sketchup.active_model.entities.concat([group(box(180_100, 180_110, 660_100, 660_110, 40))]); puts 'ok'
  when 'other' then AxoDiagrams::Observer.new.onOpenModel(nil); puts 'ok'
  when 'state' then puts Sketchup.active_model.attrs.to_a.flatten.last.to_s
  end
end
