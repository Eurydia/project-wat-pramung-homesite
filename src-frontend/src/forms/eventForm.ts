import { formOptions } from '@tanstack/react-form'
import z from 'zod'
import type { EventInput } from '#/api/events'

export const eventFormOptions = formOptions({
  defaultValues: { name: '', scheduledDate: '', details: '' },
  validators: {
    onSubmit: z.object({
      name: z.string().refine((name) => name.trim().length > 0, 'ระบุชื่อกิจกรรม'),
      scheduledDate: z.iso.date({ error: 'ระบุวันที่ให้ถูกต้อง' }),
      details: z.string(),
    }),
  },
})

export const toEventInput = (
  value: NonNullable<typeof eventFormOptions.defaultValues>,
): EventInput => ({
  name: value.name.trim(),
  scheduledDate: value.scheduledDate,
  details: value.details.trim() || null,
})
