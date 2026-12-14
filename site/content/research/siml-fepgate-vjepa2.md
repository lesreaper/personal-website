---
title: "V-JEPA 2 + SIML: One-bit Cognitive Gating Dramatically Improves Latent Planning Accuracy and Efficiency"
slug: "siml-fepgate-vjepa2"
category: "research"
kind: "Benchmark"
date: "2025-10-15"
dateLabel: "October 15, 2025"
status: "Preliminary lab benchmark"
summary: "A lab experiment coupling a one-bit surprise gate to a frozen latent planner."
topics: ["Embodied AI", "World models", "Efficiency"]
role: "Author and researcher"
authors: ["Richard Everts"]
resources:
  - type: paper
    label: "Read the planning benchmark report (PDF)"
    url: "/papers/siml-fepgate-vjepa2.pdf"
  - type: code
    label: "SIML gate, calibration and evaluation code"
    url: "https://github.com/SIML-Life/vjepa2/tree/4d93932bb13489eee88d82f9199c068d3dc0baf8/src/siml"
  - type: data
    label: "Reaching runs, landscape comparisons and plots"
    url: "https://github.com/SIML-Life/vjepa2/tree/4d93932bb13489eee88d82f9199c068d3dc0baf8/src/siml/results"
  - type: methods
    label: "Frozen-planner protocol"
    url: "https://www.siml.life/research/VJEPA2-siml-fepgate#protocol"
sources: [{"label": "Benchmark report", "url": "https://www.siml.life/research/VJEPA2-siml-fepgate"}]
featured: true
related: ["from-pixels-to-predictive-codes", "deep-siml-labs", "how-minds-get-small"]
---

“One bit to rule the planner: SIML FEPGate + V-JEPA 2” was published by Richard Everts in the [Deep SIML Labs publication record](https://www.siml.life/research/VJEPA2-siml-fepgate).

The figures below are preliminary. The report describes using an action-aware surrogate when V-JEPA 2-AC weights were unavailable. Independent reproduction with the intended weights and integration into the upstream planner remain unresolved. The [October 15, 2025 pull request](https://github.com/facebookresearch/vjepa2/pull/98) documents the proposal and implies no endorsement by Meta. [See the wider world models research program](/world-models).

> **TL;DR** - We added a one-bit **surprise gate** (*FEPGate*) from our **SIML** cognitive sidecar to the frozen **V-JEPA 2** planning loop.  With **zero retraining** and the **same CEM/MPC budget**, that tiny hook reshapes the latent energy surface and delivers big wins:
>
> - **Final error:** 0.193 m → **0.109 m** (~50% ↓)
> - **Monotonicity:** 0.12 → **0.43** (>3× ↑)
> - **Per-step latency:** 2.28 s → **1.13 s** (≈2× faster)
> - **Energy/episode:** 0.058 Wh → **0.029 Wh** (≈2× ↓)
> - **EDP (energy × delay):** **~4× lower**

## Why this matters

Even world-class latent planners waste compute when the environment isn’t surprising, and they can get stuck spiraling around **spurious minima** when it is. A single **cognitive bit** fixes both:

- Spend compute **only** when the world deviates from prediction (surprise ↑).
- **Skip** expensive re-plans when everything tracks (surprise ↓).

This is the smallest practical step toward a **cognitive OS** layer that governs *any* latent system - not just V-JEPA 2 - with a universal, model-agnostic feedback signal.

## What we built

- **B1 - Grip-bit**  Exposes the gripper open/close as a single bit to both sampling and scoring (cleaner grasp/place phases). *(Ablation left to appendix/code.)*
- **B2 - FEPGate (the star)**  A SIML sidecar computes a normalized **surprise** score `s(a; z_k)` on **CEM/MPC elites** at latent state `z_k`:

  - If `s > τ` → **reject/penalize** those elites (reshape the elite set).
  - If `s ≤ τ` → leave them alone (no unnecessary re-plans).
- **Zero retraining**  V-JEPA 2 encoder/predictor are **frozen** throughout.
- **Same budget**  Horizon, samples, and iterations unchanged; we only add the bit-level hook.
- **τ-calibration (obs-driven)**  One short warm-up per scene: sample the L1-ball at `z_k`, measure surprise, set `τ` at the 5–10th percentile (empirically `~1e-4 … 1e-3`).
- **Adaptive memory (bonus)**  SIML schemas **expand** with novelty spikes and **compress** when surprise stays low - keeping entropy and compute in check without touching V-JEPA’s weights.

## How it works (30-second tour)

1. **Predict.** V-JEPA 2-AC rolls out candidate futures `ĥ z_{t+1}` from `z_t`.
2. **Gate elites (pre-exec).** SIML computes surprise on **elite** candidates; high-surprise ones are gated out before execution.
3. **Act.** Execute the best action `a_t`.
4. **Update (post-exec).** Encode the new obs → `z_{t+1}`; SIML updates surprise/memory.

This **one-bit feedback** carves away bad pockets in the search space and preserves curvature where dynamics are feasible.

## Results

**Setup.** 100 episodes of single-goal reaching (6–7 steps/ep), 7-DoF deltas sampled in an L1-ball (`r=0.075`). NVML power at 1 Hz. Single NVIDIA GPU; sidecar on CPU. No fine-tuning. Budget < $100.

**Headline wins** (FEPGate vs OFF):

- **Error**: 0.193 m → **0.109 m**
- **Smooth progress**: 0.12 → **0.43**
- **Latency**: 2.28 s → **1.13 s**
- **Energy/ep**: 0.058 Wh → **0.029 Wh**
- **EDP**: **~4× lower** (product of means)
- **EDP (Energy×Latency)**: **OFF ≈ 0.132**, **FEP ≈ 0.033** → ~**4×** lower.

<figure>
  <img src="https://imagedelivery.net/g22ZbjgotgwtxZJSJVKSzQ/64ade63b-3180-4cae-78a0-dad255f79a00/SmallSquare" alt="Final error distributions" width="250" height="187" loading="lazy">
  <img src="https://imagedelivery.net/g22ZbjgotgwtxZJSJVKSzQ/a22c3163-fbcf-4049-b0b1-fa38a8bab400/SmallSquare" alt="Per-step latency" width="250" height="187" loading="lazy">
  <img src="https://imagedelivery.net/g22ZbjgotgwtxZJSJVKSzQ/ccd192b3-e7f1-4c5a-4a9c-9670220fc600/SmallSquare" alt="Energy per episode" width="250" height="187" loading="lazy">
  <figcaption>Figure 1 - Lower error, ~2× faster decisions, and ~2× lower energy with FEPGate.</figcaption>
</figure>

**What it feels like:** direct trajectories when the model is right; immediate course-corrections the instant reality diverges. No wasted search when nothing changed.

## Implementation notes

- **IPC:** tiny CLI (`surprise`, `step`) exchanging `.npy` buffers + a small JSON.
- **Placement:** gate **only** the **elite set** each CEM/MPC iteration (orders of magnitude fewer calls; same effect).
- **Threshold:** τ from an observation-driven warmup; typical values in our runs land around `1e-4 … 1e-3`.
- **Memory:** runtime schema **expand/contract** policy keeps useful novelty while pruning redundancy.

## About the Author

This research was conducted by **Deep SIML Labs**, an independent research lab exploring the frontiers of artificial life, cognition, and self-organizing intelligence.

To stay informed or collaborate, [contact us.](https://www.siml.life/contact)

## Paper measurements and uncertainty

Table 1 of the report compares the same reaching task, planner and search budget with the surprise gate off and on. Monotonicity is the fraction of steps on which distance from the goal strictly decreases. The ± values are reported standard deviations.

| Measure | Gate off | FEPGate |
| --- | ---: | ---: |
| Final position error | 0.193 ± 0.010 m | 0.109 ± 0.027 m |
| Monotonicity | 0.12 ± 0.10 | 0.43 ± 0.20 |
| Time per step | 2,282 ± 210 ms | 1,126 ± 7 ms |
| Estimated GPU energy per episode | 0.058 Wh | 0.029 Wh |

The energy estimate integrates NVIDIA GPU power sampled at 1 Hz. The sidecar ran on the CPU, whose energy this estimate excludes. In the website article, the energy–delay figure multiplies the reported means. Neither figure measures whole-system energy use. [Paper, Figure 2 and Table 1](/papers/siml-fepgate-vjepa2.pdf#page=3)

## Search, thresholds and robustness

The planner’s cross-entropy search sampled about 128 candidates for five iterations, with horizons of one or two steps. The sidecar acted on the elite set at each iteration and updated its memory after the chosen action produced a new observation. The distinction places the one-bit decision before execution and learning from the outcome afterward. [Planning-loop diagram, Figure 1](/papers/siml-fepgate-vjepa2.pdf#page=2)

A stricter threshold can reject too many candidates. A permissive threshold makes the gate approach the baseline. The paper also describes a soft penalty at three strengths, and a camera stress test with ±2° changes in yaw and pitch and ±3% scale. Absolute errors grew slightly in the camera test, with the same qualitative direction of change. Where action-conditioned V-JEPA 2 weights were unavailable, the implementation used a small action-aware surrogate. The report does not establish that every predictor, camera or new goal would respond in the same way.

The [implementation revision](https://github.com/SIML-Life/vjepa2/tree/4d93932bb13489eee88d82f9199c068d3dc0baf8/src/siml) includes the gate, executable sidecar, evaluation configurations, plots and recorded outputs. The repository also contains [separate threshold and penalty comparisons](https://github.com/SIML-Life/vjepa2/blob/4d93932bb13489eee88d82f9199c068d3dc0baf8/src/siml/RESULTS.md). Those runs use their own baselines and settings. The figures above preserve the comparison published in the paper.
