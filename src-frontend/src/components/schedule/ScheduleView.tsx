import { Box, Button, Container, Stack, Typography } from '@mui/material'
import { Link } from '@tanstack/react-router'
import type { FC, PropsWithChildren } from 'react'

export const ScheduleView: FC<PropsWithChildren> = ({ children }) => {
  return (
    <Container maxWidth="lg" component="main" sx={{ py: { xs: 3, sm: 6 } }}>
      <Stack spacing={3}>
        <Box>
          <Button component={Link} to="/" sx={{ px: 0, mb: 1 }}>
            กลับหน้าวัด
          </Button>
          <Typography
            component="h1"
            variant="h3"
            sx={{ fontSize: { xs: '1.875rem', sm: '2.5rem' }, fontWeight: 500 }}
          >
            จัดการกิจกรรมวัด
          </Typography>
        </Box>
        {children}
      </Stack>
    </Container>
  )
}
