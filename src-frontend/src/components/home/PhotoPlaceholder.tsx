import { Box, Stack, Typography } from '@mui/material'
import type { SxProps, Theme } from '@mui/material'
import type { FC } from 'react'

const corners = [
  { top: 12, left: 12, borderWidth: '1px 0 0 1px' },
  { top: 12, right: 12, borderWidth: '1px 1px 0 0' },
  { bottom: 12, left: 12, borderWidth: '0 0 1px 1px' },
  { bottom: 12, right: 12, borderWidth: '0 1px 1px 0' },
]

export const PhotoPlaceholder: FC<{
  label: string
  detail?: string
  sx?: SxProps<Theme>
}> = ({ label, detail, sx = [] }) => {
  return (
    <Box
      role="img"
      aria-label={`พื้นที่สำหรับ${label}`}
      sx={[
        (theme) => ({
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minWidth: 0,
          bgcolor: theme.palette.surface.photo,
          color: theme.palette.text.secondary,
        }),
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      <Box
        aria-hidden="true"
        sx={(theme) => ({
          position: 'absolute',
          inset: 12,
          border: 1,
          borderColor: theme.palette.divider,
        })}
      />
      {corners.map((corner) => (
        <Box
          component="span"
          aria-hidden="true"
          key={corner.borderWidth}
          sx={(theme) => ({
            position: 'absolute',
            width: 12,
            height: 12,
            borderStyle: 'solid',
            borderColor: theme.palette.text.secondary,
            ...corner,
          })}
        />
      ))}
      <Stack
        spacing={1}
        sx={{ alignItems: 'center', textAlign: 'center', p: 3.5, pb: 4.5 }}
      >
        <Box
          component="svg"
          viewBox="0 0 40 32"
          fill="none"
          stroke="currentColor"
          aria-hidden="true"
          sx={{ width: 34, height: 28 }}
        >
          <rect x="1" y="1" width="38" height="30" rx="1" />
          <circle cx="12" cy="10" r="3" />
          <path d="m2 27 10-10 7 7 7-11 12 15" />
        </Box>
        <Typography variant="h6" component="span" sx={{ fontSize: '1.125rem' }}>
          {label}
        </Typography>
        {detail && <Typography variant="caption">{detail}</Typography>}
      </Stack>
      <Typography
        variant="caption"
        sx={{ position: 'absolute', bottom: 18, left: 22, fontSize: '0.75rem' }}
      >
        พื้นที่สำหรับภาพถ่าย
      </Typography>
    </Box>
  )
}
