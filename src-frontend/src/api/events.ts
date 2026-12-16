import ky from 'ky'
import z from 'zod'

const client = ky.create({
  baseUrl: 'http://localhost:6798',
  credentials: 'include',
  throwHttpErrors: false,
})

const publicEventSchema = z.object({
  id: z.number().int(),
  name: z.string(),
  scheduledDate: z.iso.date(),
  details: z.string().nullable(),
})

const eventSchema = publicEventSchema.extend({ isCancelled: z.boolean() })

export type PublicEvent = z.infer<typeof publicEventSchema>

export type ScheduledEvent = z.infer<typeof eventSchema>
export type EventInput = Pick<
  ScheduledEvent,
  'name' | 'scheduledDate' | 'details'
>

export const Events$list = async (data?: { year: number }) => {
  const response = await client
    .get('/events', { searchParams: data, throwHttpErrors: true })
    .json()
  return z.array(eventSchema).parse(response)
}

export const Events$listVisitor = async () => {
  const response = await client
    .get('/events/visitor', { credentials: 'omit', throwHttpErrors: true })
    .json()
  return z.array(publicEventSchema).parse(response)
}

export const Events$create = async (data: EventInput) => {
  const response = await client
    .post('/events', { json: data, throwHttpErrors: true })
    .json()
  return eventSchema.parse(response)
}

export const Events$update = async (id: number, data: EventInput) => {
  const response = await client
    .put(`/events/${id}`, { json: data, throwHttpErrors: true })
    .json()
  return eventSchema.parse(response)
}

export const Events$cancel = async (id: number) => {
  await client.delete(`/events/${id}`, { throwHttpErrors: true })
}

export const Events$restore = async (id: number) => {
  await client.put(`/events/${id}/restore`, { throwHttpErrors: true })
}
