
import { useMachine } from '@xstate/react'
import { wizardMachine } from '@machine/wizardMachine'

export function useWizardMachine() {
  const [state, send] = useMachine(wizardMachine)
  return { state, send, ctx: state.context }
}
