---
title: "From World Models to Functional Intelligence"
eyebrow: "Richard Everts"
description: "An independent research program exploring spatial-temporal intelligence, predictive cognition, causal geometry, and the functional structure of information since 2019."
date: "2026-12-14"
---

## How did they get to the floor?

A person who sat down on the floor and a person who just fell can look much the same to a sensor. At [Bestie Bot](/work/bestie-bot), the difference mattered to the person at home and to the caregiver who might get a call. To tell those stories apart, a machine needs some memory of how the person got there.

Before the current generation of large language models, I was already asking how a machine could represent a changing physical world. Could it anticipate what would happen next and adapt when it was wrong without having to learn everything over again?

I’ve worked on that question as an inventor and engineering leader, and now as an independent AI researcher and founder of [Deep SIML Labs](/work/deep-siml-labs). I keep coming back to two things. Which relationships does a system need to preserve to predict and act? How little information can it get by with?

## Research chronology

### 2019–2022 — Four-dimensional situational intelligence

My starting point was a room. Readings from several kinds of sensors contribute to a shared three-dimensional model. Time gives that model a fourth dimension. A sequence of changes helps the system identify what someone is doing and decide how a device in the room should respond.

I’m the inventor on [US11388238B2, Localized situational intelligent awareness from multiple sensor types through a 4-dimensional state system](https://patents.google.com/patent/US11388238B2/en). The record gives June 3, 2019 as the priority date. Bestie Bot filed the application on May 7, 2020. The application became public on December 3, 2020, and the patent was granted on July 12, 2022.

The patent describes a home monitoring system. Learning a predictive world model from experience was a question I took up later.

### April 2025 — SIML, adaptive cognition and Cognogenics

I began SIML in 2024. To study biologically inspired cognition, I put the agent inside the world I was modeling. A simulated worm moved through soil in search of food. Each move changed what it could sense and gave it a chance to find out whether its prediction was any good.

The Free Energy Principle gave me a starting point. When the agent sensed something different from what it predicted, that prediction error could trigger a change in memory. A compact schema linked what the agent sensed, what it did and what happened next. During simulated rest, the agent could consolidate useful schemas and discard redundant ones. I wanted to know how much experience it could reuse with limited memory and computation.

I called this line of inquiry Cognogenics. My early interpretation of the behavior as artificial life was speculative. The [April paper](https://www.siml.life/research/Artificial-Intelligence-is-for-Amateurs) and [prototype demonstration](https://www.siml.life/research/siml-demo) document a simulation. Measuring efficiency would require a comparison on the same task.

### October 2025 — JEPA and predictive world models

In June I wrote about [predicting what changes in a video](/research/from-pixels-to-predictive-codes). A joint-embedding predictive architecture (JEPA) can make predictions in a learned representation, or latent space. By October I was asking whether surprise could help a planner choose among the futures it predicted.

On October 15, 2025, I opened [V-JEPA 2 pull request #98](https://github.com/facebookresearch/vjepa2/pull/98). I proposed keeping the model weights frozen and letting SIML score promising movements at runtime. A one-bit gate called FEPGate tells the planner whether surprise crossed a threshold. The planner can then penalize or reject that candidate before acting. This changes the decision without retraining the model.

The [preliminary lab benchmark](https://www.siml.life/research/VJEPA2-siml-fepgate) reported lower final error and less time per planning step across 100 episodes of reaching for one target. We used an action-aware surrogate predictor where V-JEPA 2-AC weights were unavailable. Two questions remain open. Can others reproduce the comparison with the intended weights? How should the gate integrate with the upstream planner? The proposal carries no endorsement from Meta.

### October 2026 — Dynamic Causal Geometry

Suppose the same signal arrives a moment late on two occasions. In one case the receiver would make the same decision either way. In the other, the delay changes the state the whole network eventually settles into. A wiring diagram alone can’t tell those cases apart.

In my October 10 preprint, [Dynamic Causal Geometry Predicts Finite-Propagation Attractor Sensitivity](https://www.siml.life/research/rbed-dynamic-causal-geometry), I studied how influence changes as signals travel and the receiving system changes state. In simulated recurrent networks, a map of when a signal could change a decision predicted the effects of delays better than a fixed map of connections and distances. Physical validation remains open.

### November 2026 — What fits on one GPU?

A representation has to fit in memory, and we have to be able to update it. On November 14, Deep SIML Labs published a [binary lattice study](https://www.siml.life/research/siml-gpu-capability). Packing binary states into bits sped up some updates on an RTX 3060. The byte-based comparison was faster on the smallest ensemble.

On November 18, our [cellular signaling study](https://www.siml.life/research/siml-cuda-cell-capacity) asked a different question. How many interacting patches could we advance under a 6 GB limit while meeting the same accuracy requirements? The lab reported about 8.1 million patches with SIML CUDA and 6 million with Triton. Both studies measure particular simulation workloads. Neither measures compression of a neural model.

### Ongoing — Holographic Functional Intelligence

I’m investigating whether useful learned behavior can survive a change in the geometry of a representation and the way its numbers are encoded. I call this hypothesis Holographic Functional Intelligence.

Imagine asking an agent to predict the consequences of a turn, then reorganizing its memory and asking again. Would it make the same prediction, even in unfamiliar terrain? If so, what survived the change? Those stable relationships are the **functional invariants** I’m looking for.

I’m studying how learned information is arranged in space and whether assumptions about how simple parts combine, called **compositional priors**, could help reconstruct predictions and computations from a smaller representation. Could some of that functionality transfer between models? How much could the latent geometry change before their behavior diverges?

Quantization changes numerical precision. My question extends to the organization of the information itself. I use “holographic” as a name for this inquiry. I make no claim of physical holography or evidence for the holographic principle in neural networks.

## Scientific Convergence

Two models might put the same scenes near one another in their internal maps. That’s evidence of **representation alignment**. To test **functional equivalence** for a task, I’d also want to know whether they predict the same outcomes or choose the same actions under specified changes, within a stated tolerance.

These papers approach questions I’ve also pursued independently. Each team’s methods and evidence stand on their own. Dates below refer to first submissions on arXiv.

- [V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning](https://arxiv.org/abs/2506.09985)\
  Mido Assran and colleagues · June 11, 2025\
  The team learned representations from video and used robot trajectories to train an action-conditioned model for planning. My later gating proposal asks how to use predictions once the model is trained.

- [INTACT: Isomorphic Intent-to-Action Learning for Search-Free World Models](https://arxiv.org/abs/2607.26056)\
  Junhan Sun and colleagues · July 28, 2026\
  The authors train a shared mapping from local transitions and future goals to actions. Their direct mode can plan without searching through candidates at runtime. Which parts of a goal representation make that possible?

- [Proving and Improving the Platonic Representation Hypothesis with JEPAs](https://arxiv.org/abs/2610.39302)\
  Randall Balestriero and Yann LeCun · October 29, 2026\
  Under assumptions about paired views of a scene, the authors show how separately trained representations can align up to a rotation. I’m interested in which computations would survive that rotation.

- [SADL: On the Demand-Supply Geometry of Representation Collapse](https://arxiv.org/abs/2611.21596)\
  Junhan Sun and colleagues · November 16, 2026\
  The authors constrain an encoder during training when it loses distinctions needed by the projector. This raises a practical question for compression. When do two situations that require different actions become indistinguishable?

- [Platonic Reasoning: Open-World Multimodal Reasoning Without Training on Paired Data](https://arxiv.org/abs/2611.41696)\
  Randall Balestriero and Yann LeCun · November 30, 2026\
  The authors use a frozen encoder, unpaired text and a few examples to connect another modality to language. Their experiments give a concrete way to ask what a language model can do with an aligned representation.

## Research principles

These are the working assumptions I bring to an experiment.

1. Place the agent somewhere in space and time. Specify what it can observe and when.
2. Ask which relationships it needs to predict the consequences of an action.
3. Let surprise guide what it revises, then check whether the revision helps.
4. Count the memory and computation it spends, including the cost of recovering information.
5. Change the representation and test which behaviors survive.
6. Choose a baseline and a measurable outcome that could prove the idea wrong.

## Follow the work

I keep the history here. Deep SIML Labs maintains the technical reports, protocols, available datasets and experimental results.

- [Deep SIML Labs World Models research program](https://www.siml.life/world-models)
- [SIML publication library](https://www.siml.life/research)
- [Public research repositories](https://github.com/SIML-Life)
- [Patent specification and drawings](https://patents.google.com/patent/US11388238B2/en)
- [My research collection](/research)
- [Research collaborations and speaking invitations](/contact)
