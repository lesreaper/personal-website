---
title: "Artificial Intelligence is for Amateurs: SIML, Free Energy Principle and Cognogenics as the Foundations Toward the Birth of True Artificial Life"
slug: "artificial-intelligence-is-for-amateurs"
category: "research"
kind: "Research paper"
date: "2025-04-15"
dateLabel: "April 15, 2025"
status: "Simulation study · external review undocumented"
summary: "The April 2025 SIML agent paper and its original website article on compact memory, foraging, and prediction error in a voxel simulation."
topics: ["SIML", "Cognition", "Simulation"]
role: "Publisher of the website article"
authors: ["Deep SIML Labs"]
paperCredit: { author: "Richard Everts", date: "2025-04", dateLabel: "April 2025" }
sources:
  - label: "Original April paper in the lab’s repository"
    url: "https://raw.githubusercontent.com/SIML-Life/siml-site/6dbfb3c549e0d61cb4eaaa40a0dd02e202435f04/docs/SIML_Core_Paper.pdf"
  - label: "Lab publication record and original website article"
    url: "https://www.siml.life/research/Artificial-Intelligence-is-for-Amateurs"
  - label: "Binary release documentation and research-use terms"
    url: "https://github.com/SIML-Life/siml-release"
resourcesFrom: siml-demo
related: ["siml-demo", "siml-codex", "siml-fepgate-vjepa2"]
---

## The paper and the website article

Richard Everts signed the 25-page paper in April 2025. Deep SIML Labs published the shorter website article reproduced below on April 15. The paper describes an agent that moves through a voxel environment, senses local conditions, and changes its compact memory when its predictions miss. During intervals the author calls “sleep,” the agent can reorganize what it has retained. Those mechanisms are implemented in a simulation. The claim that its behavior constitutes artificial life was the author's interpretation.

The paper distinguishes active schema memory, reported at under one kilobyte, from the larger memory footprint of an embodied agent. Figure 1 follows the loop from sensing through action and memory consolidation. Figure 2 shows how the system fits eight soil measurements, including moisture and salinity, into a 32-bit field. Figure 3 compares representations of a whole agent in Rust bit fields, SQL, and JSON. Figure 4 places a recorded trajectory alongside a view of the simulated world. [Architecture, PDF p. 4](/papers/SIML_Core_Paper.pdf#page=4) · [Memory layout, p. 6](/papers/SIML_Core_Paper.pdf#page=6) · [Representation comparison, p. 9](/papers/SIML_Core_Paper.pdf#page=9) · [Trajectory and results, p. 16](/papers/SIML_Core_Paper.pdf#page=16)

### How long did an agent survive?

Table 1 of the paper reports average survival time in simulation ticks under three food conditions. The final row starts with memory saved from earlier runs.

| Agent condition              | 500 food | 1,500 food | 2,500 food |
| ---------------------------- | -------: | ---------: | ---------: |
| Reactive agent, no memory    |       10 |         12 |         13 |
| Base SIML, single generation |       15 |         16 |         18 |
| SIML with saved memory       |      120 |        145 |        165 |

These values describe the reported simulation. Applying the memory scheme to another task would require its own baseline, measures of memory use and behavior, and reproducible trials. The [companion demonstration](/research/siml-demo) shows the agent moving. It gives the numbers a setting but supplies no independent replication or energy measurement.

## Original website article

_Deep SIML Labs · April 15, 2025_

### Abstract

We introduce **Cognogenics**, a new paradigm for artificial life and intelligence that arises not from predefined goals or supervised data, but from an agent’s continuous drive to reduce internal prediction error.

Built upon the **Free Energy Principle (FEP)**, Cognogenics powers **Simulation-Integrated Multimodal-Language (SIML)** agents—embodied, memory-constrained organisms whose behavior emerges from real-time inference, not external reward signals.

### Key Innovations

- **No Reward Functions:** SIML abandons traditional reinforcement learning and reward-maximization paradigms.
- **Bitwise Memory Schema:** Agents compress internal models into <1kB active memory using Rust-based memory buffers.
- **Lifelong Learning:** Agents learn during a single lifespan—not through generations or batch training.
- **Emergent Intelligence:** Foraging, planning, path formation, and homeostasis arise organically via prediction error minimization.

### Why This Matters

Most AI research today is built on borrowed biological metaphors—reinforcement learning (rat mazes), gradient descent (error correction), evolutionary algorithms (genetic mutation). But SIML takes a radical leap: our agents are alive not because we told them how to survive, but because they **had to figure it out**.

They build internal generative models of the world, predict what comes next, and act to stay within familiar zones of expected surprise. No scripting. No prompts. Just emergence.

### About the Author

This research was conducted by **Deep SIML Labs**, an independent research lab exploring the frontiers of artificial life, cognition, and self-organizing intelligence.

To stay informed or collaborate, [contact us.](https://www.siml.life/contact)
