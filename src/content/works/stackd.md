---
title: StackD
tagline: Animated interface components, in React and Figma
kind: Component Store
category: Products
status: Live at stackd.codes
banner: /works/stackd/banner.webp
role: Founder · Design Engineer
stack: [React, TypeScript, Tailwind, Next.js, Figma Plugin API, MCP]
link: https://www.stackd.codes
linkLabel: Open the store
---

A store of animated interface components in React and Tailwind, each one also a Figma file with its variants and states. Most of the code is free; the Figma files come with StackD Pro.

## About

The newest components are made for online shops: a lookbook with pages you turn, a product page, an order tracker and Atelier, a shop dashboard laid out like a fashion magazine. The Bot, with fur, is the mascot.

## Why

Designers and developers keep rebuilding the same small pieces of interface, and most free components look the same. I wanted a few with more care in the motion, ready in both Figma and code.

## How it's built

Solo. React, TypeScript and Tailwind with no other libraries. The store is Next.js on Vercel, with Polar for payments and Supabase for downloads. I wrote the Figma plugins that build the files.

## Decisions

### Agents are customers too
A shadcn registry and an MCP server serve the same components as the store. With a Pro key, a developer can ask Claude or Codex for a component and get the code without leaving the editor.

### A page that turns like paper
In the lookbook the fold follows your finger and the page stays tied to the spine. The shadows fade out before the page lands, so it never jumps.

### Only what is on screen moves
Parts of the store dropped to about 35 fps on a slowed-down processor. Previews now stop when they leave the screen, and the same test runs at 60.
