import { Dialog } from '@mui/material'
import type { FC } from 'react'
import { Events$update } from '#/api/events'
import type { ScheduledEvent } from '#/api/events'
import { useAppForm } from '#/forms/appForm'
import { eventFormOptions, toEventInput } from '#/forms/eventForm'
import { EventForm } from './EventForm'

export const EditEventForm: FC<{
  event: ScheduledEvent
  onSaved: (event: ScheduledEvent) => Promise<void>
  onClose: () => void
}> = ({ event, onSaved, onClose }) => {
  const form = useAppForm({
    ...eventFormOptions,
    defaultValues: {
      name: event.name,
      scheduledDate: event.scheduledDate,
      details: event.details ?? '',
    },
    onSubmit: async ({ value }) => {
      const saved = await Events$update(event.id, toEventInput(value))
      await onSaved(saved)
      onClose()
    },
  })

  const titleId = `edit-event-${event.id}-title`

  return (
    <Dialog
      open
      fullWidth
      maxWidth="sm"
      aria-labelledby={titleId}
      onClose={(_, reason) => {
        if (reason === 'escapeKeyDown' && !form.state.isSubmitting) onClose()
      }}
    >
      <EventForm
        form={form}
        title="แก้ไขกิจกรรม"
        titleId={titleId}
        onClose={onClose}
      />
    </Dialog>
  )
}
