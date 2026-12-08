---
title: "Bestie Bot"
slug: "bestie-bot"
category: "work"
kind: "Assistive technology and AI research"
date: "2020"
dateLabel: "2020–2024"
status: "Selected career work"
summary: "Richard Everts co-founded Bestie Bot and ran its operations and sales. He led the engineering team and the federally funded research behind Bestie II, a home-monitoring system for older adults, including people living with Alzheimer’s disease and related dementias."
topics: ["Dementia caregiving", "Assistive technology", "Computer vision", "Full-stack engineering"]
role: "Co-founder, CEO, CTO, and principal investigator"
authors: ["Richard Everts"]
sources:
  - label: "Bestie Bot’s archived team and mission"
    url: "https://web.archive.org/web/20210227131430/https://www.bestiebot.com/about-us/"
  - label: "Original Bestie I product documentation"
    url: "https://web.archive.org/web/20210626031706/https://bestiebot.com/products/bestie-i"
  - label: "Penn Nursing’s 2022 pilot award announcement"
    url: "https://www.nursing.upenn.edu/live/news/2224-penn-collaboratory-to-fund-more-than-21m-in-grants"
  - label: "PennAITech’s September 2023 interview with Richard"
    url: "https://www.pennaitech.org/_files/ugd/197d7a_c0a994b2fb344005965c02f2f37b0c61.pdf"
  - label: "a2 National Symposium pitch competition finalists"
    url: "https://www.a2collective.ai/blog-posts/meet-the-finalists-presenting-in-the-a2-national-symposium-pitch-competition"
  - label: "LancasterOnline’s March 2024 sponsored feature on Bestie Bot"
    url: "https://lancasteronline.com/sponsored/lancaster-based-bestie-bot-uses-ai-to-help-those-aging-in-place/article_b24ac65c-db1e-11ee-8a2e-57f7a201c54e.html"
  - label: "US patent 11,388,238, granted July 12, 2022"
    url: "https://patents.google.com/patent/US11388238B2/en"
featured: true
related: ["the-tommy-foundation", "situational-awareness-patent", "llms-and-aging"]
---

## How could a caregiver tell someone needed help?

I co-founded Bestie Bot with Sugey Cruz. As a parent and caregiver, I knew how much I could learn by paying attention to someone’s daily routine. Families caring for a parent with Alzheimer’s disease or another dementia faced a version of the same problem. How could they recognize a change when they couldn’t be in the room? I began experimenting in my garage. [My work at The Tommy Foundation](/work/the-tommy-foundation)

## Bestie I and the home hub

Bestie I connected to the lights and sensors people already had on a Philips Hue system. It learned patterns locally. A light coming on for a trip to the bathroom at three in the morning might be routine in one household and unusual in another. The hub kept a history of those events, and its web API gave owners access to their own data. I wrote a guide showing developers how to read it from a computer on the same home network. [My 2020 guide to the local API](https://web.archive.org/web/20210213030850/https://www.bestiebot.com/2020/11/09/local-web-api-introduction-for-the-bestie-i/)

## The a2 award and Bestie II

Bestie Bot was self-funded in its early years. In 2022 I secured an a2 Pilot Award for Bestie Bot and served as principal investigator. PennAITech selected our home-monitoring and telehealth project for the first cohort of the program, which the National Institute on Aging funded. [Penn Nursing’s award announcement](https://www.nursing.upenn.edu/live/news/2224-penn-collaboratory-to-fund-more-than-21m-in-grants)

I remember Bestie Bot being selected as a top-ten funding recipient. We completed the full Small Business Innovation Research (SBIR) paperwork for our subaward through the program. The grant funded Bestie II, which combined stereo vision for depth with thermal sensing.

A person on the floor might have fallen or might be playing with a pet. That distinction mattered to a caregiver deciding whether to call for help. Our team developed the camera and the software to interpret movement, flag possible falls, and follow changes in mobility over time. To protect privacy, the device processed images on the camera and sent text to a hub in the home. A household could opt into remote alerts for a caregiver. By early 2024 the dashboard could save a temperature reading for a future visit, and we were preparing the camera systems for pilot installations.

## Running the company and building the product

As CEO and CTO, I ran Bestie Bot’s day-to-day operations and built a distributed team of more than 30 engineers. I recruited across multiple continents, conducted technical interviews, and decided whom to hire. Once engineers joined, I mentored them, gave performance reviews, and set the technical direction for their work.

I also handled sales and customer relationships. Working with elder-care facilities and research partners helped me decide what the team should deliver next. Take the dashboard’s ability to save a temperature reading for a future visit. That feature reached from the embedded software on the camera through the backend services to the screen where someone would look for the reading again. I coordinated the engineers on both ends of that exchange alongside the people building our infrastructure and computer vision systems.

As principal full-stack AI engineer, I built Python services that handled events from NVIDIA devices in the home and a retrieval system that could use thermal and depth-camera data together. My patent describes how observations from different sensors can share a representation of a place as it changes over time. That work informed our Erana Engine. [Read the patent record](/research/situational-awareness-patent)

For elder-care facilities and research partners, I delivered web and mobile applications built with React, Next.js, and React Native. I led the work connecting language models and computer vision to digital models of physical spaces for telehealth. Before rolling software out more widely, we evaluated it, released it to a small group, and monitored how it ran.

## Sharing the work

Bestie Bot was a finalist in the inaugural a2 National Symposium pitch competition in 2023. That September, PennAITech featured our project in an interview about fall monitoring, mobility testing, and remote temperature checks. Later that year I joined a Johns Hopkins symposium on what language models might offer older adults and caregivers. [PennAITech interview, page 7](https://www.pennaitech.org/_files/ugd/197d7a_c0a994b2fb344005965c02f2f37b0c61.pdf#page=7) · [Johns Hopkins symposium](/speaking/llms-and-aging)

In March 2024, a sponsored LancasterOnline feature described how Bestie II processed images in the home and how a caregiver could receive an alert. That month I also joined WITF’s *The Spark* for a broader conversation about AI and the future of work. [LancasterOnline feature](https://lancasteronline.com/sponsored/lancaster-based-bestie-bot-uses-ai-to-help-those-aging-in-place/article_b24ac65c-db1e-11ee-8a2e-57f7a201c54e.html) · [WITF interview](/speaking/ai-and-work-on-the-spark)
