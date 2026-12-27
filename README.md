# ZEAL 2027 · M2.6B.2 physical review

On a smartphone, tap **Let's Begin**, allow the rear camera and move slowly sideways across a well-lit surface with visible edges. Tap the floating key, choose Truck or Bus and wait for the portal to close. Pinch to resize, swipe to rotate or walk around safely. Use **Explore Vehicle** and tap a blue marker to open a door. Driving remains disabled in this physical review build.

## Hosting and review

After distribution approval, extract the archive into the GitHub Pages publishing directory. Keep index.html and .nojekyll at its root and preserve the assets, vehicles, lite-stills and vendor subdirectories. Serve over HTTPS with WebAssembly served as application/wasm. The build uses relative paths. Confirm the version in Review tools after deployment. Nothing has been published by this build.

- [Universal launch](https://zfcvs.github.io/Zeal_2027/) and [launch QR](docs/review-m262/launch.png)
- [Local diagnostics](https://zfcvs.github.io/Zeal_2027/?review=1) and [technical QR](docs/review-m262/diagnostics.png)
- [Independent camera](https://zfcvs.github.io/Zeal_2027/camera-test.html) · [native WebXR comparison](https://zfcvs.github.io/Zeal_2027/ar-test.html)
- [Interactive 3D](https://zfcvs.github.io/Zeal_2027/cinematic.html?interaction=1) · [studio](https://zfcvs.github.io/Zeal_2027/studio.html) · [mobile diagnostics](https://zfcvs.github.io/Zeal_2027/mobile-test.html) · [Lite](https://zfcvs.github.io/Zeal_2027/lite.html)

The links and QR codes point to the destination. They will only serve this revision after an authorized upload.

## Review evidence

- [Test report and two-phone procedure](docs/review-m262/TEST-REPORT.md)
- [Implementation audit, change log and limitations](docs/review-m262/IMPLEMENTATION-AUDIT.md)

Camera frames remain local. No microphone, external tracking service or analytics. The host can process ordinary HTTP access metadata. Optional language preference stays on this device. Use Clear preference to remove it. Diagnostic exports are manual. Exit releases the camera. Test this version independently on both phones before production approval.
