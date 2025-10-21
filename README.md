
# XState Wizard — Clean Architecture

This example shows a 15‑step wizard with **clear separation** of concerns:

- **domain/** — step order and labels, plus pure `pruneAfter(step, data, order)` logic
- **types/** — all shared types
- **machine/** — XState machine (navigation & edit events)
- **hooks/** — `useWizardMachine()` adapter
- **ui/** — presentation (no business logic): nav, step form, page
- **App.tsx** — routing shell

## Behavior (your requirement)

- Navigate back from step 9 → 7: **no pruning**.
- Only when you **edit step 7** do steps **8..15** get pruned (including 8 & 9).
- Save to API at the end (simulated).

## Run

```bash
npm install
npm run dev
```

## Key files

- `domain/prune.ts` — pure function containing the **only** clearing rule
- `machine/wizardMachine.ts` — handles `GO_TO`, `BACK`, `NEXT`, `EDIT`, `RESET`
- `ui/components/*` — dumb UI; all state via machine

## Why this is clean

- Business rule (pruning) is **pure, testable**, and **reused** by the machine.
- UI doesn’t know about pruning at all; it only fires `EDIT`.
- Navigation is declarative; back doesn’t sprinkle deletes.
