---
title: Aithority
tagline: EU AI Act compliance for companies that use AI
kind: Compliance SaaS
category: Products
status: May to Oct 2026
banner: /works/aithority/banner.webp
role: Cofounder & full-stack developer
stack: [Next.js, Node, Turso, Microsoft Graph, Claude Haiku]
link: https://www.aithority.com.es
linkLabel: Open the landing
---

EU AI Act compliance for companies that use AI in hiring, credit or biometrics. It inventories every system, classifies its Annex III risk and produces dated evidence a client will accept. Accepted into Lanzadera, in Spain.

## About

Connect Microsoft 365, Google Workspace or an AI provider's admin key; the systems are created for you, the risk class is suggested and a person confirms. Then a PDF the company can send to its client.

## Why

Startups and scale-ups using AI need to know whether they comply with the EU AI Act. Our audits flagged tools like Cursor and some AI models as compliance risks. Tested with companies in the accelerator; I ran the founder conversations myself.

## How it's built

I built the product, the UI, the classification and the backend: Next.js, Node, the Microsoft 365 and Google Workspace admin APIs, Claude Haiku for a suggested class, and Turso.

## Decisions

### Time to value was over seven minutes
Cut to a three-step onboarding: connect a workspace, the system is created, the AI suggests a class and a person confirms.

### The engine suggests, a human confirms
Selling fully automatic compliance would fail the first serious legal question.

### Departments vanished on every reload
Render's disk is wiped on every redeploy. Instead of a bigger plan, the database moved to Turso.
