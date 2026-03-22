require "socket"

PORT = Integer(ENV.fetch("PORT", "8080"))
ROOT = File.expand_path(__dir__)

MIME_TYPES = {
  ".html" => "text/html; charset=utf-8",
  ".css" => "text/css; charset=utf-8",
  ".js" => "application/javascript; charset=utf-8",
  ".json" => "application/json; charset=utf-8",
  ".png" => "image/png",
  ".jpg" => "image/jpeg",
  ".jpeg" => "image/jpeg",
  ".gif" => "image/gif",
  ".svg" => "image/svg+xml",
  ".ico" => "image/x-icon"
}.freeze

def build_response(status, content_type, body)
  [
    "HTTP/1.1 #{status}",
    "Content-Type: #{content_type}",
    "Content-Length: #{body.bytesize}",
    "Connection: close",
    "",
    ""
  ].join("\r\n") + body
end

server = TCPServer.new("127.0.0.1", PORT)
puts "Serving #{ROOT} at http://127.0.0.1:#{PORT}"

loop do
  client = server.accept

  begin
    request_line = client.gets
    next unless request_line

    method, path, = request_line.split(" ")
    next unless ["GET", "HEAD"].include?(method)

    while (line = client.gets)
      break if line == "\r\n"
    end

    clean_path = (path == "/" ? "/index.html" : path).split("?").first
    full_path = File.expand_path(clean_path.delete_prefix("/"), ROOT)

    unless full_path.start_with?(ROOT)
      body = "Forbidden"
      client.write(build_response("403 Forbidden", "text/plain; charset=utf-8", body))
      next
    end

    if File.file?(full_path)
      body = File.binread(full_path)
      ext = File.extname(full_path).downcase
      content_type = MIME_TYPES.fetch(ext, "application/octet-stream")
      response = build_response("200 OK", content_type, body)
      if method == "HEAD"
        header, = response.split("\r\n\r\n", 2)
        client.write("#{header}\r\n\r\n")
      else
        client.write(response)
      end
    else
      body = "Not Found"
      client.write(build_response("404 Not Found", "text/plain; charset=utf-8", body))
    end
  rescue StandardError => e
    body = "Internal Server Error: #{e.class}"
    client.write(build_response("500 Internal Server Error", "text/plain; charset=utf-8", body))
  ensure
    client.close
  end
end
