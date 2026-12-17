---
title: Build your own vault
order: 6
groups: [talks]
types: [Workshop]
year: 2026
oneLiner: Every student leaves with a vault of their own.
hook: Build an agent that answers from your own notes
role: Workshop facilitator
timeline: 18 December 2026
stack: []
status: Delivered
facts:
  - label: Format
    value: Hands-on workshop, 90 minutes
  - label: Audience
    value: First-year DAW students
links:
  - label: Presentation
    url: https://presentacion-1daw.vercel.app/
draft: false
---

## The idea

Born from the talk. I ran it with one collaborator: each student builds their own vault with an AI agent and ends the session by asking it a question and getting the answer from their own notes.

## How it works

The setup is deliberately simplified. It is not the vault I use myself: it is a smaller version so students can build something practical, simple and functional in the time the class allows.

- Two files drive everything: AGENTS.md (how the agent behaves) and schema.md (how the vault is structured).
- Four folders: fuentes/, notas/, reglas/ and diario/ (sources, notes, rules and journal).
- A cap of 6 notes per batch, so the knowledge graph doesn’t turn into noise.
- A checkpoint rule: nobody moves to the next block until 90% of the room has finished the previous one.
- Obsidian comes last, once there are real notes to look at.

<!-- TODO: Result: number of students, feedback, what he’d change -->
