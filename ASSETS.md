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

These assets come from the owner's existing research workspace. They are separate execution recordings, not automatically assigned to a quantitative cohort.

| Website asset | Source within the research workspace |
| --- | --- |
| `simple-pick.png` | `result/g1_simple_pick_video_20261122/simple_pick_compact_front_6frames.png` |
| `hang-tape.png` | `result/g1_hang_video_20261122/hang_tape_clean_left_right_6frames.png` |
| `sorting.png` | `result/g1_sorting_video_20261122/sorting_clean_patch_comparison_6frames_redacted.png` |
| `tool-storage.png` | `result/supplementary_material/figures/physical/tool.png` |
| `demo-poster.png` | `result/g1_simple_pick_video_20261122/redaction/full_54.png` |
| `video/simple-pick.mp4` | `result/g1_simple_pick_video_20261122/redaction/simple_pick_edited_embodyx_redacted.mp4` |

The prepared video is 98.77 seconds long with no audio. Sorting includes both unsuccessful and successful patch-present trials. Execution rows are not synchronized.

## Reporting scope

- Main simulation results reproduce Tables 1–3, retaining task counts, placements, seed variability, and EOT distinctions.
- Proxy fidelity uses saved state-specific calibration anchors. Figure 1 outcomes and Figure 3 curves are schematic.
- The main G1 quantitative experiment is Table 4. `physical-evaluation.csv` records its three conditions and paired ASR denominators.
- Figure 5's physical ImageWAM demonstration is distinct from quantitative π-policy trials.
- Additional four-task physical counts reproduce Appendix Table 18. The π Simple Pick row is a historical cohort with an undocumented deployed checkpoint; other current trials use eight-task checkpoints.
- Joint white-box attacks do not establish transfer to unseen policies or isolate the balanced update from EOT.

No research implementation, model weights, or raw experiment archives are published in this website repository.
