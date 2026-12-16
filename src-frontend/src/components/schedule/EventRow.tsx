import {
  Alert,
  Button,
  Stack,
  TableCell,
  TableRow,
  Typography,
} from '@mui/material'
import { useState } from 'react'
import type { FC } from 'react'
import type { ScheduledEvent } from '#/api/events'
import { EditEventForm } from '#/components/forms/EditEventForm'
import { getEventDateLabel } from '#/core/eventDates'

export const EventRow: FC<{
  event: ScheduledEvent
  isFirstForDate: boolean
  busy: boolean
  changingStatus: boolean
  statusError?: string
  onSaved: (event: ScheduledEvent) => Promise<void>
  onChangeCancellation: (event: ScheduledEvent) => void
}> = ({
  event,
  isFirstForDate,
  busy,
  changingStatus,
  statusError,
  onSaved,
  onChangeCancellation,
}) => {
  const [editing, setEditing] = useState(false)
  const eventOpacity = event.isCancelled ? 0.7 : undefined
  const statusAction = event.isCancelled ? 'กู้คืน' : 'ยกเลิก'

  return (
    <TableRow
      id={isFirstForDate ? event.scheduledDate : undefined}
      tabIndex={isFirstForDate ? -1 : undefined}
      sx={(theme) => ({
        borderTop: isFirstForDate
          ? `1px solid ${theme.palette.divider}`
          : undefined,
        scrollMarginTop: theme.spacing(2),
      })}
    >
      <TableCell
        sx={{
          px: { xs: 1.5, sm: 2 },
          py: 1.75,
          verticalAlign: 'top',
          borderBottom: 0,
        }}
      >
        {isFirstForDate && (
          <Typography
            component="time"
            variant="body2"
            dateTime={event.scheduledDate}
            sx={(theme) => ({
              color: theme.palette.text.secondary,
              fontWeight: 500,
              lineHeight: 1.5,
            })}
          >
            {getEventDateLabel(event.scheduledDate)}
          </Typography>
        )}
      </TableCell>
      <TableCell
        sx={(theme) => ({
          px: { xs: 1, sm: 1.5 },
          py: 0.75,
          verticalAlign: 'top',
          borderBottom: 0,
          bgcolor: theme.palette.background.default,
          overflowWrap: 'anywhere',
        })}
      >
        <Stack
          spacing={1}
          sx={(theme) => ({
            px: { xs: 1.25, sm: 1.5 },
            py: 1,
            border: 1,
            borderColor: theme.palette.divider,
            bgcolor: event.isCancelled
              ? theme.palette.surface.section
              : theme.palette.background.paper,
          })}
        >
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            spacing={{ xs: 0.75, md: 1.5 }}
            sx={{ alignItems: 'flex-start' }}
          >
            <Stack
              spacing={0.25}
              sx={{ flex: 1, minWidth: 0, opacity: eventOpacity }}
            >
              <Typography
                component="h3"
                variant="body1"
                sx={{ fontWeight: 500, lineHeight: 1.45 }}
              >
                {event.name}
              </Typography>
              {event.details && (
                <Typography
                  variant="body2"
                  sx={(theme) => ({
                    whiteSpace: 'pre-wrap',
                    color: event.isCancelled
                      ? theme.palette.text.primary
                      : theme.palette.text.secondary,
                    lineHeight: 1.5,
                  })}
                >
                  {event.details}
                </Typography>
              )}
            </Stack>
            <Stack
              direction="row"
              spacing={0.5}
              sx={{
                alignItems: 'center',
                flexWrap: 'wrap',
                flexShrink: 0,
                maxWidth: '100%',
              }}
            >
              {event.isCancelled ? (
                <Typography
                  variant="caption"
                  sx={(theme) => ({ color: theme.palette.error.main })}
                >
                  <span aria-hidden="true">⊘</span> ยกเลิกแล้ว
                </Typography>
              ) : (
                <Button
                  size="small"
                  disabled={busy}
                  aria-label={`แก้ไข ${event.name}`}
                  aria-haspopup="dialog"
                  onClick={() => setEditing(true)}
                >
                  แก้ไข
                </Button>
              )}
              <Button
                type="button"
                size="small"
                color={event.isCancelled ? 'primary' : 'error'}
                disabled={busy}
                loading={changingStatus}
                aria-label={`${statusAction} ${event.name}`}
                onClick={() => onChangeCancellation(event)}
              >
                {statusAction}
              </Button>
            </Stack>
          </Stack>
          {statusError && <Alert severity="error">{statusError}</Alert>}
        </Stack>
        {editing && (
          <EditEventForm
            event={event}
            onSaved={onSaved}
            onClose={() => setEditing(false)}
          />
        )}
      </TableCell>
    </TableRow>
  )
}
