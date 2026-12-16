import { createFileRoute, redirect } from '@tanstack/react-router'
import z from 'zod'
import { Auth$login } from '#/api/auth'

export const Route = createFileRoute('/login')({
  validateSearch: z
    .object({
      u: z.string().normalize().trim(),
      p: z.string().normalize().trim(),
    })
    .partial()
    .optional(),
  beforeLoad: async ({ search }) => {
    if (search?.u === undefined || search.p === undefined) {
      throw redirect({ to: '/' })
    }

    const res = await Auth$login({ password: search.p, username: search.u })
    if (!res.ok) {
      throw redirect({ to: '/' })
    }
    throw redirect({ to: '/schedule' })
  },
})
