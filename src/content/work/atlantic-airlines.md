---
title: Atlantic Airlines
order: 4
groups: [projects]
types: [Project]
year: 2026
oneLiner: PostgreSQL to MongoDB, every modelling decision justified.
hook: 33,860 documents, every choice defended
role: Database and frontend
team: Pair project with Enrique Caballero   # TODO: link to Enrique
timeline: 18 – 31 May 2026, DAW coursework (2025–26)
stack: [PostgreSQL, MongoDB Atlas, Python, Next.js, n8n, Discord]
status: Completed, final delivery
links:
  - label: Repository
    url: https://github.com/Jgm527/atlantic-airlines
draft: false
---

## The problem

Model European airlines properly in a relational database, several airlines with some owned by others, then justify and carry out a move to NoSQL, and prove that it works with a real application on top.

## What I built

A full relational model with 11 tables, filled by a Python generator of around 34,000 inserts. A migration to MongoDB Atlas that produced 33,860 documents in 9 collections. A Next.js frontend that queries the real data. And an n8n workflow that posts a daily summary to Discord.

## Key decisions

- Full embedding inside flights.
- Extended reference pattern for routes, aircraft and tickets.
- A polymorphic collection for employees.
- GeoJSON with a 2dsphere index for geographic queries.

## Result

11 relational tables, 33,860 documents across 9 collections, a connected frontend and an automated daily report.

<!-- TODO: What I’d do differently (1–2 sentences, his own words) -->
