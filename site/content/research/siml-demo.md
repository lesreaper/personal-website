---
title: "SIML Demo: Optimizing AI for Energy and Efficiency"
slug: "siml-demo"
category: "research"
kind: "Prototype demonstration"
date: "2025-04-15"
dateLabel: "April 15, 2025"
status: "Implemented simulation"
summary: "The April 2025 prototype record, with its companion paper, August demonstration footage, and released simulation binaries."
topics: ["Simulation", "Adaptive memory", "Embodied AI"]
role: "Author and developer"
authors: ["Richard Everts"]
sources:
  - label: "Demonstration, experimental setup, and limitations"
    url: "https://www.siml.life/research/siml-demo"
  - label: "Runtime and visualizer documentation"
    url: "https://github.com/SIML-Life/siml-release"
collectionVideo:
  label: "Watch the July 2025 SIML demo"
  url: "https://www.youtube.com/watch?v=k8kTcYPU7zQ"
resources:
  - type: video
    label: "Watch the August 2025 SIML demo"
    url: "https://www.youtube.com/watch?v=BoZ53PlaL74"
  - type: paper
    label: "Read the companion paper (PDF)"
    url: "/papers/SIML_Core_Paper.pdf"
  - type: release
    label: "Download the SIML binaries and Godot visualizer (v.0.2)"
    url: "https://github.com/SIML-Life/siml-release/releases/tag/v.0.2"
related: ["artificial-intelligence-is-for-amateurs", "deep-siml-labs"]
---

## Watching the prototype

Richard Everts published the prototype record on April 15, 2025. The footage the lab now attaches to that record is titled _SIML Demo Video – August 2025_. It follows an agent moving through a simulated voxel world where it can encounter different soil conditions and search for resources. The [companion paper](/research/artificial-intelligence-is-for-amateurs) describes how the model compares observations with predictions, how a mismatch changes the agent’s memory, and how saved memory can affect a later run.

On August 4 the lab released version 0.2, with compiled programs for Linux, Windows, and Apple Silicon and a Godot visualizer. Its README explains how to run the binaries and specifies the research-use terms. The lab retains the simulation source code under an internal license.

### What would establish an efficiency claim?

The footage documents behavior in one prototype. Testing the efficiency suggested by the article title would require giving this agent and a comparison agent the same task, defining success, and measuring memory, runtime, or energy under stated conditions. The recording supplies none of those comparisons. The claims about an agent being born and surviving indefinitely belong to the original presentation.

## Original demonstration text

_Richard Everts · April 15, 2025_

This agent was not trained. It was born.

SIML (Simulation-Integrated Multimodal Language) is a lightweight cognitive OS for embodied agents. No cloud. No datasets. No pretraining. Just real-time adaptation through adaptive memory and internal evolution.

- No pretraining, no backprop, no dataset
- Memory runs on patented register-based adaptive schemas
- Agents adapt in real time, not compile time
- Self-modifying agents evolve during sleep cycles
- Survival increases indefinitely
- Generalizes across food scarcity and soil variation

Every agent in the demo is a digital organism navigating a voxel world. It creates, deletes, and rewrites its own memory to minimize surprise. It evolves through internal mapping, not external instruction.

Servers have UNIX. GPUs have CUDA. Agents need SIML.
