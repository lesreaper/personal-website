---
title: "Dynamic Causal Geometry Predicts Finite-Propagation Attractor Sensitivity"
slug: "dynamic-causal-geometry"
category: "research"
kind: "Technical preprint"
date: "2026-10-10"
dateLabel: "October 10, 2026"
status: "Preprint"
summary: "Studying when delayed information changes the behavior of interconnected systems."
topics: ["Simulation", "Causal systems", "Distributed computing"]
role: "Author and researcher"
authors: ["Richard Everts"]
resources:
  - type: paper
    label: "Read the preprint, version 0.9.1 (PDF)"
    url: "/papers/dynamic-causal-geometry.pdf"
  - type: release
    label: "LaTeX source, manuscript and prepublication audit (ZIP)"
    url: "https://www.siml.life/downloads/rbed_dynamic_causal_geometry_source.zip"
  - type: methods
    label: "Study protocol and controls"
    url: "https://www.siml.life/research/rbed-dynamic-causal-geometry#protocol"
sources: [{"label": "Preprint and research overview", "url": "https://www.siml.life/research/rbed-dynamic-causal-geometry"}]
featured: true
related: ["stardate-siml", "deep-siml-labs"]
---

The original website article was published by Richard Everts in the [Deep SIML Labs publication record](https://www.siml.life/research/rbed-dynamic-causal-geometry).

> **Simulation-confirmed predictive result; physical validation pending.** Independent technical preprint, version 0.9.1, dated 10 October 2026. Not peer reviewed.

## When delayed information matters

When information arrives late, does it change a decision? Not necessarily. It depends on whether that information mattered to the recipient at the moment it was needed. Deep SIML Labs investigated whether mapping these changing causal dependencies helps predict how communication delays affect the stable behavior of interconnected computational systems. In a confirmatory study covering 529,200 simulated trajectories, the dynamic predictor improved held-out predictive log loss by 12.066% relative to a static connectivity-and-distance baseline. Physical validation remains outstanding.

## Research overview

Imagine a team whose members exchange updates while making decisions. If a critical message arrives late, the team's final decision may change. But another equally delayed message might have no effect because its recipient would have decided the same thing anyway. The difference is not just how far a message travels or how strongly the sender and recipient are connected; it is whether the information could change a decision *at that moment*.

We tested this idea using small recurrent networks with delayed communication. Early experiments showed that a fixed map of network connections was not a reliable predictor. We then estimated a changing map of decision-level influence using only the networks' ideal, delay-free behavior. On held-out simulated networks, this dynamic map predicted the effects of finite propagation better than our static baseline.

In our confirmatory RBED-3A simulation, the reported mean held-out log-loss improvement was 12.066%, with improvement in all 30 tested networks. Log loss measures the quality of probabilistic predictions: this is **not** a claim of 12% faster AI or 12% fewer errors. The study does not demonstrate a physical memory effect. Attempts to qualify ordinary cache/DRAM instruments and FPGA-based DDR apparatuses were inconclusive or blocked by engineering constraints before physical attractor experiments could begin.

## What comes next

Our next step is to qualify a physical substrate and test whether an ideal-only causal predictor retains its advantage when delays arise from actual measured memory or communication behavior. The broader potential for adaptive memory placement, distributed computing, robotics, and computational materials remains a research direction, not a proven product capability.

## Publication status and reproducibility

Independent technical preprint, version 0.9.1, dated 10 October 2026. Not peer reviewed. Numerical results are reported from research-phase summaries and must be reconciled with archival experiment artifacts before being presented as independently audited measurements.

The [preprint (PDF)](/papers/dynamic-causal-geometry.pdf) and [LaTeX source package](https://www.siml.life/downloads/rbed_dynamic_causal_geometry_source.zip) are available together with the publication. Links to research methods, code, data, and preregistration artifacts will be added once audited and published.

## How the predictor was tested

Each binary recurrent network supplied an ideal trajectory under a known update schedule. For a receiver about to update, the experiment asked whether flipping one upstream state would change its decision. Estimates from ideal trajectories supplied a time-dependent measure of that influence. The confirmatory predictor combined susceptibility with the likelihood that a delayed read would return a stale source value. The static comparator used fixed coupling strengths and distances.

Paired finite-propagation runs kept the logical network, initial condition and update schedule fixed. The physical mapping in the simulation determined how many update events a message took to arrive. The endpoint was whether the run recovered the same stable state as the ideal reference. At zero delay, the realized trajectory had to reproduce the ideal trajectory event by event. Uniform delays provided a further control for placement effects.

## What happened before confirmation

| Study | Scientific trajectories | Outcome |
| --- | ---: | --- |
| RBED-1 | 70,524 | Only 4 of 12 conditions favored the predicted static alignment. The bootstrap intervals included zero. |
| RBED-1B | 70,524 | Zero-temperature dynamics gave settling trajectories and passed ideal-limit controls. Static alignment again missed the ranking criterion. |
| RBED-2 v1 | None qualified | One of 36 estimator checks missed the required convergence threshold. Scientific outcomes were withheld. |
| RBED-2 v2 | 833,760 | The dynamic score improved aggregate held-out log loss by 9.656%. Only 8 of the required 9 out of 12 rank comparisons passed at γ = 1. |
| RBED-3A v1.2 | 529,200 | The prespecified dynamic predictor passed the held-out effect-size and network-consistency criteria. |

The confirmatory study held out entire networks. Its 529,200 scientific trajectories included 10,800 shared ideal runs and 518,400 delayed runs. A separate 1,080,000 ideal trajectories were used to estimate the predictor. Improvement was measured as the difference in held-out log loss divided by the static predictor’s loss.

| RBED-3A result | Relative improvement |
| --- | ---: |
| Propagation scale γ = 0.5 | 8.941% |
| Propagation scale γ = 1.0 | 13.905% |
| Primary mean across held-out networks | 12.066% |
| One-sided 95% lower bound from resampling networks | 11.153% |
| Prespecified minimum meaningful improvement | 5.000% |

All 30 networks favored the dynamic predictor. The analysis used 10,000 network-bootstrap replicates and 1,000 permutations. A positive mean in RBED-2 had left its ranking test unresolved. Naming the new prediction task and its minimum effect before the RBED-3A holdout made that result interpretable on its own terms. [Preprint, Figure 1 and Table 2](/papers/dynamic-causal-geometry.pdf#page=7)

## Why the physical question is still open

A timing measurement in hardware would have to distinguish issuing a request, its acceptance by a controller, and the return of usable data. Commodity cache and DRAM experiments failed to produce a stable, mapping-dependent instrument under the qualification protocol. The FPGA memory interface passed simulation. The first board exceeded its logic capacity, later boards encountered routing problems, and the final implementation lacked a qualified release at the reporting cutoff. No physical attractor observations were collected.

The proposed next experiment first tests reproducibility of measured service times across mappings, sessions and negative controls. Only a qualified instrument would proceed to the frozen attractor comparison. The public package contains the manuscript and LaTeX sources. The phase counts and values in the preprint came from laboratory summaries awaiting reconciliation with the raw runs. [Hardware qualification, Table 3](/papers/dynamic-causal-geometry.pdf#page=9)
