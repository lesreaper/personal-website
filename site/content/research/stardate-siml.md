---
title: "Stardate SIML: A Versioned Galactic Calendar Convention"
slug: "stardate-siml"
category: "research"
kind: "Research prototype"
date: "2026-10-30"
dateLabel: "October 30, 2026"
status: "Pre-release note v0.1 · not peer reviewed"
summary: "A reproducible exploration of shared calendars, observer differences, and the assumptions behind a common reference."
topics: ["Simulation", "Time", "Scientific computing"]
role: "Author of the research note"
authors: ["Richard Everts"]
resources:
  - type: paper
    label: "Pre-release research note v0.1 (PDF)"
    url: "/papers/stardate-siml.pdf"
  - type: demo
    label: "Open the interactive Stardate explorer"
    url: "https://www.siml.life/stardate"
  - type: code
    label: "Reference implementation at the paper’s code revision"
    url: "https://github.com/SIML-Life/stardate-siml/tree/5425c209fdde8b28a788a0ffcae8dedff58d60e4"
  - type: data
    label: "Frozen experiment results (JSON)"
    url: "https://raw.githubusercontent.com/SIML-Life/stardate-siml/5425c209fdde8b28a788a0ffcae8dedff58d60e4/product/stardate-siml/data/results.json"
  - type: methods
    label: "Versioned calendar convention"
    url: "https://github.com/SIML-Life/stardate-siml/blob/5425c209fdde8b28a788a0ffcae8dedff58d60e4/docs/stardate/convention.md"
  - type: video
    label: "Watch the illustrated introduction (40-second MP4)"
    url: "https://www.siml.life/stardate/app/assets/stardate-siml-introduction.mp4"
  - type: text
    label: "Text and timing of the silent introduction"
    url: "https://www.siml.life/stardate/app/assets/stardate-siml-transcript.txt"
sources: [{"label": "Research and methods", "url": "https://www.siml.life/research/stardate-siml"}, {"label": "Open-source implementation", "url": "https://github.com/SIML-Life/stardate-siml"}]
featured: true
related: ["deep-siml-labs", "on-terran-liberty"]
externalUrl: "https://www.siml.life/research/stardate-siml"
---

“Stardate SIML: A Common Beat, a Shared Reference” was published by Deep SIML Labs in the [Deep SIML Labs publication record](https://www.siml.life/research/stardate-siml).

## A common beat, a shared reference

How might distant observers put their histories on a shared calendar? Stardate SIML explores three ingredients: a hydrogen-reference counting unit, an explicitly declared coordinate frame, and a documented calendar zero. [Open the interactive Stardate explorer](https://www.siml.life/stardate) to rewind the reference, compare two observers and inspect the frozen research results.

The concept distinguishes an operational calendar from an uncertain physical history. A stable calendar can keep its original timestamps while improved research changes how those timestamps map to a black hole’s past.

## Choose a zero; keep the assumptions

The interactive illustration rewinds a stipulated energy account for Sagittarius A\*. Its remaining fraction controls the shrinking artistic image. When that account reaches exactly zero, it defines the proposed calendar origin.

This is a chosen convention, **not a measurement of when Sagittarius A\* formed**. The frozen power assumption is synthetic, the polar streams are illustrative, and the animation is not a physical reconstruction of the black hole’s growth. Hydrogen-reference units supply a duration, not a complete coordinate frame or a universal clock realization.

## Two observers, one event

Each observer records a local clock reading. Comparing their dates requires clock calibration, motion and gravity corrections, signal travel time, and the same versioned frame and epoch. The explorer shows these differences using synthetic observer records and exact integer-and-rational hydrogen-cycle timestamps.

## What the experiments test

The research explorer loads persisted results from synthetic models; its selectors do not fit a new history in the browser. Growth-history comparisons illustrate how the same present mass can be compatible with different pasts. Evidence, priors and model assumptions affect the inferred age intervals, while shared-epoch experiments examine when a common date can be recovered.

The present implementation uses a radial Schwarzschild experiment. It does not establish an adopted galactic standard or physical dating accuracy for Sagittarius A\*. Published mass summaries are labeled separately from the synthetic astronomical records and do not supply a measured lifetime growth history.

## Methods and release status

The explorer includes the versioned convention, frozen result downloads, provenance and a captioned visual introduction. All astronomical experiment records shown here are synthetic. The pre-release paper is available through [the paper download](/papers/stardate-siml.pdf); it is not peer reviewed. The [open-source repository](https://github.com/SIML-Life/stardate-siml) contains the code and methods for closer examination.

## A clock reading and a calendar date

Richard Everts’s pre-release paper defines the protocol frequency as exactly 1,420,405,752 cycles per second. It is a chosen rounded reference. The record holds a signed integer cycle count, an exact fractional cycle and identifiers for its frame and epoch. Realizing that frequency with an instrument and comparing distant clocks introduce uncertainty beyond the representation itself.

The proposed spatial origin follows a specified Sagittarius A\* catalog worldline. The frame also needs a pole direction, a solar reference direction, a catalog epoch and observer worldlines. The synthetic examples use radial motion in a Schwarzschild exterior. An observer’s local reading requires corrections for clock offset, motion, gravity and signal travel time before it can be expressed in the declared frame.

The illustrative energy account takes an adopted reference mass of 4.297 million solar masses and a stipulated constant power of 10²⁹ watts. Dividing the mass-energy by that power gives an offset of approximately 2.433 × 10¹⁷ Julian years. The size of that number makes its meaning important. It sets the origin of an agreed coordinate system. The project supplies no measurement of a constant black-hole power over that interval.

## Two ways a plausible date can mislead

In one construction, two synthetic growth histories share a seed mass of 100 solar masses and the same mass trajectory for the most recent billion years. The seeds nevertheless entered eight billion years apart. A present mass and its recent changes leave both histories available. A separate common-reference test froze two observers’ reconstructions of 128 held-out events before checking the synthetic truth. Both observers were wrong by −5.000 seconds. Their mutual root-mean-square difference was only 2.61 × 10⁻¹⁴ seconds. [Growth histories and the shared-reference test, Figures 2 and 4](/papers/stardate-siml.pdf#page=7)

The results below are conditional 95% age intervals in billions of years for the bounded, piecewise growth model. The evidence, prior and model family belong with each interval.

| Evidence and prior | Synthetic age interval |
| --- | ---: |
| Present mass, broad prior (L0) | 3.445–13.585 Gyr |
| Through an independent older observation, broad prior (L3) | 3.724–9.715 Gyr |
| Same L3 evidence, seed-favoring prior | 4.508–7.327 Gyr |
| With external seed information, broad prior (L4) | 6.304–8.303 Gyr |

A separate prospective experiment asked which additional observation could reduce uncertainty. More precise present mass changed the mean interval width by 0.000030 Gyr, below the 0.002650 Gyr simulation standard error. Learning whether a seed existed three billion years earlier and, if so, its mass reduced the mean width by 3.118667 Gyr (standard error 0.216626). Feasibility of obtaining the proposed historical observation remains unknown. A distinct Gaussian control with known seed and growth rate covered 281 of 300 nominal 95% intervals under the matched model and zero of 300 after a deliberate bias. [Inference and prospective experiments, Figures 3–5](/papers/stardate-siml.pdf#page=9)

## What can be reproduced

Revising the L3 historical mapping to L4 left the synthetic operational archive byte-identical. Independent review can begin with the public [frozen results](https://raw.githubusercontent.com/SIML-Life/stardate-siml/5425c209fdde8b28a788a0ffcae8dedff58d60e4/product/stardate-siml/data/results.json) and [provenance ledger](https://raw.githubusercontent.com/SIML-Life/stardate-siml/5425c209fdde8b28a788a0ffcae8dedff58d60e4/product/stardate-siml/data/provenance.json). The captioned 40-second illustration is silent. Its shrinking object visualizes the energy convention.

The public-source audit passed 129 of 130 tests. The remaining test depended on a missing external-document cache. The installed-wheel baseline and source-archive regeneration also lacked required files. The paper identifies remaining issues with decimal rounding, conversion between frequency scales, exact fractional input and normalization of extreme direction vectors. Those limits matter to anyone attempting interoperable records. The paper credits Richard as author and Deep SIML Labs as his affiliation. [Release audit and limitations, §7](/papers/stardate-siml.pdf#page=12)
