import {
  Box,
  Button,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { getYearLabel } from '#/core/eventDates'
import type { FC } from 'react'

export const ScheduleToolbar: FC<{
  year: string
  years: string[]
  disabled: boolean
  onSelectYear: (year: string) => void
  onAdd: () => void
}> = ({ year, years, disabled, onSelectYear, onAdd }) => {
  return (
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      spacing={1.5}
      sx={{
        alignItems: { sm: 'center' },
        justifyContent: 'space-between',
      }}
    >
      <Stack direction="row" spacing={1.5} sx={{ flexWrap: 'wrap' }}>
        <TextField
          select
          label="ปี"
          size="small"
          value={year}
          disabled={disabled}
          onChange={(event) => onSelectYear(event.target.value)}
          sx={{ minWidth: '8rem' }}
        >
          {years.map((option) => (
            <MenuItem key={option} value={option}>
              {getYearLabel(option)}
            </MenuItem>
          ))}
        </TextField>
        <Button variant="contained" disabled={disabled} onClick={onAdd}>
          เพิ่มกิจกรรม
        </Button>
      </Stack>
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
        <Box
          component="span"
          aria-hidden="true"
          sx={(theme) => ({
            width: '0.75rem',
            height: '0.75rem',
            bgcolor: theme.palette.primary.main,
            borderRadius: '50%',
          })}
        />
        <Typography
          variant="body2"
          sx={(theme) => ({ color: theme.palette.text.secondary })}
        >
          วันที่มีกิจกรรม
        </Typography>
      </Stack>
    </Stack>
  )
}
