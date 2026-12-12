---
title: Terminal ATC-79
order: 3
groups: [projects]
types: [Project]
year: 2026
oneLiner: A 1970s air-traffic terminal you run by typing commands.
hook: Type the command. Keep the planes apart.
role: Solo (design, code and database)
timeline: 9 May – 1 June 2026, DAW coursework (2025–26)
stack: [Java Swing, MVC, PostgreSQL, Gson, .env]
status: Complete MVP delivered
links: []        # TODO: repo / demo video / screenshots
draft: false
---

## The problem

The goal was a TRACON simulator set in the 1970s, where aircraft obey physics, separation rules matter and every session is scored.

## What it does

You manage traffic by typing commands such as H, A, S and CLR ILS. There are 7 airports with difficulty rising from 1× to 3.5×, 10 aircraft, a leaderboard, authentication and saved games.

## Key decisions

- A command-driven interface instead of a complex GUI. <!-- TODO: why? his own words -->
- A fallback to preloaded data when no database is available, so the game always starts.
- Progressive difficulty across airports instead of a single fixed scenario.
- MVC architecture, with PostgreSQL persistence and configuration through .env.

## Result

36 classes, 7 airports, 10 aircraft, a leaderboard, authentication and saved games, delivered as a complete MVP in about three weeks.

<!-- TODO: What I’d do differently (1–2 sentences, his own words) -->
