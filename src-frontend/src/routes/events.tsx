import { Button, Container, Stack, Typography } from '@mui/material'
import { createFileRoute, useRouter } from '@tanstack/react-router'
import { Events$listVisitor } from '#/api/events'
import { VisitorEventTable } from '#/components/home/VisitorEventTable'

export const Route = createFileRoute('/events')({
  loader: async () => {
    const events = await Events$listVisitor().catch(() => null)
    return { events }
  },
  component: RouteComponent,
})

function RouteComponent() {
  const { events } = Route.useLoaderData()
  const router = useRouter()

  return (
    <Container
      component="main"
      id="main"
      tabIndex={-1}
      aria-labelledby="events-heading"
      maxWidth="md"
      sx={{
        pt: { xs: 3, sm: 4 },
        pb: { xs: 5, sm: 8 },
        scrollMarginTop: { xs: '1rem', md: '110px' },
      }}
    >
      <Stack spacing={2}>
        <Typography id="events-heading" component="h1" variant="h2">
          กำหนดการกิจนิมนต์
        </Typography>
        <VisitorEventTable events={events} />
        {events === null && (
          <Button
            variant="outlined"
            onClick={() => void router.invalidate()}
            sx={{ alignSelf: 'flex-start' }}
          >
            ลองอีกครั้ง
          </Button>
        )}
      </Stack>
    </Container>
  )
}
