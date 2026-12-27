# M2.6B.2 implementation audit and change log

Compared with 5d899b1. The same physical problems were reported on iPhone XS and Galaxy M17e 5G. The evidence supports multiple possible causes. There is no measured physical plane error from either phone.

## Startup and branding

- The supplied digital white ZF logo PNG and ZF Prometo Webfonts Light and Medium WOFF2 are served locally, unchanged. These are user-supplied campaign assets. The distribution package excludes desktop and app variants. Confirm external hosting rights and final palette with the brand owner before publication. System fonts cover unsupported regional scripts.
- One gesture requests fullscreen, audio and rear camera without waiting on permission. Actual outcomes, errors and viewport sizes are available in review mode. iPhone Safari can retain browser controls. Safe areas and dynamic viewport sizing apply independently.
- The live video precedes the heavy modules. The approved Three.js key prepares during tracking. The existing timeline, portal, lamps and emergence run in a shared tracked coordinate system. Only the selected vehicle exterior downloads. Interior detail loads on door access. The 3D fallback is separately labelled.

## Grounding and presentation

- QUAR camera coordinates use right, down and forward. The Three.js conversion changes the signs of Y and Z for translation and quaternion vector components, then levels the pose. Rendering and tracking use the same intrinsics, detector resize and centered video cover crop. Pixel ratio changes buffer resolution. The assumed 70-degree long-edge field of view can still be wrong. Measured intrinsics can override it. Camera sampling and rendering can differ in time.
- Light-table processing applies a monotonic contrast curve only to tracker input. Nearby rays sample the mapped patch. A level, stable, supported hit is required. Pure white, glare, poor parallax and sparse or moving landmarks can prevent placement.
- A radial support limit and the earlier 64% framing cap could make long vehicles unnecessarily small. The new opening surveys the same patch during the key, tests a rotated footprint against support and projects all corners with UI margins. On a classified floor a bounded visual allowance can extend beyond sparse landmarks. QUAR cannot establish free space, room size or absolute vehicle scale from that evidence. Life-size placement requires independent clearance data.
- The gate moves from the key to the emergence plane and matches the selected vehicle before movement. Scale is held through emergence. The bus presents the passenger side and the truck the driver side. A tyre-derived grounded pivot keeps resizing and rotation coplanar. A misplaced or drifting plane will still misplace the whole model.
- Soft tyre and chassis patches with a directional approximation share the transparent grounded receiver. Brightness is an estimate. Direction, occlusion and environment reflections are approximations. No artificial floor or camera colour grading. The virtual geometry uses PBR, image-based lighting, ACES and localized glow. Existing textures are preserved.
- Losing localization hides spatial content and pauses the timeline and doors. Recovery requires located poses. A camera format change can require a new scan. A new estimate cannot guarantee the old physical position.

## Scope and blockers

The existing models, truck articulation, RHD cabins, cargo, bus salon, lights and virtual cinematic are retained. The AR camera never teleports to a driver-eye view. Door markers follow the perspective and clear on layout change. Start Challenge is visibly disabled in this package.

The recording library is absent. Cue timing exists for the key, portal, ignition, lamps, rev and doors. Authentic metal impact, unlocking, portal, ignition, idle, RPM, gear, turbo, air brake, tyre, suspension, gravel, door, horn, collision, wind, landing, skid, collection sounds and regional voice clips remain outstanding. Language preference does not translate the interface. Approved goal card artwork and final department taxonomy are also pending. No new tracking SDK, subscriptions, remote services or analytics.
