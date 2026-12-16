import ky from 'ky'

const client = ky.create({
  baseUrl: 'http://localhost:6798',
  credentials: 'include',
  throwHttpErrors: false,
})

export const Auth$login = async (data: {
  username: string
  password: string
}) => {
  const res = await client.post('/auth/login', {
    json: data,
  })
  return res
}

export const Auth$getUser = async () => {
  const res = await client.get('/auth/profile')
  if (!res.ok) {
    return null
  }
  return res.json<{ id: string; username: string }>()
}
