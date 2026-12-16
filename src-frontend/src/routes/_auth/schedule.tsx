import {
  Alert,
  Button,
  Container,
  Grid,
  Stack,
  Typography,
} from '@mui/material'
import { useSelector } from '@tanstack/react-form'
import { createFileRoute, useRouter } from '@tanstack/react-router'
import { useState } from 'react'
import { Events$cancel, Events$list, Events$restore } from '#/api/events'
import type { ScheduledEvent } from '#/api/events'
import { getToday } from '#/core/eventDates'
import { CreateEventForm } from '#/components/forms/CreateEventForm'
import { RouterButtonLink } from '#/components/navigation/RouterButtonLink'
import { EventTable } from '#/components/schedule/EventTable'
import { MonthCalendar } from '#/components/schedule/MonthCalendar'
import { ScheduleToolbar } from '#/components/schedule/ScheduleToolbar'
import { ScheduleView } from '#/components/schedule/ScheduleView'
import { useAppForm } from '#/forms/appForm'

export const Route = createFileRoute('/_auth/schedule')({
  ssr: false,
  component: RouteComponent,
  loader: async () => {
    const events = await Events$list()
    const today = getToday()
    const currentYear = today.slice(0, 4)
    const years = new Set([currentYear])
    const eventsByMonth = new Map<string, ScheduledEvent[]>()

    for (const event of events) {
      const month = event.scheduledDate.slice(0, 7)
      years.add(month.slice(0, 4))
      const monthEvents = eventsByMonth.get(month)
      if (monthEvents) monthEvents.push(event)
      else eventsByMonth.set(month, [event])
    }

    for (const monthEvents of eventsByMonth.values()) {
      monthEvents.sort(
        (a, b) => a.scheduledDate.localeCompare(b.scheduledDate) || a.id - b.id,
      )
    }

    return {
      today,
      currentYear,
      years: [...years].sort().reverse(),
      eventsByMonth,
    }
  },
  errorComponent: () => {
    const router = useRouter()
    return (
      <Container maxWidth="md" component="main" sx={{ py: 5 }}>
        <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
          <RouterButtonLink to="/">กลับหน้าวัด</RouterButtonLink>
          <Alert severity="error">โหลดรายการกิจกรรมไม่สำเร็จ</Alert>
          <Button variant="outlined" onClick={() => void router.invalidate()}>
            ลองอีกครั้ง
          </Button>
        </Stack>
      </Container>
    )
  },
})

function RouteComponent() {
  const router = useRouter()
  const { today, currentYear, years, eventsByMonth } = Route.useLoaderData()
  const [year, setYear] = useState(currentYear)
  const [createFormOpen, setCreateFormOpen] = useState(false)

  const defaultStatusChange: {
    event: Pick<ScheduledEvent, 'id' | 'isCancelled'> | null
  } = { event: null }
  const statusForm = useAppForm({
    defaultValues: defaultStatusChange,
    onSubmit: async ({ value: { event } }) => {
      if (!event) return
      const update = event.isCancelled ? Events$restore : Events$cancel
      await update(event.id)
      await router.invalidate({ sync: true })
    },
  })
  const statusEvent = useSelector(
    statusForm.store,
    (state) => state.values.event,
  )
  const isChangingStatus = useSelector(
    statusForm.store,
    (state) => state.isSubmitting,
  )
  const statusError = useSelector(
    statusForm.store,
    (state) => state.errorMap.onSubmit,
  )
  const disabled = isChangingStatus || createFormOpen
  const yearOptions = years.includes(year)
    ? years
    : [...years, year].sort().reverse()
  const months = Array.from({ length: 12 }, (_, index) => {
    const month = `${year}-${String(index + 1).padStart(2, '0')}`
    return { month, events: eventsByMonth.get(month) ?? [] }
  })
  const refreshAfterSave = async (saved: ScheduledEvent) => {
    await router.invalidate({ sync: true })
    setYear(saved.scheduledDate.slice(0, 4))
  }

  return (
    <ScheduleView>
      <ScheduleToolbar
        year={year}
        years={yearOptions}
        disabled={disabled}
        onSelectYear={(nextYear) => {
          setYear(nextYear)
          statusForm.reset()
        }}
        onAdd={() => {
          statusForm.reset()
          setCreateFormOpen(true)
        }}
      />
      {createFormOpen && (
        <CreateEventForm
          scheduledDate={year === currentYear ? today : `${year}-01-01`}
          onSaved={async (saved) => {
            await refreshAfterSave(saved)
            setCreateFormOpen(false)
          }}
          onClose={() => setCreateFormOpen(false)}
        />
      )}
      <Grid container spacing={2.5} sx={{ alignItems: 'flex-start' }}>
        {months.map(({ month, events: monthEvents }) => (
          <Grid key={month} size={{ xs: 12, md: 6 }} sx={{ minWidth: 0 }}>
            <MonthCalendar month={month} today={today} events={monthEvents} />
          </Grid>
        ))}
      </Grid>
      <Stack
        component="section"
        aria-labelledby="schedule-events-heading"
        spacing={1.5}
      >
        <Typography id="schedule-events-heading" component="h2" variant="h5">
          รายการกิจนิมนต์
        </Typography>
        <EventTable
          months={months}
          busy={disabled}
          statusChange={
            statusEvent
              ? {
                  id: statusEvent.id,
                  pending: isChangingStatus,
                  error:
                    typeof statusError === 'string' ? statusError : undefined,
                }
              : undefined
          }
          onEditSaved={refreshAfterSave}
          onChangeCancellation={(event) => {
            if (statusForm.state.isSubmitting) return
            const { id, isCancelled } = event
            statusForm.reset(
              { event: { id, isCancelled } },
              { keepDefaultValues: true },
            )
            void statusForm.handleSubmit().then(
              () => statusForm.reset(),
              () =>
                statusForm.setErrorMap({
                  onSubmit: {
                    form: isCancelled
                      ? 'กู้คืนกิจนิมนต์ไม่สำเร็จ กรุณาลองอีกครั้ง'
                      : 'ยกเลิกกิจกรรมไม่สำเร็จ กรุณาลองอีกครั้ง',
                    fields: {},
                  },
                }),
            )
          }}
        />
      </Stack>
    </ScheduleView>
  )
}
