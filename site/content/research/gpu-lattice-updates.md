---
title: "Large-Scale Binary Gibbs Updates on a Commodity GPU: Measured Capacity and Throughput"
slug: "gpu-lattice-updates"
category: "research"
kind: "White paper"
date: "2026-11-14"
dateLabel: "November 14, 2026"
status: "Lab benchmark · not peer reviewed"
summary: "A comparison of two ways to store and update binary lattices on a single graphics card."
topics: ["Simulation", "Scientific computing", "Representation"]
role: "Research lead and publisher"
authors: ["Deep SIML Labs"]
resources:
  - type: paper
    label: "Capability white paper (PDF)"
    url: "https://www.siml.life/downloads/siml-gpu-capability-whitepaper.pdf"
  - type: methods
    label: "Matched timing and sustained-capacity protocol"
    url: "https://www.siml.life/research/siml-gpu-capability#protocol"
sources: [{"label": "Original study, timing table, and limitations", "url": "https://www.siml.life/research/siml-gpu-capability"}]
related: ["cellular-simulation-capacity", "dynamic-causal-geometry", "deep-siml-labs"]
---

“SIML GPU Capability: Binary Lattice Sampling on a Consumer GPU” was published by Deep SIML Labs in the [Deep SIML Labs publication record](https://www.siml.life/research/siml-gpu-capability).

> **Capability white paper · Not peer reviewed.** Measured on one NVIDIA GeForce RTX 3060 with 12 GiB VRAM. The public release contains the paper and explanatory figures; implementation and raw research artifacts remain private.

## More work from a fixed memory budget

Many computational models repeatedly update large collections of small states. Their useful scale depends on how much state fits in memory and how efficiently the computer can update it. Deep SIML Labs investigated those questions using a deliberately narrow benchmark: binary lattice Gibbs sampling, where each site has two possible states and interacts with its nearest neighbors.

The strongest matched comparison delivered **12.08× faster resident updates** than a separately tuned UInt8 CUDA control, with a pointwise 95% paired-bootstrap interval of **11.82–12.70×**. In a separate sustained test, one connected lattice containing **84.26 billion binary state variables** completed about **2.97 full sweeps per second for at least 600 measured seconds**. These are two different measurements, with different populations and purposes.

## What the experiment actually updates

The target is a periodic three-dimensional lattice. A site is a binary state variable; a full sweep updates both checkerboard colors across the entire population. The experiment considers both ensembles of independent lattices and a single connected lattice. Sites inside a connected lattice interact, so its billions of variables are not billions of independent models.

The headline speed comparison uses 256 independent lattices, each with 32 sites along each dimension: 8,388,608 state variables in total. Both SIML and the conventional UInt8 control execute custom CUDA kernels on the same GPU. “UInt8” means the control represents each binary state using an eight-bit value. The comparison matches the mathematical target and completed sweep work.

## What the speed result means

The study separates selecting an implementation from measuring its performance. A finite tuning search chooses settings before held-out timing. Ten independent process pairs alternate execution order, and uncertainty is calculated by resampling those paired process observations. The interval describes this particular comparison; it is not a guarantee for every GPU or problem size.

<figure>
  <img src="https://www.siml.life/research/siml-gpu-capability/publication-speedup.png" alt="Resident-update comparisons against the tuned UInt8 CUDA control, showing the reported 12.08-times result and the retained small-workload loss." width="1800" height="820" loading="lazy">
  <figcaption>Matched resident-update comparisons from the frozen campaign. Ratios above one favor SIML; the smallest workload favors the UInt8 control. The PDF gives the workload definitions, timing boundaries and pointwise intervals.</figcaption>
</figure>

Resident-update timing concerns work after setup. Compilation, initialization and initial transfers are separate costs. Updating an already resident population quickly does not establish the speed of a complete application that also loads inputs, observes results and performs other computations.

## Capacity requires continuous execution

A large allocation alone would be weak evidence of useful capacity. The capacity campaign therefore requires successful continuous execution, retained measurements and stable observed allocator boundaries for at least 600 measured seconds. Searches use declared device allocation, host memory and compilation budgets, with unsuccessful attempts retained in the internal record.

The connected-lattice result contains exactly 84,258,095,104 binary variables. Its approximately 2.97 sweeps per second describes complete population updates during that sustained run. The ensemble test separately demonstrated 84,166,049,792 variables across 2,568,544 independent lattices. These are demonstrated populations under the experiment's operating budgets. They do not establish the GPU's absolute physical maximum, and capacity results from different backends are not comparisons at equal population.

<figure>
  <img src="https://www.siml.life/research/siml-gpu-capability/publication-capacity.png" alt="Demonstrated continuously updated resident populations for SIML, UInt8 CUDA, JAX GPU and THRML/JAX software under the declared budgets, with ensemble and connected-lattice cases distinguished." width="1880" height="1360" loading="lazy">
  <figcaption>Capacity certification is separate from the matched speed experiment. Each shown population passed its own sustained execution check; its update rate belongs to that population.</figcaption>
</figure>

## The limits belong with the results

The smallest matched case, 32 lattices of side eight, favored the UInt8 CUDA control. A separate exploratory tuning follow-up also retained that loss. The study does not isolate why the control wins at that size and does not support a universal acceleration claim.

Correctness fixtures check small declared targets and independence cases. They do not establish complete posterior accuracy for the largest non-enumerable lattices. A sweep is an update count, not an independent posterior sample. Convergence, autocorrelation and effective independent sampling require their own measurements.

JAX and THRML comparisons execute software on the GPU; no physical Extropic chip was tested. The campaign measures neither energy savings nor biochemical validity. It does not demonstrate chemical kinetics, pKa predictions, arbitrary reaction networks or general Free Energy Principle acceleration.

## Publication and next questions

[Read the full white paper (PDF)](https://www.siml.life/downloads/siml-gpu-capability-whitepaper.pdf).

This release documents the completed evidence from experiments 012–014, with the resident and capacity campaigns frozen on 13 November 2026. Later library and chemical primitives require separate validation and are outside these results. The PDF presents the target, benchmark method, measurements, uncertainty and limitations while keeping implementation details private. Independent reproduction of the proprietary implementation is therefore unavailable through this release.

The next questions are how the measured advantage changes across hardware, observation schedules and more varied targets. [Read our research approach](https://www.siml.life/approach) or [contact Deep SIML Labs](https://www.siml.life/contact) to discuss evaluation or collaboration.

## Matched timings across the four workloads

The table gives the baseline median time divided by the SIML median. The interval beside each ratio is the pointwise 95% paired-bootstrap interval. At 256 instances of the 32³ lattice, 256 sweeps took 0.0918164 seconds for the UInt8 implementation and 0.00760048 seconds for SIML. The same ratio was close to one for a single instance.

| Lattice × chains | UInt8 CUDA | Direct JAX | THRML on JAX |
| --- | ---: | ---: | ---: |
| 32³ × 1 | 1.040 (1.006–1.077) | 2.294 (2.200–2.328) | 8.516 (8.186–8.653) |
| 8³ × 32 | 0.871 (0.832–0.874) | 2.241 (2.157–2.300) | 7.379 (7.081–7.500) |
| 32³ × 32 | 7.756 (7.497–7.879) | 6.743 (6.607–6.878) | 90.614 (89.354–91.908) |
| 32³ × 256 | 12.080 (11.824–12.698) | 8.810 (8.617–9.315) | 145.720 (142.229–152.588) |

The alternating sites had observation values 0.3 and 0.7, with α = 1, λ = 0.25 and β = 1. Tuning used seed 0. With choices frozen, seed 1 was used for ten paired process rounds, alternating order. Each worker recorded three timed repetitions, and the analysis resampled paired round indices 20,000 times. The two smallest workloads used 2,048 sweeps per repetition, the larger two 256. A separately tuned exploratory comparison at 8³ × 32, using seed 2, still favored UInt8 CUDA, with a ratio of 0.796 (0.795–0.820). [White paper, Tables 1 and 2](https://www.siml.life/downloads/siml-gpu-capability-whitepaper.pdf#page=4)

## Population and update rate

The sustained runs shared a device allocation budget of 10,583,146,496 bytes. A candidate had to update its entire state for at least ten minutes after a 30-second warm-up, with stable allocator boundaries and finite diagnostics. A full sweep updates the even sites and then the odd sites.

| Backend and population | Binary sites | Models | Full sweeps/s |
| --- | ---: | ---: | ---: |
| SIML, ensemble | 84,166,049,792 | 2,568,544 | 3.125 |
| SIML, connected | 84,258,095,104 | 1 | 2.972 |
| UInt8 CUDA, ensemble | 9,992,929,280 | 304,960 | 2.043 |
| UInt8 CUDA, connected | 10,532,261,888 | 1 | 1.783 |
| Direct JAX, ensemble | 4,294,967,296 | 131,072 | 7.494 |
| Direct JAX, connected | 4,283,098,624 | 1 | 6.727 |
| THRML on JAX, ensemble | 4,080,009,216 | 124,512 | 0.468 |
| THRML on JAX, connected | 7,077,888 | 1 | 266.173 |

The last column measures a different workload in each row. The much smaller connected THRML run reached its limit during host graph construction. In a separate experiment each population in the table below completed a run of at least 60 seconds at its requested update rate.

| Backend and population | Sites at ≥1 sweep/s | Sites at ≥10 sweeps/s | Sites at ≥60 sweeps/s |
| --- | ---: | ---: | ---: |
| SIML, ensemble | 84,166,049,792 | 29,070,721,024 | 5,100,273,664 |
| SIML, connected | 84,258,095,104 | 24,693,014,528 | 5,159,780,352 |
| UInt8 CUDA, ensemble | 9,992,929,280 | 2,214,592,512 | 379,584,512 |
| UInt8 CUDA, connected | 10,532,261,888 | 2,097,152,000 | 348,913,664 |
| Direct JAX, ensemble | 4,294,967,296 | 3,044,016,128 | 521,142,272 |
| Direct JAX, connected | 4,283,098,624 | 2,560,108,032 | 527,514,112 |
| THRML on JAX, ensemble | 1,832,910,848 | 182,452,224 | 31,457,280 |
| THRML on JAX, connected | 7,077,888 | 7,077,888 | 7,077,888 |

The connected SIML trial targeting 60 sweeps/s averaged 60.616 over 60.050 seconds. That average excludes the time an application would need for inputs and observations. [Sustained populations, Table 3](https://www.siml.life/downloads/siml-gpu-capability-whitepaper.pdf#page=6) · [All rate trials, Table 4](https://www.siml.life/downloads/siml-gpu-capability-whitepaper.pdf#page=8)

## How correctness was tested

Across the 228 small posterior checks, total variation distance had to stay at or below 0.05 and maximum marginal error at or below 0.02. The fixtures covered joint behavior within a model and across independent chains. Each applicable case used three seeds, 1,024 burn-in sweeps and 65,536 retained sweeps. All declared cases passed. Of the retained rows, 216 predated complete inventories of host and shared-module source. The paper documents that provenance limitation. Independent performance replication and convergence tests on the largest populations remain open.
