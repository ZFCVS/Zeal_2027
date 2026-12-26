# ZEAL 2027 M2.6B.1 physical review

Extract the production ZIP at the root of the existing GitHub Pages site. Keep its directory layout and the included .nojekyll file. The review URLs below apply after deployment.

- [AR-first truck placement](https://zfcvs.github.io/Zeal_2027/)
- [Independent rear-camera diagnostic](https://zfcvs.github.io/Zeal_2027/camera-test.html)
- [Native WebXR capability test](https://zfcvs.github.io/Zeal_2027/ar-test.html)
- [Interactive 3D cinematic](https://zfcvs.github.io/Zeal_2027/cinematic.html?interaction=1)
- [Vehicle studio](https://zfcvs.github.io/Zeal_2027/studio.html)

## Phone acceptance

On iPhone XS Safari and Galaxy M17e 5G Chrome, open Camera diagnostic directly over HTTPS. Tap Start Rear Camera, verify the physical rear lens and the live image, rotate, stop, and copy the report. If the request fails, record its exact exception and use the on-screen site and OS permission instructions. The Galaxy permission symptom alone does not establish its root cause.

Then start the AR proof of concept. Verify the camera appears before the tracker and truck load. Allow optional motion assist if offered. Scan a textured floor or table, move sideways slowly, then place the truck. Walk around it, rotate both ways, briefly obscure the view, and return to the original area. Record initial acquisition, drift, recovery, first-frame time, sustained FPS, and whether Exit AR stops the phone camera indicator. When the browser changes camera frame dimensions, the proof clears the anchor and requests a rescan.

Review tools shows the camera timing from stream grant to first video frame, the WASM import and initialization time, tracking/render-loop FPS and draw calls. The one-second startup target applies to the first video frame after stream grant. The tracking frame rate is constrained by the delivered camera frames and scene processing. Aim for 30 FPS on each target phone.

## Tracking decision

- **QUAR** is the cross-platform proof-of-concept provider. Its MIT-licensed Rust/WASM tracker uses camera features for positional tracking, with optional motion input. It supports surface hit tests and map anchors that can report loss and relocalization. This build uses the existing Three.js renderer and feeds the same live stream to the tracker. The pin is [7f215a4](https://github.com/FunwayHQ/quar_engine/tree/7f215a457d373674c903f1d426b4862a5ca4a2f4). The upstream browser floor is Safari 16.4 and Chrome 96 for its engine. This project also needs WebGL 2 and requestVideoFrameCallback. This is an early upstream project with limited published phone evidence. The proof assumes a 70-degree long-edge camera field of view and a miniature truck. Device calibration, orientation behavior, map stability and startup must be measured on both phones.
- **8th Wall** is a self-hostable alternative with documented Three.js camera-pipeline integration and commercial use under its separately licensed proprietary SLAM binary. The MIT framework omits SLAM. The hosted service retired. Its documented pipeline owns the camera, so seamless early preview would need special validation. The published 1.0.0 package lists xr.js at 1,036,695 bytes and xr-slam.js at 5,538,007 bytes before transfer compression. Target-phone initialization and tracking were not measured. [Binary license](https://8thwall.org/docs/engine/license) · [Browser requirements](https://8thwall.org/docs/troubleshooting/browser-requirements) · [Three.js setup](https://8thwall.org/docs/engine/overview)
- **WebXR with ARCore** is the browser-managed native Android path and is available separately. It adds no tracking SDK transfer and requires compatible hardware, Google Play Services for AR, and HTTPS. Google lists Galaxy M17 5G. The M17e 5G remains unverified. iPhone Safari lacks native immersive AR. [Android requirements](https://developers.google.com/ar/develop/webxr/requirements) · [Device list](https://developers.google.com/ar/devices) · [iPhone browser support](https://developer.playcanvas.com/user-manual/xr/ar/third-party-frameworks/)
- **MindAR and AR.js** are secondary theme-card options. MindAR is MIT; AR.js includes MIT and LGPL components. Both can use a physical image target. These modes anchor to that target and need paired-device reacquisition tests, especially when the card leaves view. [MindAR](https://github.com/hiukim/mind-ar-js) · [AR.js](https://github.com/AR-js-org/AR.js)

The first request group contains only the AR shell, stylesheet and camera code. After live video, the page loads Three.js and the pinned engine. Placement requests the approved truck exterior. The separately available cinematic retains its key, portal and vehicle selection, with future AR integration gated on physical validation of tracking.

## Privacy

The AR and diagnostic pages keep camera frames in memory. Their own code makes no recording, upload, analytics or SDK CDN requests. The pinned QUAR glue and WASM are shipped in the ZIP and fetched from the GitHub Pages origin. Leaving the page or switching apps stops camera tracks and releases the AR renderer. The virtual studio, native WebXR test and camera diagnostic are separate routes.

## Local validation

TypeScript and Vite production build passed. Headless desktop Chrome served the production files at a nested URL. Generated camera frames exercised the real QUAR WASM, detected and estimated a tracked floor, placed the approved truck, lost and recovered tracking, and checked rotation and teardown. The diagnostic also showed a simulated NotAllowedError and permission recovery. The existing cinematic, truck and bus inspection, truck cargo, bus passenger view, Lite, mobile diagnostic and 3D fallback passed browser smoke checks.

The final run recorded 133 ms from synthetic stream grant to first video frame, 19 ms to import and initialize QUAR, and 29.0 FPS with 31 draw calls after placement. These desktop results do not establish physical rear-camera, runtime FPS or tracking compatibility. The QUAR glue and WASM total 769,743 raw bytes or 310,659 bytes gzipped locally. GitHub Pages transfer encoding and phone timings may differ.
