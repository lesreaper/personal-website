---
title: "When Writing Code Stops Being the Bottleneck: Engineering Management in the Age of Autonomous Agents"
slug: "when-writing-code-stops-being-the-bottleneck"
category: "research"
kind: "Engineering field notes / Applied AI engineering"
date: "2026-12-08"
dateLabel: "December 8, 2026"
status: "First-person observations"
summary: "Field observations from coordinating human engineering teams, parallel coding agents, and computational research."
topics: ["Autonomous agents", "Software engineering", "Engineering management", "Codex", "Agent orchestration", "Systems architecture", "AI evaluation", "Human agency"]
role: "Author"
authors: ["Richard Everts"]
socialImage:
  url: "https://imagedelivery.net/g22ZbjgotgwtxZJSJVKSzQ/2a262396-931c-4fc6-6d02-49cd674f2600/MetaODVariant"
  alt: "When Writing Code Stops Being the Bottleneck, by Richard Everts. Amber and teal threads pass through a single brass eye."
  width: 1200
  height: 630
  type: "image/jpeg"
sources:
  - label: "Richard’s 2015 presentation on user research and prototyping"
    url: "https://www.slideshare.net/slideshow/the-new-ux-and-how-to-not-waste-your-time/52362919"
  - label: "One-bit cognitive gating and V-JEPA 2 planning methods"
    url: "https://www.siml.life/research/VJEPA2-siml-fepgate"
  - label: "Finite-propagation simulations and held-out evaluation"
    url: "https://www.siml.life/research/rbed-dynamic-causal-geometry"
  - label: "Binary lattice update timings and limitations"
    url: "https://www.siml.life/research/siml-gpu-capability"
  - label: "GPU cellular simulation methods and numerical checks"
    url: "https://www.siml.life/research/siml-cuda-cell-capacity"
related: ["bestie-bot", "lancaster-ai", "deep-siml-labs"]
---

At Bestie Bot I managed more than thirty engineers across multiple continents. I reviewed their work, helped them develop, made architectural decisions, and answered to people who needed the software. I also wrote some of it. Today I regularly coordinate four to eight autonomous coding agents at a time. If four changes land on my desk in the same afternoon, which of them can I responsibly put in someone’s hands?

I use OpenAI Codex throughout my engineering work. I ask it to trace bugs, compare architectures, implement features, write tests, and work on cloud infrastructure. At the lab I also use it to build and instrument simulations. What has changed for me is the cost of trying an implementation. I can now run a second approach alongside the first. My ability to understand the consequences of both approaches has grown rather more slowly.

## What counts as finished?

When I take on a troubled software project, one of the questions I want answered is deceptively simple. What can a customer do with the version we have today? A tour of the code can take an hour and still leave that question open. A customer with a particular job to do can answer it quite quickly.

An agent can produce an implementation and a passing unit test in one sitting. That test can be good evidence about a calculation or a permission check. It tells me much less about whether the person who needs the feature can find it, use it with their own data, and recover their work tomorrow. Somebody has to connect the evidence in the test to the promise we made to the customer. When several agents are generating evidence at once, it becomes surprisingly easy to skip that step.

## Four branches and one application

A Git worktree gives an agent a separate place to edit and run its changes. It does nothing to settle a disagreement between two agents about what a record means. Suppose one interprets “owner” as the person who created a record and another interprets it as the organization paying for the service. Both implementations might be quite reasonable. They can even merge without touching a common line. The disagreement will be waiting for the first person who tries to share a record with a colleague.

<figure>
  <img src="https://imagedelivery.net/g22ZbjgotgwtxZJSJVKSzQ/915f6b29-b23f-4680-45be-42f1698e5700/public" alt="Four translucent sheets fan out from a brass pin. Drawn paths begin at the pin and end at different points." width="1152" height="768" loading="lazy">
  <figcaption>Separate worktrees give each agent room to work. A shared definition of “owner” gives their changes a chance to fit together.</figcaption>
</figure>

I have run into versions of this coordination problem with overlapping edits, duplicated functions, and interfaces that make sense from only one side. A decision in one session can make yesterday’s documentation obsolete while another session is still working from it. The relevant history gets scattered across conversations. By the time I review the patches, I may be the only participant with enough context to recognize that the agents have answered different questions.

Some of the remedies are ordinary engineering practice. Agree on the interface, specify who owns shared files, and write down an acceptance test before implementation. I’m experimenting with how much of that context to give each agent. I’d like each workstream to have a named owner and a small, shared record of architectural decisions. I’d also assign responsibility for running the combined workflow, ideally to someone who can check it independently of the implementation. An eighth agent is an interesting proposition when seven jobs are independent. If all seven are waiting on the same interface decision, I owe them a decision.

## A user can sign in. Then what?

I ran into that question while building a platform where separate organizations could work with software agents. Early acceptance tests covered authentication, switching tenants, isolating data, saving state, and basic interface behavior. Those checks passed. When I traced the business processes the platform was supposed to support, I found substantial portions still incomplete or blocked. The tests had accurately answered the questions I had given them.

Take the claim that a user can switch organizations. Does the screen show the organization they selected? Do their permissions change with it? Can they still find the work they saved there when they sign back in? Each of those checks earns its place. None follows a request out to an external service and all the way back to the person waiting for a result.

<figure>
  <img src="https://imagedelivery.net/g22ZbjgotgwtxZJSJVKSzQ/f0883ec2-99b9-470b-de9d-5645eeb34100/public" alt="A brass ball rests at the end of a grooved track. The next segment sits across a gap, out of alignment." width="1152" height="768" loading="lazy">
  <figcaption>Following one request across a handoff can reveal a gap that tests on either side miss.</figcaption>
</figure>

For that question I want a browser test that starts where the user starts and ends with an observable outcome. I want a person to try it as well. A browser test knows exactly where to click. Seeing a person hunt for the same button tells me something the test can’t. If the workflow depends on another system, evidence of completion has to reach that boundary and come back. Deployment adds another boundary. Until I can follow the workflow in the intended environment, my evidence applies to the environment where I ran it. That is the limit of what I can claim for the platform from those early checks.

## The judgment in the job

One thing I value in a human engineer is the ability to bring me a better question than the one I assigned. People learn which customer has to live with a decision, remember why the team abandoned a design, build relationships, and take responsibility for changing course. At Bestie Bot, we worked on distinguishing a fall from somebody sitting down on the floor. For an engineer, those were movements a camera had to distinguish. For a caregiver receiving an alert, the question was whether to call for help. [The Bestie Bot engineering record](/work/bestie-bot)

In a 2015 talk on user experience, I put testing early enough that you could still throw away the sketch. If I have to stand beside someone and explain where to click, that sketch has already taught me something worth knowing before I build the screen. Teaching at Lancaster AI gave me another version of that lesson. When a TensorFlow setup got in the way of teaching beginners about regression, I switched to scikit-learn so we could get back to what the model was doing. [My UX teaching slides](https://www.slideshare.net/slideshow/the-new-ux-and-how-to-not-waste-your-time/52362919) · [Lancaster AI teaching record](/work/lancaster-ai)

In directing agents I still have to decide whose problem deserves attention, where to draw an architectural boundary, and which risk would justify delaying a release. I can delegate an implementation and ask an agent to identify risks I missed. I retain the obligation to decide what risk somebody else is being asked to bear. As implementation becomes less expensive, I can act on a poorly considered decision much sooner.

## What an experiment can settle

At Deep SIML Labs I work with Rust, Python, CUDA, and GPU infrastructure to investigate how systems represent information and use limited computation. An agent can help implement a simulation, add instrumentation, analyze output, or turn a new hypothesis into another run. Before asking for the next run, I want to know what the previous one could actually establish. Four studies in our archive illustrate how different the answers can be. [Deep SIML Labs](/work/deep-siml-labs)

<figure>
  <img src="https://imagedelivery.net/g22ZbjgotgwtxZJSJVKSzQ/0a9b0a00-9ecf-4a61-1483-c0738b819b00/public" alt="Two green glass plates have matching grids of holes. A brass marker covers one hole on the right plate." width="1152" height="768" loading="lazy">
  <figcaption>Conceptual illustration of an experimental control. The brass marker stands for the one condition that changes between runs.</figcaption>
</figure>

In the one-bit cognitive gating experiment, we added a surprise signal to the candidate-selection step of a frozen V-JEPA 2 planner. With the weights and planning budget held constant, we could compare how close it got to a single target with and without the gate. [Planner record](/research/siml-fepgate-vjepa2) · [Planning methods](https://www.siml.life/research/VJEPA2-siml-fepgate#protocol)

In the finite-propagation work, the question was whether a changing measure of causal influence could predict when a delay would matter. The test compared it with a static baseline on held-out simulations. Translating that result into a claim about a physical system would require a physical experiment. [Geometry preprint record](/research/dynamic-causal-geometry) · [Finite-propagation methods](https://www.siml.life/research/rbed-dynamic-causal-geometry#protocol)

In our binary lattice study, a tuned baseline beat the packed implementation on the smaller workload reported in the record. I want that outcome in the timing table. It gives a reader with a small problem a reason to choose differently. [Lattice study record](/research/gpu-lattice-updates) · [Timing table](https://www.siml.life/research/siml-gpu-capability#protocol)

The GPU cellular simulation asked how many interacting patches we could fit under a fixed memory allowance while meeting numerical checks. Capacity and update speed each tell an engineer something useful, provided the result names the quantity it measures. [Cellular study record](/research/cellular-simulation-capacity) · [Capacity and accuracy checks](https://www.siml.life/research/siml-cuda-cell-capacity#protocol)

These comparisons concern the systems in the experiments. They supply no estimate of what Codex contributed to a result. For a run an agent helps prepare, I still want the configuration, baseline, compute budget, and instructions to reproduce it. I want to preserve the runs in which the idea failed. If I use the held-out cases to decide how to revise the code, I also need fresh cases before I can call the next evaluation independent.

## What would I measure?

I run up against limits on available agent capacity, tokens, and model execution time. GPU provisioning introduces a different wait. A finished branch can sit while I review another, or while someone checks an external integration. Starting one more task is easy. Deciding whether it deserves the computation and the attention it will eventually claim is an allocation decision.

I would distinguish *implementation throughput*, how much software we generate in a given time, from *verified delivery throughput*, how much useful functionality we can demonstrate in that time. To measure the second, I’d start by naming the customer or operational workflow, agreeing on its completion condition, and recording the time from requirement to validated deployment. I’d count workflows that met that condition and record the time spent in integration and rework, human interventions, computational expenditure, and defects that escaped review. Then I’d ask the people doing the work whether the delivered change helped them. A team could otherwise improve its count simply by dividing the same job into smaller tickets.

Those are measures I’d like to test. I haven’t run a controlled productivity study, and I can’t give a general multiplier for adding agents. I can describe the practical choice I face. With a review queue already full, another unit of compute might be better spent checking a workflow we promised yesterday than implementing a feature I thought of this morning.

## What would the next engineer need to know?

I’m exploring that question at Deep SIML Labs. When an agent hands over a change, the next engineer should be able to discover who needs it, which decisions it depends on, what resources remain, and who has the authority to accept it. A customer commitment, permission to use a dataset, or the availability of a GPU can change what makes sense to do next while every line of source code stays the same.

I’m interested in shared infrastructure that could carry that knowledge between the people directing the work and the agents doing parts of it. I’d like to be able to open a piece of work, see the promise we made, and follow the evidence far enough to decide whether we kept it. That would give me a good reason to start the next agent.
