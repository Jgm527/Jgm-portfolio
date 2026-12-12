---
title: Warehouse & Tools
order: 6
groups: [projects]
types: [Project]
year: 2025
oneLiner: Two legacy intranets, a Laravel rewrite on the way.
hook: Two legacy intranets. A Laravel rewrite on the way.
role: Design and development   # TODO: confirm solo
timeline: Built May – June 2025
stack: [PHP, MySQL, PHPMailer, TCPDF, Chart.js]
status: Legacy version working; Laravel rewrite planned
links: []
draft: true
editorNote: Publish only once the human confirms whether this was built during the work placement (Section 12, item 1).
---

## What they are

Two internal management apps for a technical warehouse. One manages the parts inventory (part types, parts, warehouse sections and locations, history and delivery notes). The other manages tool loans (tools, tool types, locations and movement history).

## What they do

- Login, registration with approval (pending, active or rejected) and three roles: admin, technician and read-only
- Password reset by email
- Full create, read, update and delete on every entity
- Change history with before/after diffs stored as JSON
- Delivery notes, filterable reports and PDF export
- Charts with Chart.js
- An interactive warehouse floor plan, with zones saved as percentages (position, size, rotation and colour)

## Where it’s going

A single Laravel application with two modules instead of two separate projects, sharing users, authentication and layout. The goals of the rewrite:

- Security hardening: prepared statements everywhere, CSRF protection and no hard-coded secrets
- One shared codebase instead of two near-copies
- Composer, autoloading and centralised validation
- Roles through policies, and the existing Chart.js and floor-plan code kept as they are

<!-- TODO: Result, after the rewrite: before/after screenshots and what changed -->
