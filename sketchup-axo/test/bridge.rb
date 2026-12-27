# Runs the real plugin code: `send` prints what it sends to the page,
# `replay` feeds the page's calls back into the real callbacks.
require_relative 'fake_sketchup'
Sketchup.active_model = sample_model(persp: ARGV[1] == 'persp')
require_relative '../plugin/axo_diagrams/main'
AxoDiagrams.open
dlg = AxoDiagrams.instance_variable_get(:@dialog)
case ARGV[0]
when 'turn' # saved angle -> SketchUp window -> back through the extractor
  dlg.cb.fetch('set_view').call(nil, ARGV[2])
  dlg.sent.clear
  dlg.cb['refresh_view'].call(nil)
  puts JSON.generate(dlg.sent)
when 'send'
  dlg.cb['ready'].call(nil)
  puts JSON.generate(dlg.sent)
when 'replay'
  UI.path = ARGV[3]
  JSON.parse(File.read(ARGV[2])).each { |name, *args| dlg.cb.fetch(name).call(nil, *args) }
  errors = dlg.sent.grep(/AXO\.error/)
  abort(errors.join("\n")) if errors.any?
  dlg.sent.clear
  dlg.cb['ready'].call(nil)
  json = dlg.sent.grep(/chunk/).map { |s| JSON.parse("[#{s[/\((.*)\)/m, 1]}]")[0] }.join
  puts JSON.parse(json)['state']
end
