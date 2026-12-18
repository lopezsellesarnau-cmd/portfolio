---
title: Hilo
tagline: The family app for looking after grandparents
kind: iPhone App
category: Products
status: Live on the App Store
banner: /works/hilo/banner.webp
role: Cofounder & CTO · Product Engineer
stack: [Expo, React Native, TypeScript, Supabase, Claude API, Stripe]
link: https://apps.apple.com/app/id6822277860
linkLabel: Open on the App Store
---

The family app for looking after grandparents. One app the whole family shares: pills grouped by time of day with reminders, appointments, weight, notes for the doctor and medical documents encrypted end to end. Around it, a family book that is printed as a hardcover album at 30 pages.

## About

Today at a glance, health and documents for the family; a code and one-tap pill reminders for the grandparents; a family book written together and printed at 30.

## Why

Many older people live alone, and their families call to ask the same things: how are you, did you take your pills. Hilo started with the customer first, then the code.

In Cádiz (2020), 32% of calls to the alarm-button service were people who wanted to talk, not emergencies; 60% of users lived alone.

## How it's built

Designed in Figma, built with Expo, React Native and TypeScript. Supabase in Frankfurt with row level security. Edge Functions: Claude Sonnet writes a page from dictation, Talk to Hilo answers by voice, and Stripe takes the printed album, printed by Prodigi.

## Decisions

### One app, not two
Grandparents and relatives didn't understand an app with two sides. Version 1.2 is one family app: the grandparents join with a six-digit code and see the same screens with bigger text.

### Documents only the family can open
Medical papers are encrypted end to end with a family key that lives on the family's phones. Ask Hilo searches them on the phone, so the server never reads them.

### Pills as alarms, not a list
Most people take five or six pills together after a meal. One reminder per group, and one tap marks them all as taken.
