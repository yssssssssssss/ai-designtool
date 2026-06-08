# AI Design Tool MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a runnable React/TypeScript MVP for matching complete page templates and replacing componentized draft nodes with same-category Zero MCP-style components.

**Architecture:** The app keeps mock template/component data in focused modules, transforms a selected template into a draft, renders the draft as a fixed page preview canvas, and performs replacement through pure domain functions. UI components stay thin and call domain utilities for matching, selection, and replacement.

**Tech Stack:** Vite, React, TypeScript, Vitest, plain CSS.

---

## File Map

- `package.json`: scripts and dependencies.
- `vite.config.ts`: Vite and Vitest config.
- `src/domain/types.ts`: shared domain types.
- `src/domain/mockData.ts`: local templates, components, and category mappings.
- `src/domain/search.ts`: requirement-to-template matching and component search.
- `src/domain/draft.ts`: draft creation, hit testing, and component replacement.
- `src/domain/draft.test.ts`: tests for matching, hit testing, and replacement behavior.
- `src/App.tsx`: app state composition.
- `src/components/*`: focused UI pieces for search, template cards, canvas, component menu, and loading layer.
- `src/styles.css`: product UI styling.

## Tasks

### Task 1: Project Bootstrap

- [ ] Create Vite/React/TypeScript project files.
- [ ] Add Vitest configuration.
- [ ] Add initial README and design docs.

### Task 2: Domain Model

- [ ] Define template, component, draft, node, category, and operation types.
- [ ] Add mock Zero MCP-style components using `mcp-` names.
- [ ] Add complete page templates with business tags and component trees.

### Task 3: Search And Draft Logic

- [ ] Implement weighted template search.
- [ ] Implement same-category component search.
- [ ] Implement draft creation from template.
- [ ] Implement bounds hit testing.
- [ ] Implement component replacement with light height adaptation and operation log creation.
- [ ] Add Vitest coverage for the domain rules.

### Task 4: Workbench UI

- [ ] Implement requirement search panel.
- [ ] Implement Top 3-5 template cards with match reasons.
- [ ] Implement fixed page preview canvas with component thumbnail tiles.
- [ ] Implement click selection and component menu.
- [ ] Implement search/recommend replacement UI.
- [ ] Implement modular skeleton loading and AI pointer states.

### Task 5: Verification

- [ ] Run tests.
- [ ] Run production build.
- [ ] Start local dev server and provide URL.

