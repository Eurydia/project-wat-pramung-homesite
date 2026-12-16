import {
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material'
import type { FC } from 'react'
import type { PublicEvent } from '#/api/events'
import {
  getEventDateLabel,
  getEventDay,
  getMonthLabel,
} from '#/core/eventDates'

export const VisitorEventTable: FC<{ events: PublicEvent[] | null }> = ({
  events,
}) => {
  if (!events?.length) {
    return (
      <Typography
        variant="body2"
        sx={(theme) => ({
          p: { xs: 2, sm: 2.5 },
          border: 1,
          borderColor: theme.palette.divider,
          bgcolor: theme.palette.background.paper,
          color: theme.palette.text.secondary,
        })}
      >
        {events === null ? 'โหลดกำหนดการกิจนิมนต์ไม่สำเร็จ' : 'ยังไม่มีกิจนิมนต์'}
      </Typography>
    )
  }

  const eventsByMonth = new Map<string, PublicEvent[]>()
  for (const event of events) {
    const month = event.scheduledDate.slice(0, 7)
    const monthEvents = eventsByMonth.get(month)
    if (monthEvents) monthEvents.push(event)
    else eventsByMonth.set(month, [event])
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
        size="small"
        aria-labelledby="events-heading"
        sx={{ tableLayout: 'fixed' }}
      >
        <TableHead
          sx={(theme) => ({ bgcolor: theme.palette.background.default })}
        >
          <TableRow>
            <TableCell
              scope="col"
              sx={{
                width: { xs: '37%', sm: '26%' },
                px: { xs: 1.5, sm: 2.5 },
                py: 1.25,
              }}
            >
              วันที่
            </TableCell>
            <TableCell scope="col" sx={{ px: { xs: 2, sm: 3 }, py: 1.25 }}>
              กิจนิมนต์
            </TableCell>
          </TableRow>
        </TableHead>
        {[...eventsByMonth].map(([month, monthEvents]) => {
          const monthLabel = getMonthLabel(month)

          return (
            <TableBody key={month}>
              <TableRow>
                <TableCell
                  component="th"
                  colSpan={2}
                  scope="rowgroup"
                  sx={(theme) => ({
                    px: { xs: 1.5, sm: 2.5 },
                    py: 1,
                    bgcolor: theme.palette.surface.schedule,
                    borderColor: theme.palette.divider,
                    typography: 'subtitle2',
                    fontWeight: 600,
                  })}
                >
                  {monthLabel}
                </TableCell>
              </TableRow>
              {monthEvents.map(
                ({ id, scheduledDate, name, details }, index) => {
                  const startsDate =
                    monthEvents[index - 1]?.scheduledDate !== scheduledDate
                  const day = startsDate ? getEventDay(scheduledDate) : null

                  return (
                    <TableRow key={id}>
                      <TableCell
                        sx={(theme) => ({
                          bgcolor: theme.palette.surface.section,
                          px: { xs: 1.5, sm: 2.5 },
                          py: { xs: 1.5, sm: 2 },
                          verticalAlign: 'top',
                          borderColor: theme.palette.divider,
                        })}
                      >
                        {day && (
                          <Stack
                            component="time"
                            dateTime={scheduledDate}
                            aria-label={getEventDateLabel(scheduledDate)}
                            spacing={0.25}
                          >
                            <Typography
                              component="span"
                              variant="caption"
                              sx={(theme) => ({
                                color: theme.palette.text.secondary,
                                lineHeight: 1.45,
                              })}
                            >
                              {day.weekday}
                            </Typography>
                            <Typography
                              component="span"
                              variant="h4"
                              sx={{
                                fontSize: { xs: '1.5rem', sm: '2rem' },
                                lineHeight: 1.15,
                              }}
                            >
                              {day.number}
                            </Typography>
                            <Typography
                              component="span"
                              variant="caption"
                              sx={{ fontWeight: 500, lineHeight: 1.45 }}
                            >
                              {monthLabel}
                            </Typography>
                          </Stack>
                        )}
                      </TableCell>
                      <TableCell
                        sx={(theme) => ({
                          px: { xs: 2, sm: 3 },
                          py: { xs: 1.5, sm: 2 },
                          verticalAlign: 'top',
                          overflowWrap: 'anywhere',
                          borderColor: theme.palette.divider,
                        })}
                      >
                        <Typography
                          variant="subtitle1"
                          sx={{
                            fontSize: '1.125rem',
                            fontWeight: 600,
                            lineHeight: 1.5,
                          }}
                        >
                          {name}
                        </Typography>
                        {details && (
                          <Typography
                            variant="body2"
                            sx={(theme) => ({
                              mt: 0.5,
                              color: theme.palette.text.secondary,
                              whiteSpace: 'pre-wrap',
                              lineHeight: 1.6,
                            })}
                          >
                            {details}
                          </Typography>
                        )}
                      </TableCell>
                    </TableRow>
                  )
                },
              )}
            </TableBody>
          )
        })}
      </Table>
    </TableContainer>
  )
}
