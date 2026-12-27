# ZEAL 2027 handoff

## M2.6B.2.1 · scan recovery review

Runtime checkpoint 2f70290 on top of 4262f5c and 1169cbe. ZEAL-2027-M2.6B.2.1.zip is the current phone review archive. Keep the previous packages intact. No publishing. The default route uses the AR opening. Exploration, optional challenge and finale code are preserved.

- The page now bounds scanning from the first camera frame. It shows guidance after 3 s, Retry AR after 8 s and recovery with optional immersive 3D after 12 s. Local diagnostics identify the blocking condition. Edges and supported compact table patches can qualify without accepting extrapolations.
- [Root cause and limitations](docs/review-m2621/ROOT-CAUSE.md) · [test report](docs/review-m2621/TEST-REPORT.md) · [launch QR](docs/review-m2621/launch.png) · [diagnostics QR](docs/review-m2621/diagnostics.png).
- TypeScript, Vite, 18 Node tests and generated-camera Chrome checks passed. White took 6.21 s, exceeding the three-second target. Blank and very low contrast correctly remained unplaced. Device-specific diagnosis is still open.
- Next action after authorized hosting is to open the diagnostic QR on iPhone XS Safari and Galaxy M17e 5G Chrome at the original table. Copy Diagnostics at recovery and after a retry. Compare frames, map points, up source, rejected hits, located anchor and key draw before changing thresholds. Reproduce on the local build with the browser harness modes surfaces, scan and default.
