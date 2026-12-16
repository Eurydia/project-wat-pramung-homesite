import type { FC } from 'react'
import {
  Box,
  ButtonBase,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material'
import type { ScheduledEvent } from '#/api/events'
import {
  getEventDateLabel,
  getMonthLabel,
  getMonthWeeks,
} from '#/core/eventDates'

const weekdays = [
  ['อา.', 'วันอาทิตย์'],
  ['จ.', 'วันจันทร์'],
  ['อ.', 'วันอังคาร'],
  ['พ.', 'วันพุธ'],
  ['พฤ.', 'วันพฤหัสบดี'],
  ['ศ.', 'วันศุกร์'],
  ['ส.', 'วันเสาร์'],
]

export const MonthCalendar: FC<{
  month: string
  today: string
  events: ScheduledEvent[]
}> = ({ month, today, events }) => {
  const titleId = `month-${month}`
  const eventDates = new Set(events.map((event) => event.scheduledDate))
  const activeDates = new Set(
    events
      .filter((event) => !event.isCancelled)
      .map((event) => event.scheduledDate),
  )

  return (
    <Box
      component="section"
      aria-labelledby={titleId}
      sx={(theme) => ({
        minWidth: 0,
        border: 1,
        borderColor: theme.palette.divider,
        bgcolor: theme.palette.background.paper,
      })}
    >
      <Typography
        id={titleId}
        component="h2"
        variant="h5"
        sx={(theme) => ({
          px: 2,
          py: 1.25,
          bgcolor: theme.palette.surface.schedule,
          fontWeight: 500,
        })}
      >
        {getMonthLabel(month)}
      </Typography>
      <Table
        size="small"
        padding="none"
        aria-labelledby={titleId}
        sx={{ tableLayout: 'fixed' }}
      >
        <TableHead>
          <TableRow>
            {weekdays.map(([short, full]) => (
              <TableCell
                key={full}
                scope="col"
                aria-label={full}
                align="center"
                sx={(theme) => ({
                  py: 0.5,
                  borderBottom: 0,
                  color: theme.palette.text.secondary,
                  fontWeight: 500,
                })}
              >
                {short}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {getMonthWeeks(month).map((week) => (
            <TableRow key={week.find((day) => day !== null)}>
              {week.map((day, weekday) => {
                const date = `${month}-${String(day).padStart(2, '0')}`
                const hasEntry = eventDates.has(date)
                const hasActiveEvent = activeDates.has(date)
                const isToday = date === today
                return (
                  <TableCell
                    key={weekdays[weekday][0]}
                    align="center"
                    sx={{ py: 0.5, borderBottom: 0 }}
                  >
                    {day !== null && (
                      <Box
                        component="time"
                        dateTime={date}
                        aria-current={isToday ? 'date' : undefined}
                        sx={(theme) => ({
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: '2rem',
                          height: '2rem',
                          outline: isToday
                            ? `1px solid ${theme.palette.primary.main}`
                            : undefined,
                          borderRadius: '50%',
                          bgcolor: hasActiveEvent
                            ? theme.palette.primary.main
                            : undefined,
                          color: hasActiveEvent
                            ? theme.palette.primary.contrastText
                            : theme.palette.text.primary,
                          fontWeight: isToday || hasActiveEvent ? 500 : 400,
                        })}
                      >
                        {hasEntry ? (
                          <ButtonBase
                            focusRipple
                            aria-label={`ดูกิจนิมนต์${getEventDateLabel(date)}`}
                            onClick={() => {
                              const row = document.getElementById(date)
                              row?.focus({ preventScroll: true })
                              row?.scrollIntoView({ block: 'start' })
                            }}
                            sx={{
                              width: '100%',
                              height: '100%',
                              borderRadius: 'inherit',
                              textDecoration: hasActiveEvent
                                ? 'none'
                                : 'underline',
                            }}
                          >
                            {day}
                          </ButtonBase>
                        ) : (
                          day
                        )}
                      </Box>
                    )}
                  </TableCell>
                )
              })}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  )
}
