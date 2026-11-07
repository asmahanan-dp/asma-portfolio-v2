import Foundation
import AVFoundation
import Vision

let path = CommandLine.arguments[1]
let url = URL(fileURLWithPath: path)
let asset = AVAsset(url: url)
let duration = CMTimeGetSeconds(asset.duration)
let generator = AVAssetImageGenerator(asset: asset)
generator.appliesPreferredTrackTransform = true
generator.maximumSize = CGSize(width: 1200, height: 1200)

for fraction in [0.15, 0.4, 0.65, 0.9] {
    let seconds = max(0, min(duration - 0.05, duration * fraction))
    let time = CMTime(seconds: seconds, preferredTimescale: 600)
    guard let image = try? generator.copyCGImage(at: time, actualTime: nil) else { continue }
    let request = VNClassifyImageRequest()
    let handler = VNImageRequestHandler(cgImage: image, options: [:])
    try? handler.perform([request])
    let labels = (request.results ?? [])
        .filter { $0.confidence > 0.18 }
        .prefix(8)
        .map { "\($0.identifier):\(String(format: "%.2f", $0.confidence))" }
    print(String(format: "%.1fs :: %@", seconds, labels.joined(separator: ", ")))
}
