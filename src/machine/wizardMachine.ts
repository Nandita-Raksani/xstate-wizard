
import { createMachine, assign } from 'xstate'
import type { WizardContext, StepId, DataMap } from '@types/wizard'
import { ORDER } from '@domain/steps'
import { pruneAfter } from '@domain/prune'

type GoTo = { type: 'GO_TO', step: StepId }
type Next = { type: 'NEXT' }
type Back = { type: 'BACK' }
type Edit = { type: 'EDIT', step: StepId, patch: Partial<{ value: string }> }
type Reset = { type: 'RESET' }

export type WizardEvent = GoTo | Next | Back | Edit | Reset

export const wizardMachine = createMachine({
  types: {} as {
    context: WizardContext
    events: WizardEvent
  },
  context: {
    order: ORDER,
    current: ORDER[0],
    data: {},
  },
  on: {
    GO_TO: {
      // navigation only, do not prune here
      actions: assign(({ event }) => ({
        current: (event as GoTo).step
      }))
    },
    NEXT: {
      actions: assign(({ context }) => {
        const i = context.order.indexOf(context.current)
        return { current: context.order[i + 1] ?? context.current }
      })
    },
    BACK: {
      // Back does not prune by design
      actions: assign(({ context }) => {
        const i = context.order.indexOf(context.current)
        return { current: context.order[i - 1] ?? context.current }
      })
    },
    EDIT: {
      // If actual change, prune data for steps after the edited step
      actions: assign(({ context, event }) => {
        const { step, patch } = event as Edit
        const prev = context.data[step] ?? {}
        const next = { ...prev, ...patch }
        const changed = JSON.stringify(prev) !== JSON.stringify(next)

        // Always update the edited step
        const updated: DataMap = { ...context.data, [step]: next }

        if (!changed) return { data: updated }

        return { data: pruneAfter(step, updated, context.order) }
      })
    },
    RESET: {
      actions: assign(() => ({ current: ORDER[0], data: {} }))
    }
  }
})
