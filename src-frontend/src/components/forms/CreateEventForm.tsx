import type { FC } from 'react'
import { Events$create } from '#/api/events'
import type { ScheduledEvent } from '#/api/events'
import { useAppForm } from '#/forms/appForm'
import { eventFormOptions, toEventInput } from '#/forms/eventForm'
import { EventForm } from './EventForm'

export const CreateEventForm: FC<{
  scheduledDate: string
  onSaved: (event: ScheduledEvent) => Promise<void>
  onClose: () => void
}> = ({ scheduledDate, onSaved, onClose }) => {
  const form = useAppForm({
    ...eventFormOptions,
    defaultValues: { name: '', scheduledDate, details: '' },
    onSubmit: async ({ value }) => {
      const event = await Events$create(toEventInput(value))
      await onSaved(event)
    },
  })

  return (
    <EventForm
      form={form}
      title="เพิ่มกิจกรรม"
      titleId="create-event-form-title"
      onClose={onClose}
    />
  )
}
