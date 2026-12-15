import AVFoundation
import CoreGraphics
import Foundation
import ImageIO

guard CommandLine.arguments.count >= 4 else {
    fputs("Usage: encode-mp4 <frames-dir> <output.mp4> <fps>\n", stderr)
    exit(1)
}

let framesDir = URL(fileURLWithPath: CommandLine.arguments[1])
let outputUrl = URL(fileURLWithPath: CommandLine.arguments[2])
let fps = Int32(CommandLine.arguments[3]) ?? 30

let files = try FileManager.default.contentsOfDirectory(at: framesDir, includingPropertiesForKeys: nil)
    .filter { $0.pathExtension.lowercased() == "png" }
    .sorted { $0.lastPathComponent < $1.lastPathComponent }

guard let firstUrl = files.first,
      let firstSrc = CGImageSourceCreateWithURL(firstUrl as CFURL, nil),
      let firstImg = CGImageSourceCreateImageAtIndex(firstSrc, 0, nil) else {
    fputs("No PNG frames found in \(framesDir.path)\n", stderr)
    exit(1)
}

let width = firstImg.width
let height = firstImg.height

try? FileManager.default.removeItem(at: outputUrl)

let writer = try AVAssetWriter(outputURL: outputUrl, fileType: .mp4)
let settings: [String: Any] = [
    AVVideoCodecKey: AVVideoCodecType.h264,
    AVVideoWidthKey: width,
    AVVideoHeightKey: height,
    AVVideoCompressionPropertiesKey: [
        AVVideoAverageBitRateKey: 6_000_000,
        AVVideoProfileLevelKey: AVVideoProfileLevelH264HighAutoLevel,
    ],
]
let input = AVAssetWriterInput(mediaType: .video, outputSettings: settings)
input.expectsMediaDataInRealTime = false

let adaptor = AVAssetWriterInputPixelBufferAdaptor(
    assetWriterInput: input,
    sourcePixelBufferAttributes: [
        kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA,
        kCVPixelBufferWidthKey as String: width,
        kCVPixelBufferHeightKey as String: height,
    ]
)

writer.add(input)
writer.startWriting()
writer.startSession(atSourceTime: .zero)

let colorSpace = CGColorSpaceCreateDeviceRGB()
let bitmapInfo = CGBitmapInfo.byteOrder32Little.rawValue | CGImageAlphaInfo.premultipliedFirst.rawValue

for (idx, fileUrl) in files.enumerated() {
    while !input.isReadyForMoreMediaData {
        Thread.sleep(forTimeInterval: 0.005)
    }
    guard let src = CGImageSourceCreateWithURL(fileUrl as CFURL, nil),
          let cgImage = CGImageSourceCreateImageAtIndex(src, 0, nil),
          let pool = adaptor.pixelBufferPool else {
        fputs("Failed to read frame \(fileUrl.lastPathComponent)\n", stderr)
        exit(1)
    }
    var pixelBufferOut: CVPixelBuffer?
    let status = CVPixelBufferPoolCreatePixelBuffer(nil, pool, &pixelBufferOut)
    guard status == kCVReturnSuccess, let pixelBuffer = pixelBufferOut else {
        fputs("Failed to allocate pixel buffer\n", stderr)
        exit(1)
    }
    CVPixelBufferLockBaseAddress(pixelBuffer, [])
    if let ctx = CGContext(
        data: CVPixelBufferGetBaseAddress(pixelBuffer),
        width: width,
        height: height,
        bitsPerComponent: 8,
        bytesPerRow: CVPixelBufferGetBytesPerRow(pixelBuffer),
        space: colorSpace,
        bitmapInfo: bitmapInfo
    ) {
        ctx.draw(cgImage, in: CGRect(x: 0, y: 0, width: width, height: height))
    }
    CVPixelBufferUnlockBaseAddress(pixelBuffer, [])
    let time = CMTime(value: CMTimeValue(idx), timescale: fps)
    if !adaptor.append(pixelBuffer, withPresentationTime: time) {
        fputs("Failed appending frame \(idx)\n", stderr)
        exit(1)
    }
}

input.markAsFinished()
let group = DispatchGroup()
group.enter()
writer.finishWriting { group.leave() }
group.wait()

if writer.status != .completed {
    fputs("Writer failed: \(writer.error?.localizedDescription ?? "unknown")\n", stderr)
    exit(1)
}
print("Encoded \(files.count) frames -> \(outputUrl.path)")
