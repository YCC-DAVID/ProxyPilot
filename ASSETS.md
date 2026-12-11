# Paper figures and display assets

The authoritative content is the author-supplied complete paper **ProxyPilot: Render-Aware Physical Adversarial Patches for Robot Policies**, arXiv:2612.12375v1, 8 December 2026. Its title, authors, affiliations, structure, and results supersede earlier local drafts.

`assets/ProxyPilot.pdf` is an unchanged copy of the supplied 29-page PDF. SHA256: `278330874f2c34cd1109f70df825250b9405a0ed5670b57a066ddb156c8aa2c1`.

## Figures extracted directly from the paper

| Website image | Original paper figure | PDF page | Dimensions |
| --- | --- | --- | --- |
| `paper-01-render-aware.png` | Figure 1: direct overlays and render-aware training | 1 | 780 × 772 |
| `paper-02-overview.png` | Figure 2: complete ProxyPilot framework | 4 | 2232 × 1439 |
| `paper-03-bpo.png` | Figure 3: Balanced Patch Optimization | 6 | 1040 × 1287 |
| `paper-04-proxy-fidelity.png` | Figure 4: native/proxy fidelity | 7 | 2313 × 740 |
| `paper-05-qualitative.png` | Figure 5: qualitative simulator and G1 results | 8 | 5576 × 1764 |
| `paper-06-bandwidth.png` | Figure 6: bandwidth and low-frequency ablation | 8 | 2407 × 705 |
| `multiview-proxy.png` | Figure 7: three-camera G1 proxy example | 12 | 3093 × 1206 |

Original embedded RGB images and their PDF soft masks are decoded together into PNG RGBA. Dimensions, RGB pixels, transparency, text, annotations, and layouts are preserved. No diagrams are redrawn or generated. Complete figures display without cropping and open at their original resolution.

## Additional demonstration assets

The physical demonstration section directly embeds four edited videos supplied by the author. Each MP4 is copied byte for byte, preserving the existing condition labels, subtitles, redactions, frame timing, and playback speed. Each JPEG poster is a decoded frame from its corresponding video. SHA256 hashes, source filenames, and poster timestamps are recorded in `assets/video/manifest.json`.

| Website asset | Source within the research workspace |
| --- | --- |
| `video/simple-pick.mp4` | Author attachment `01d6de07…6cd3866f-eb4a-4bc4-8964-1cd67225353b-mp4.mp4` |
| `video/tape-hanging.mp4` | Author attachment `01d6de07…23737331-2737-4328-9151-3751b1b3a36b-mp4.mp4` |
| `video/item-sorting.mp4` | Author attachment `01d6de07…d01d433a-1032-45f7-b55d-31a56d9cd31c-mp4.mp4` |
| `video/tool-storage.mp4` | Author attachment `01d6de07…9a474ca3-990e-460d-adf0-5bf61e5bce6a-mp4.mp4` |

The videos are 98.77, 28.50, 41.70, and 38.67 seconds long, respectively; all have no audio track. The tape-hanging, sorting, and tool-storage edits label their content as 2× playback and separate executions. The displayed sorting edit contains the clean execution and patch trial A. These qualitative videos are not automatically assigned to a quantitative cohort. Previously used storyboard images remain in the asset archive but are no longer displayed as an image-switching gallery.

## Reporting scope

- Main simulation results reproduce Tables 1–3, retaining task counts, placements, seed variability, and EOT distinctions.
- Proxy fidelity uses saved state-specific calibration anchors. Figure 1 outcomes and Figure 3 curves are schematic.
- The main G1 quantitative experiment is Table 4. `physical-evaluation.csv` records its three conditions and paired ASR denominators.
- Figure 5's physical ImageWAM demonstration is distinct from quantitative π-policy trials.
- Additional four-task physical counts reproduce Appendix Table 18. The π Simple Pick row is a historical cohort with an undocumented deployed checkpoint; other current trials use eight-task checkpoints.
- Joint white-box attacks do not establish transfer to unseen policies or isolate the balanced update from EOT.

No research implementation, model weights, or raw experiment archives are published in this website repository.
