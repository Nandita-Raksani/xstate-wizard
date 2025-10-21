
import { useEffect, useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import type { StepId } from '@types/wizard'
import { ORDER } from '@domain/steps'
import { WizardNav } from '@ui/components/WizardNav'
import { StepForm } from '@ui/components/StepForm'
import { useWizardMachine } from '@hooks/useWizardMachine'

export function WizardPage() {
  const { state, send, ctx } = useWizardMachine()
  const params = useParams()
  const navigate = useNavigate()

  const stepId = (params.stepId ?? ORDER[0]) as StepId
  useEffect(() => {
    send({ type: 'GO_TO', step: stepId })
  }, [stepId, send])

  const idx = ORDER.indexOf(stepId)
  const prevId = ORDER[idx - 1]
  const nextId = ORDER[idx + 1]
  const value = ctx.data[stepId]?.value ?? ''

  return (
    <div>
      <WizardNav current={ctx.current} />
      <StepForm
        stepId={stepId}
        value={value}
        onChange={(val) => send({ type: 'EDIT', step: stepId, patch: { value: val } })}
        onBack={prevId ? () => navigate(`/step/${prevId}`) : undefined}
        onNext={nextId ? () => navigate(`/step/${nextId}`) : undefined}
        onSave={() => {
          alert('Saving to API (simulated). Open console for payload.')
          console.log('API payload:', ctx.data)
        }}
      />
      <pre style={{ marginTop: 16, background: '#f7f7f7', padding: 12, borderRadius: 6, overflow: 'auto' }}>
        <strong>Context:</strong>{"\n"}
        {JSON.stringify(ctx, null, 2)}
      </pre>
    </div>
  )
}
