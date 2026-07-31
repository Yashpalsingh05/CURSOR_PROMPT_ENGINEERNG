# AI Tool Workflow

## Primary AI Tool

Cursor is the primary AI development environment for this assessment.

## Context Setting

Before each phase, I provide Cursor with the assessment brief, the current repository state, the requested phase, and relevant files. Persistent project context and phase traceability will be maintained in `tool-specific/cursor-workflow/`.

## Requirement Analysis

I use AI to identify explicit requirements, assumptions, edge cases, and acceptance criteria. I compare the results with the assessment brief and retain the brief as the source of truth.

## Planning and Design

I use AI to propose small, ordered implementation tasks, architecture options, data-model constraints, API contracts, and test strategy. I review those proposals before adopting them and document material decisions.

## Code Generation

I use AI to assist with focused, reviewable changes after requirements and design are documented. I do not ask it to generate the entire application in a single step or introduce optional Stretch features before Core is complete.

## Validation of AI-Generated Code

I inspect changes for correctness, security, maintainability, and alignment with the documented design. I run applicable type checks, linting, builds, and tests before treating a phase as complete. Actual results, including failures, will be recorded rather than inferred.

## Testing

I use AI to help identify meaningful behavior and edge cases, then implement deterministic tests that protect those behaviors. The state-machine integration tests required by the assessment will be prioritized.

## Debugging

I use AI to interpret observed failures, propose focused hypotheses, and suggest verification steps. I only record debugging issues that occurred during development and distinguish verified causes from suggestions.

## Code Review

I use AI for a structured review of architecture, validation, state-machine enforcement, error handling, security, testing, and TypeScript quality. Recommendations are accepted, modified, or rejected with documented engineering reasoning.

## Information Not Shared Unnecessarily

I avoid sharing secrets, credentials, tokens, private keys, production data, personal data, and other confidential information. Environment files will use placeholders and no secrets will be committed.

## Reusable Workflow

This workflow is designed to be reusable: establish context, analyze requirements, design before implementation, make small changes, validate evidence, document decisions, and preserve prompt history and traceability.

## Current Phase Evidence

For Phase 0, I asked Cursor to inspect the complete repository and compare it with the assessment brief before making changes. The inspection confirmed a greenfield repository with no existing source, package manifest, tests, database, configuration, README, or lifecycle artifacts. I accepted the assessment's preferred baseline stack—React + TypeScript + Vite, Node.js + TypeScript + Express, PostgreSQL, Prisma, and Vitest-family tools—because no existing implementation needed to be preserved.
