// Detecta la cara más grande en cada imagen con Vision (macOS, sin descargas).
// Uso: faces <img1.png> <img2.png> …  →  una línea JSON por imagen: {"file":…,"x":0.42} o {"file":…,"x":null}
// x = centro horizontal de la cara, 0 = borde izquierdo, 1 = borde derecho.
import Foundation
import Vision

for file in CommandLine.arguments.dropFirst() {
  var x: Double? = nil
  let req = VNDetectFaceRectanglesRequest()
  let handler = VNImageRequestHandler(url: URL(fileURLWithPath: file))
  if (try? handler.perform([req])) != nil, let faces = req.results, !faces.isEmpty {
    let big = faces.max { $0.boundingBox.width * $0.boundingBox.height < $1.boundingBox.width * $1.boundingBox.height }!
    x = Double(big.boundingBox.midX)
  }
  let obj: [String: Any] = ["file": file, "x": x.map { $0 as Any } ?? NSNull()]
  let data = try! JSONSerialization.data(withJSONObject: obj)
  print(String(data: data, encoding: .utf8)!)
}
