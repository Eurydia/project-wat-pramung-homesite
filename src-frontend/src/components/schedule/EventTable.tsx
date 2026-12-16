import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material'
import type { FC } from 'react'
import type { ScheduledEvent } from '#/api/events'
import { getMonthLabel } from '#/core/eventDates'
import { EventRow } from './EventRow'

export const EventTable: FC<{
  months: { month: string; events: ScheduledEvent[] }[]
  busy: boolean
  statusChange?: { id: number; pending: boolean; error?: string }
  onEditSaved: (event: ScheduledEvent) => Promise<void>
  onChangeCancellation: (event: ScheduledEvent) => void
}> = ({ months, busy, statusChange, onEditSaved, onChangeCancellation }) => {
  const scheduledMonths = months.filter(({ events }) => events.length > 0)
  if (!scheduledMonths.length) {
    return <Typography variant="body2">ไม่มีกิจนิมนต์ในปีนี้</Typography>
  }

  return (
    <TableContainer
      sx={(theme) => ({
        border: 1,
        borderColor: theme.palette.divider,
        bgcolor: theme.palette.background.paper,
      })}
    >
      <Table
        aria-labelledby="schedule-events-heading"
        sx={{ tableLayout: 'fixed' }}
      >
        <TableHead
          sx={(theme) => ({ bgcolor: theme.palette.surface.schedule })}
        >
          <TableRow>
            <TableCell
              scope="col"
              sx={{
                width: { xs: '42%', sm: '33%', md: '26%' },
                px: { xs: 1.5, sm: 2 },
                py: 1,
                fontWeight: 500,
              }}
            >
              วันที่
            </TableCell>
            <TableCell
              scope="col"
              sx={{ px: { xs: 1.5, sm: 2 }, py: 1, fontWeight: 500 }}
            >
              กิจนิมนต์
            </TableCell>
          </TableRow>
        </TableHead>
        {scheduledMonths.map(({ month, events }) => (
          <TableBody key={month}>
            <TableRow>
              <TableCell
                component="th"
                colSpan={2}
                scope="rowgroup"
                sx={(theme) => ({
                  px: { xs: 1.5, sm: 2 },
                  py: 0.75,
                  bgcolor: theme.palette.surface.section,
                  fontWeight: 500,
                })}
              >
                {getMonthLabel(month)}
              </TableCell>
            </TableRow>
            {events.map((event, index) => (
              <EventRow
                key={event.id}
                event={event}
                isFirstForDate={
                  events[index - 1]?.scheduledDate !== event.scheduledDate
                }
                busy={busy}
                changingStatus={
                  statusChange?.id === event.id && statusChange.pending
                }
                statusError={
                  statusChange?.id === event.id ? statusChange.error : undefined
                }
                onSaved={onEditSaved}
                onChangeCancellation={onChangeCancellation}
              />
            ))}
          </TableBody>
        ))}
      </Table>
    </TableContainer>
  )
}
