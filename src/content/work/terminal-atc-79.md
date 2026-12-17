---
title: Terminal ATC-79
order: 3
groups: [projects]
types: [Project]
year: 2026
oneLiner: A 1970s air-traffic terminal you run by typing commands.
hook: Can you handle 3.5× traffic?
role: 'Solo developer: design, code and database'
timeline: 9 May – 1 June 2026, DAW coursework (2025–26)
stack: [Java Swing, MVC, PostgreSQL, Gson]
status: Complete MVP delivered
links:
  - label: Repository
    url: https://github.com/Jgm527/Terminal-ATC-79
draft: false
---

## The problem

The goal was a TRACON simulator set in the 1970s, where aircraft obey physics, separation rules matter and every session is scored.

## What it does

You control the air traffic arriving at an airport from a terminal with custom commands: direct flights by altitude, speed and heading so everyone can land while following aviation safety rules. There are 7 airports with 7 difficulty levels, plus a leaderboard with authentication and persistent game data.

## Key decisions

- A command-driven interface instead of a complex GUI: it was my first Java project and we hadn’t seen GUIs in class yet. Swing already felt like a stretch, so I stuck to what I knew, and the 1970s setting made a terminal feel right instead of out of place.
- A fallback to preloaded data when no database is available, so the game always starts.
- Progressive difficulty across airports instead of a single fixed scenario.
- MVC architecture, with PostgreSQL persistence.

## Result

36 classes, 7 airports, 10 aircraft, a leaderboard, authentication and saved games, delivered as a complete MVP in about three weeks.

<!-- TODO: What I’d do differently (1–2 sentences, his own words) -->
