import { Box, Grid, Link, Stack, Typography } from '@mui/material'
import { Link as RouterLink } from '@tanstack/react-router'
import type { FC } from 'react'
import { HomeContainer } from './HomeContainer'

export const TodaySection: FC = () => {
  return (
    <Box
      component="section"
      id="today"
      aria-labelledby="today-title"
      sx={(theme) => ({
        bgcolor: theme.palette.surface.schedule,
        scrollMarginTop: { xs: '1rem', md: '110px' },
      })}
    >
      <HomeContainer sx={{ py: { xs: 5.75, md: 8 } }}>
        <Grid container spacing={{ xs: 3.5, md: 8 }}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography
              component="p"
              variant="overline"
              sx={(theme) => ({ mb: 1, color: theme.palette.secondary.main })}
            >
              ข่าวสาร
            </Typography>
            <Typography component="h2" variant="h2" id="today-title">
              ข่าวสารและกิจกรรม
            </Typography>
            <Typography
              sx={(theme) => ({ mt: 1.5, color: theme.palette.text.secondary })}
            >
              ประกาศจากวัดและกำหนดการกิจกรรม
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 8 }}>
            <Stack spacing={4}>
              <Box
                component="section"
                id="events-panel"
                aria-labelledby="events-heading"
              >
                <Typography
                  id="events-heading"
                  component="h3"
                  variant="h6"
                  sx={{ fontWeight: 500, mb: 1 }}
                >
                  กำหนดการกิจกรรม
                </Typography>
                <Link
                  component={RouterLink}
                  to="/events"
                  underline="always"
                  sx={(theme) => ({
                    color: theme.palette.text.primary,
                    textUnderlineOffset: '0.25em',
                  })}
                >
                  ดูกิจนิมนต์ทั้งหมด
                </Link>
              </Box>
              <Box
                component="section"
                id="news-panel"
                aria-labelledby="news-heading"
              >
                <Typography
                  id="news-heading"
                  component="h3"
                  variant="h6"
                  sx={(theme) => ({
                    fontWeight: 500,
                    pb: 1.5,
                    mb: 2.5,
                    borderBottom: 1,
                    borderColor: theme.palette.divider,
                  })}
                >
                  ข่าวจากวัด
                </Typography>
                <Stack
                  direction="row"
                  spacing={2.5}
                  sx={{ alignItems: 'center' }}
                >
                  <Box
                    component="svg"
                    viewBox="0 0 32 32"
                    fill="none"
                    stroke="currentColor"
                    aria-hidden="true"
                    sx={(theme) => ({
                      width: 32,
                      height: 32,
                      flexShrink: 0,
                      color: theme.palette.text.secondary,
                    })}
                  >
                    <rect x="6" y="5" width="20" height="23" rx="1" />
                    <path d="M11 11h10m-10 5h10m-10 5h6" />
                  </Box>
                  <Typography component="p" variant="subtitle1">
                    ยังไม่มีประกาศ
                  </Typography>
                </Stack>
              </Box>
            </Stack>
          </Grid>
        </Grid>
      </HomeContainer>
    </Box>
  )
}
