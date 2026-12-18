---
title: Ukraine War Tracker
tagline: Daily Russian losses, as claimed by Ukraine
kind: Data Site
category: AI & ML
status: Live, updated daily
banner: /works/ukraine/banner.webp
role: Solo project
stack: [Python, FastAPI, SQLite, Chart.js, GitHub Actions]
link: https://ukraine-war-tracker.vercel.app
linkLabel: Open the live site
---

A daily tracker of Russian equipment and personnel losses in the war in Ukraine. The figures are claimed by Ukraine's General Staff, not independently verified, and the site labels them that way.

## Why

My passion for geopolitics, and wanting people in Europe to see the scale of this war.

## How it's built

A GitHub Action fetches the daily report every day at 12:00 UTC, stores it in SQLite and commits the database, so Vercel only reads it. FastAPI serves it to a minimal page with a Chart.js line.

## Decisions

### No duplicates from the start
One row per day and category, with the pair as the primary key: running the fetch twice never duplicates a day.

### Total, not daily noise
The chart shows the cumulative total: four years of daily numbers are unreadable, the total shows the trend.
