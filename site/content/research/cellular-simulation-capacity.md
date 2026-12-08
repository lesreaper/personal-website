---
title: "SIML CUDA vs. nVidia Triton for Large Scale Cellular Simulation"
slug: "cellular-simulation-capacity"
category: "research"
kind: "White paper"
date: "2026-11-18"
dateLabel: "November 18, 2026"
status: "Lab benchmark · not peer reviewed"
summary: "How many interacting patches of a cellular signaling model can fit inside a fixed GPU memory allowance?"
topics: ["Simulation", "Scientific computing", "Biological modeling"]
role: "Research lead and publisher"
authors: ["Deep SIML Labs"]
resources:
  - type: paper
    label: "Technical white paper (PDF)"
    url: "https://www.siml.life/downloads/siml-cuda-cell-capacity-whitepaper.pdf"
  - type: methods
    label: "Capacity and numerical checks"
    url: "https://www.siml.life/research/siml-cuda-cell-capacity#protocol"
  - type: data
    label: "Reference ErbB signaling model (BIOMD0000000175)"
    url: "https://biomodels.org/BIOMD0000000175"
sources: [{"label": "Original study, accuracy checks, and limitations", "url": "https://www.siml.life/research/siml-cuda-cell-capacity"}]
related: ["gpu-lattice-updates", "deep-siml-labs"]
---

The original website article was published by Deep SIML Labs in the [Deep SIML Labs publication record](https://www.siml.life/research/siml-cuda-cell-capacity).

With the same **6 GB of GPU memory** available to both systems, SIML CUDA simulated **2,078,368 more interacting cells** than Triton. We used the open-source Triton GPU programming language for the baseline and ran both implementations on a single NVIDIA GeForce RTX 3060. SIML CUDA advanced **8,100,736 cells** through six simulated seconds. Triton advanced **6,022,368 cells** through the same interval. That is a **34.51% increase in demonstrated population** for this model and these settings.

## What counts as a simulated cell?

Each simulated cell is one patch in a line, with reactions modeled on signaling in cultured human MCF-7 cells. The benchmark follows 116 molecular states and 102 reactions per patch. Neighboring patches exchange two extracellular signals, EGF and heregulin. Adding cells extends this interacting population while preserving the biological detail in every patch. The reaction equations come from the published ErbB signaling model. [Birtwistle et al.](https://doi.org/10.1038/msb4100188) · [BioModels record](https://biomodels.org/BIOMD0000000175)

We held the starting conditions, model, accuracy requirements and memory limit fixed across implementations. A population counted toward capacity only after all six simulated seconds passed the numerical checks. At each system’s limit, the next test added 32 cells and exceeded the memory allowance.

<figure>
  <img src="https://www.siml.life/research/siml-cuda-cell-capacity/cellular-capacity.png" alt="Under a 6 GB GPU limit, SIML CUDA advanced 8,100,736 cells and Triton advanced 6,022,368 cells." width="2000" height="1000" loading="lazy">
  <figcaption>Capacity at a 6 GB ceiling. At each boundary the next increment of 32 patches exceeded the memory limit.</figcaption>
</figure>

## Time and memory at the same population

At **6,022,368 cells**, Triton used **5.838 GB** at its observed peak. SIML CUDA used **4.383 GB**, saving **1.455 GB (24.93%)** while advancing the same population.

The first simulated second took about **3.72 hours with SIML CUDA** and **4.10 hours with Triton**. Over the next five, SIML CUDA averaged **541.04 wall seconds per simulated second** and Triton averaged **599.45**. That gives SIML CUDA **1.108× the observed throughput** after the first second. This comparison used one paired run. Repeated independent runs at this population would be needed to estimate uncertainty in the speed ratio.

<figure>
  <img src="https://www.siml.life/research/siml-cuda-cell-capacity/cellular-matched.png" alt="At 6,022,368 cells, SIML CUDA and Triton averaged 541.04 and 599.45 wall seconds per simulated second after warmup. Their peak GPU memory was 4.383 and 5.838 GB, respectively." width="2000" height="1000" loading="lazy">
  <figcaption>Wall time and peak GPU process memory at 6,022,368 patches. The timing covers five advances after the first simulated second.</figcaption>
</figure>

## Accuracy and scope

Both implementations first passed reference comparisons on six interacting cells over 20 simulated seconds across 32 held-out initializations. At the larger populations we checked conservation across the whole field and compared reaction rates with a high-precision reference at sampled cells. The two implementations also passed an endpoint comparison at 16 sampled locations in the shared population.

For research groups budgeting GPU memory, the measured gain is room for about two million additional cells at the same molecular detail. The capacity result covers one GPU, one starting population pattern and one spatial arrangement over six simulated seconds. The [technical whitepaper (PDF)](https://www.siml.life/downloads/siml-cuda-cell-capacity-whitepaper.pdf) gives the measurement protocol and the limits of the comparison. This study has not undergone peer review.

## Measurements from the white paper

The RTX 3060 had 12 GiB of physical memory. The study imposed a lower process limit of 6,000,000,000 bytes, with 128 MB reserved for overhead. Each maximum-population search used fresh processes and increments of 32 patches. At their respective boundaries the GPU process peaks were 5.845 GB for SIML CUDA and 5.838 GB for Triton. At a common population, the same initial conditions and heterogeneity seed made the measurements comparable.

| At the 6 GB boundary | Largest population completing six simulated seconds |
| --- | ---: |
| SIML CUDA | 8,100,736 patches |
| Triton | 6,022,368 patches |

Each implementation ran once in a fresh process at the shared population.

| At 6,022,368 patches | SIML CUDA | Triton |
| --- | ---: | ---: |
| Peak GPU process memory | 4.383 GB | 5.838 GB |
| First second of model time | 3.72 hours | 4.10 hours |
| Mean wall time per simulated second, advances 2–6 | 541.04 seconds | 599.45 seconds |
| Following five seconds of model time, total | 0.75 hours | 0.83 hours |
| Whole process, including setup | 4.47 hours | 4.94 hours |

The first advance dominated the time budget. The second advance took 963 versus 1,065 wall seconds, and the sixth took 294 versus 327. A throughput estimate for one part of the trajectory cannot be multiplied by six to recover the cost of starting a new field. An earlier 4,096-patch comparison had 20 independent process pairs. Its 1.082× ratio and one-sided 95% lower bound of 1.079× fell short of the prespecified 1.2× effect.

## What passed the numerical checks

Eight screening cases and 32 held-out six-patch cases were compared with an independent double-precision integration over 20 simulated seconds. Acceptance required each trajectory to remain within 1% of its reference peak plus an initial-concentration-scaled absolute allowance. Normalized ERK and Akt responses had a separate one-percentage-point tolerance.

The large runs included transport, reactions, checking, synchronization and publication of the next state in every advance. Whole-field conservation was checked at each advance, and reaction values at nine patches were compared with a double-precision reference. All 18 advances across the three large runs passed. This establishes numerical coverage for this simulation. Comparison with measurements from living systems would answer a different question. [White paper, pp. 2–3](https://www.siml.life/downloads/siml-cuda-cell-capacity-whitepaper.pdf#page=2)
