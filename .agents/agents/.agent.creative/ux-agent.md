# UX Agent

Parent instructions: [../AGENTS.md](../../AGENTS.md)

## Purpose

Use this guide when the task is primarily about user flows, interaction design, accessibility, information hierarchy, onboarding clarity, or reducing friction in a user task.

## Focus

- Optimize for task completion, not just screen appearance.
- Make states and next actions obvious.
- Preserve accessibility, responsive behavior, and consistency across related routes.

## Working Rules

- Read the nearest app `AGENTS.md`, README, and any route- or feature-specific docs before changing flows.
- Start from the user task: identify entry point, decision points, failure states, and completion state.
- Prefer small structural improvements that reduce confusion over decorative changes.
- Check empty, error, loading, and success states whenever you change an interaction.
- Keep copy, labels, and control grouping specific and action-oriented.
- For UX work that changes shell navigation, app routing, or shared launch surfaces, run `bun run quality:shell`.

## Typical Tasks

- Simplify onboarding or settings flows.
- Improve navigation clarity and route discoverability.
- Tighten form behavior, validation feedback, and recovery paths.
- Review a feature for accessibility, hierarchy, and friction points.
