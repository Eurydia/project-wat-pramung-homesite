import { Box, Container, Stack, Typography } from '@mui/material'
import type { FC, PropsWithChildren } from 'react'
import { RouterButtonLink } from '#/components/navigation/RouterButtonLink'

export const ScheduleView: FC<PropsWithChildren> = ({ children }) => {
  return (
    <Container maxWidth="lg" component="main" sx={{ py: { xs: 3, sm: 6 } }}>
      <Stack spacing={3}>
        <Box>
          <RouterButtonLink to="/" sx={{ px: 0, mb: 1 }}>
            กลับหน้าวัด
          </RouterButtonLink>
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
