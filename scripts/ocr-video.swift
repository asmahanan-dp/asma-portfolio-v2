import Foundation
import AVFoundation
import Vision

let path = CommandLine.arguments[1]
let url = URL(fileURLWithPath: path)
let asset = AVAsset(url: url)
let duration = CMTimeGetSeconds(asset.duration)
let generator = AVAssetImageGenerator(asset: asset)
generator.appliesPreferredTrackTransform = true
generator.requestedTimeToleranceBefore = CMTime(seconds: 0.15, preferredTimescale: 600)
generator.requestedTimeToleranceAfter = CMTime(seconds: 0.15, preferredTimescale: 600)
generator.maximumSize = CGSize(width: 1600, height: 1600)

let fractions: [Double] = [0.02, 0.12, 0.25, 0.38, 0.5, 0.62, 0.75, 0.88, 0.97]
for fraction in fractions {
    let seconds = max(0, min(duration - 0.05, duration * fraction))
    let time = CMTime(seconds: seconds, preferredTimescale: 600)
    guard let image = try? generator.copyCGImage(at: time, actualTime: nil) else { continue }
    let request = VNRecognizeTextRequest()
    request.recognitionLevel = .accurate
    request.usesLanguageCorrection = true
    request.minimumTextHeight = 0.012
    let handler = VNImageRequestHandler(cgImage: image, options: [:])
    try? handler.perform([request])
    let lines = (request.results ?? [])
        .compactMap { $0.topCandidates(1).first?.string }
        .map { $0.trimmingCharacters(in: .whitespacesAndNewlines) }
        .filter { !$0.isEmpty }
    if !lines.isEmpty {
        print(String(format: "%.1fs :: %@", seconds, lines.joined(separator: " | ")))
    }
}
