---
title: Casa
tagline: AI agents that check a rental listing before you pay the deposit
kind: AI Agents
category: AI & ML
status: Hackathon, team of three
banner: /works/casa/loop.mp4
video: /works/casa/demo.mp4
poster: /works/casa/poster.jpg
role: Backend, data & agents
stack: [TypeScript, Node, NVIDIA Nemotron, Zetaris, Catastro API]
link: https://github.com/lopezsellesarnau-cmd/before-you-pay
linkLabel: Open the repository
---

Before you pay the deposit on a flat in Spain, Casa checks the listing: the size against Catastro, the price against the official rent index, the deposit and fees against the law, and signs of a scam.

## About

A planner agent sends each check to a specialist agent (size, price, law, photos, scams), and a critic agent goes over every finding. If confidence is low, it asks a person to review.

## Why

Renters find out the flat is smaller, or the fees are illegal, after they have paid. The data to check it is public, but nobody checks it by hand.

## How it's built

Built in six days for the Open Agent Hackathon 2026 with Juna Han and Ayoub Arramdani, a remote team. My part: the backend, the data and the agents, in TypeScript and Node, with Nemotron through NVIDIA NIM.

## Decisions

### The critic drops anything without a source
Every finding needs a quote or a data source. With the real model, the critic caught an invented guarantee and explanations with no citation.

### The price is checked on the real size
The demo flat was listed as 72 m²; Catastro says 56. On the real size the rent was 25.9 €/m², above the district's 75th percentile.
