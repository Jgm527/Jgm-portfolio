---
title: Maneva
order: 1
groups: [projects]
types: [Project, Competition]
year: 2026
oneLiner: AI agents that run a hair salon. 1st place at InnovaTech FP 2026.
hook: Book a haircut by just asking
role: Database, WhatsApp booking and project defence
team: 4 people   # TODO: add names and links
timeline: November 2025 – May 2026 (final delivery 22 May 2026); still in development
stack: [React Native, Expo, TypeScript, Supabase, PostgreSQL, n8n, DeepSeek, GPT-4o, Whisper, TTS]
status: Working prototype with 17 modules
recognition: 1st place at InnovaTech FP 2026 (L’Oréal challenge), 79/100 in the Xunta’s evaluation
links: []        # TODO: demo / video / repo / press
draft: false
---

## The problem

Running a hair salon means juggling bookings, schedules, marketing, invoicing and customer conversations. Maneva brings all of it into one platform, priced for small businesses.

## What it does

Maneva is a management SaaS for hair salons, built around AI agents. Clients can book in natural language, and the salon gets an agenda, marketing tools, invoicing and business intelligence, plus a voice interface. The prototype covers 17 modules.

## My part

I worked on the database and on booking through channels outside the app, such as WhatsApp. I also helped prepare and deliver the project defence. As in any four-person team I touched other areas too, the interface and parts of the backend among them, but to a lesser extent.

## Key decisions

- Supabase as the backend: PostgreSQL, authentication and edge functions in one service.
- DeepSeek and GPT-4o for the language models, with Whisper and text-to-speech for voice.
- n8n to orchestrate the automation: at the time it was what one of the team already knew how to use.
- A freemium model with three tiers: €0, €12 and €30.

## Result

First place at InnovaTech FP 2026 in the L’Oréal challenge, with 79/100 in the Xunta’s evaluation. Development continues, funded by the prize.

## What I’d do differently

Today I’d code the automations directly against an API, depending as little as possible on external services that are easy to replace and maintain.
