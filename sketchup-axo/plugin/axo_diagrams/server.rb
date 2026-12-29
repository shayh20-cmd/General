# frozen_string_literal: true

require 'socket'
require 'securerandom'

module AxoDiagrams
  # Serves the page to a browser window on this computer, and only there: it listens on
  # 127.0.0.1 and answers nobody who does not know the secret part of the address.
  # Works from a SketchUp timer and never waits for a connection.
  class Server
    PORTS = (47_120..47_139).freeze
    FILES = { 'app.js' => 'text/javascript; charset=utf-8', 'window.js' => 'text/javascript; charset=utf-8', 'icon48.png' => 'image/png' }.freeze
    LIMIT = 200_000_000
    TEXT = { 200 => 'OK', 403 => 'Forbidden', 404 => 'Not Found', 409 => 'Conflict', 500 => 'Error' }.freeze
    Peer = Struct.new(:io, :data, :since, :head, :length)

    # The block gets the name of a call, the window that asks and the text it sent;
    # it returns a status, a text and more headers.
    def initialize(dir, &answer)
      @dir = dir
      @answer = answer
      @token = SecureRandom.hex(16)
      @peers = []
      PORTS.each do |p|
        @port = p
        @tcp = TCPServer.new('127.0.0.1', p)
        break
      rescue SystemCallError
        next
      end
      raise IOError, 'no free port' unless @tcp
    end

    def url
      "http://127.0.0.1:#{@port}/#{@token}/"
    end

    def tick
      return if @inside # a native window opened by an answer keeps the timers going

      @inside = true
      while (io = @tcp.accept_nonblock(exception: false)) != :wait_readable
        @peers << Peer.new(io, String.new(encoding: 'BINARY'), Time.now)
      end
      @peers.reject! { |c| serve(c) }
    rescue SystemCallError => e # a connection that broke off before it was taken
      puts "Axo Diagrams: #{e.message}"
    ensure
      @inside = false
    end

    private

    # True when the connection is finished.
    def serve(c)
      loop do
        part = c.io.read_nonblock(1 << 20, exception: false)
        break if part == :wait_readable
        return hang_up(c) if part.nil?

        c.data << part
        c.since = Time.now
        return hang_up(c) if c.data.bytesize > LIMIT
      end
      parse(c) unless c.head
      return Time.now - c.since > 15 && hang_up(c) unless c.head && c.data.bytesize >= c.length

      reply(c.io, *route(c.head, c.data.byteslice(0, c.length)))
      hang_up(c)
    rescue SystemCallError, IOError
      hang_up(c)
    end

    def parse(c)
      at = c.data.index("\r\n\r\n") or return
      first, *lines = c.data.slice!(0, at + 4).split("\r\n")
      c.head = lines.each_with_object('request' => first.split(' ')) { |l, h| k, v = l.split(':', 2); h[k.downcase] = v.to_s.strip }
      c.length = c.head['content-length'].to_i
    end

    def hang_up(c)
      c.io.close unless c.io.closed?
      true
    end

    def route(head, body)
      verb, path = head['request']
      here = "127.0.0.1:#{@port}"
      root = "/#{@token}/"
      return [403, ''] unless head['host'] == here && path.to_s.start_with?(root)

      name, query = path[root.size..-1].split('?', 2)
      if verb == 'POST' && name.start_with?('call/')
        return [403, ''] unless head['origin'] == "http://#{here}"

        return @answer.call(name[5..-1], query.to_s[/\Ac=(\w+)\z/, 1], body.force_encoding('UTF-8'))
      end
      return [404, ''] unless verb == 'GET'
      return [200, page, { 'Content-Type' => 'text/html; charset=utf-8' }] if name.to_s.empty?
      return [404, ''] unless FILES[name]

      [200, File.binread(File.join(@dir, name.end_with?('.png') ? '' : 'ui', name)), { 'Content-Type' => FILES[name] }]
    end

    def page
      File.read(File.join(@dir, 'ui', 'index.html'), encoding: 'UTF-8')
          .sub('<title>') { '<link rel="icon" href="icon48.png"><title>' }
          .sub('<script src="app.js">') { '<script src="window.js"></script><script src="app.js">' }
    end

    def reply(io, status, text, more = {})
      text = text.b
      head = { 'Content-Type' => 'text/plain; charset=utf-8', 'Content-Length' => text.bytesize, 'Connection' => 'close', 'Cache-Control' => 'no-store',
               'X-Content-Type-Options' => 'nosniff', 'X-Frame-Options' => 'DENY', 'Referrer-Policy' => 'same-origin' }.merge(more)
      out = "HTTP/1.1 #{status} #{TEXT[status]}\r\n#{head.map { |k, v| "#{k}: #{v}\r\n" }.join}\r\n".b << text
      at = 0
      while at < out.bytesize
        n = io.write_nonblock(out.byteslice(at, 1 << 20), exception: false)
        if n == :wait_writable
          return unless IO.select(nil, [io], nil, 2) # a window that stopped reading must not hold SketchUp
        else
          at += n
        end
      end
    end
  end
end
