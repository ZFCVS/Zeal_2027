# ZEAL 2027 M2.6B.1.2 phone review

Extract the production ZIP at the GitHub Pages site root with its directory structure and .nojekyll. [Universal AR test](https://zfcvs.github.io/Zeal_2027/) is the same on both phones. Review tools provides access to the camera diagnostic, native WebXR capability comparison, virtual cinematic and studio.

## Tracking decision

Checkpoint 931f021 failed the physical shadow review and only partially passed Samsung placement stability, appearance, walkaround and recovery. Samsung placement duration was not measured. iPhone review identified grounding, shadow and recovery problems. Both physical acceptance gates remain open.

The preceding synthetic test measured 4,329 ms for surface recognition and 26 ms from placement tap to render. Surface acquisition was the dominant measured delay. QUAR uses camera motion and image features to estimate pose and sparse planes. Its floor extensions rely on mapped points and can differ from the actual floor. Translation scale is assumed unless metric calibration succeeds. Incorrect camera intrinsics, floor normal or anchor drift can move the entire truck and its shadow together. A more convincing shadow cannot correct any of these faults. The physical reports alone cannot isolate one cause.

This release keeps the pinned, self-hosted MIT QUAR runtime as a controlled retest and leaves the provider independent of the cinematic. The app accepts repeated horizontal plane hits in a bounded range and exposes hit type and point support. Check calibration from the camera mode and visually verify wheel contact against a fixed real feature. The 70-degree long-edge fallback remains an estimate. Measured intrinsics can be supplied with the engineering query parameter ?intrinsics=width,height,fx,fy,cx,cy for capture frames with a matching aspect ratio.

The native WebXR comparison remains available under Review tools. On supported Android devices ARCore provides device-managed projection, plane hit tests and optional native anchors. The Galaxy M17e 5G still needs confirmation on the actual phone. If QUAR fails repeatable stability, stop visual work and run a provider comparison. Test native WebXR on capable Android devices and a self-hosted markerless provider for iPhone and other Android devices. 8th Wall's proprietary SLAM binary is available for commercial use under separate terms from its MIT framework and needs device benchmarking and license review before adoption. MindAR and AR.js are image/marker alternatives if the product can require a physical target. Keep any eventual provider selection behind the same employee URL. [QUAR](https://github.com/FunwayHQ/quar_engine) · [WebXR requirements](https://developers.google.com/ar/develop/webxr/requirements) · [8th Wall license](https://8thwall.org/docs/engine/license)

## Placement, gestures and lighting

The truck starts at a fixed 37-degree front three-quarter angle. The projected bounding box targets 70% viewport width while respecting framing margins. The truck can be smaller where vertical space is constrained. If the minimum composition cannot fit, the page asks the viewer to step back while retaining the tracked anchor. The composition runs once for the first fit. Physical walkaround continues to use the tracked camera.

Horizontal swipe rotates the body around the surface normal. Pinch scales the whole vehicle around its tyre-contact pivot between 0.35× and 2.5× its initial size. Reset restores framing scale and angle at the same anchor. The AR gesture surface handles pointer cancellation and distinguishes a tap from swipes and pinches. Browser zoom and scrolling remain available outside that surface. Portrait and landscape retain the anchor when the camera format is unchanged. A camera format change requires rescan.

Tyre depth, tracked-plane normal and the shadow receiver share the same ground pivot. The transparent single-mesh receiver combines soft individual contact shadows with overlapping tractor and trailer footprints. Swipes and pinches transform the receiver with the vehicle. Camera-image brightness gently adapts fill and shadow strength. This is an exposure cue rather than environmental light estimation or physical occlusion. The truck fades in after a confirmed visual anchor. Reduced-motion preference removes the fade.

## Local validation

TypeScript, Vite production build and the nested-path Chrome AR check passed. Real QUAR WASM used generated camera frames. This verified in-frame composition, swipe, pinch, tap, cancellation, reset, tracking recovery, viewport rotation and release of the camera and renderer. The final synthetic run recorded 152 ms to first video, 24 ms for WASM, 1,608 ms for surface recognition, 859 ms for truck preparation, 1,814 ms from live camera to vehicle, and 46 ms from tap to render. The frame measured 70% initial composition width and 29.5 FPS with 56 draw calls. Recognition varied between generated-frame runs. These results do not measure either physical phone.

## Physical acceptance

Run a cold-cache and an immediate warm-cache pass on iPhone XS Safari and Galaxy M17e 5G Chrome. Under Review tools label each pass and copy diagnostics. Measure grant-to-first-video, tracker init, surface recognition, GPU preparation, camera-to-truck and tap-to-truck. Observe initial angle and framing, all tyre contacts, trailer shadow continuity, pinch and swipe, a physical 360-degree walkaround, loss and recovery, rotation and sustained FPS. Check drift against a real stationary reference and verify that the camera indicator turns off on Exit. Both phones must pass before M2.6B.2. Cold/warm physical timings on this build are pending.

The camera and tracker process frames locally in memory. The pinned tracker files are served from the site. Vehicle preparation continues alongside scanning. The approved cinematic, controls, assets and virtual fallback remain available.
