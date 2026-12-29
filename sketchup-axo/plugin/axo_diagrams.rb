# frozen_string_literal: true

require 'sketchup.rb'
require 'extensions.rb'

module AxoDiagrams
  VERSION = '0.28.0'
  unless file_loaded?(__FILE__)
    ext = SketchupExtension.new('Axo Diagrams', File.join('axo_diagrams', 'main'))
    ext.description = 'Axonometric analysis diagrams drawn over the current view.'
    ext.version = VERSION
    Sketchup.register_extension(ext, true)
    file_loaded(__FILE__)
  end
end
