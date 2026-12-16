import { Auth$getUser } from '#/api/auth'
import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth')({
  ssr: false,
  beforeLoad: async () => {
    const resp = await Auth$getUser()
    if (resp === null) {
      throw redirect({ to: '/' })
    }
    return { profile: resp }
  },
})
