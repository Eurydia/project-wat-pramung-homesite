import { AppBar, Box, Grid, Toolbar, Typography, useTheme } from '@mui/material'
import { linkOptions } from '@tanstack/react-router'
import type { FC } from 'react'
import { RouterButtonLink } from '#/components/navigation/RouterButtonLink'
import { RouterLink } from '#/components/navigation/RouterLink'
import { HomeContainer } from './HomeContainer'
import { TempleMark } from './TempleMark'

const navItems = linkOptions([
  { to: '/', hash: 'home', label: 'หน้าแรก' },
  { to: '/', hash: 'story', label: 'ประวัติความเป็นมา' },
  { to: '/', hash: 'traces', label: 'อาคารและภาพเก่า' },
  { to: '/events', hash: undefined, label: 'ดูกิจนิมนต์ทั้งหมด' },
])

export const TempleHeader: FC<{
  canManageEvents: boolean
}> = ({ canManageEvents }) => {
  const { palette } = useTheme()

  return (
    <>
      <HomeContainer sx={{ py: 0.5 }}>
        <RouterLink
          to="."
          hash="main"
          preload={false}
          variant="caption"
          color={palette.text.primary}
        >
          ข้ามไปยังเนื้อหา
        </RouterLink>
      </HomeContainer>
      <AppBar
        position="sticky"
        elevation={0}
        color="transparent"
        sx={(theme) => ({
          position: { xs: 'relative', md: 'sticky' },
          bgcolor: theme.palette.background.default,
          color: theme.palette.text.primary,
          borderBottom: 1,
          borderColor: theme.palette.divider,
          zIndex: 20,
        })}
      >
        <HomeContainer>
          <Toolbar
            disableGutters
            sx={{
              minHeight: { xs: 'auto', md: 85, lg: 98 },
              py: { xs: 2, md: 0 },
              flexDirection: { xs: 'column', md: 'row' },
              alignItems: { xs: 'stretch', md: 'center' },
            }}
          >
            <RouterLink
              to="/"
              hash="home"
              aria-label="วัดประมุง หน้าแรก"
              color={palette.text.primary}
              underline="none"
              sx={{
                display: 'flex',
                alignItems: 'center',
                mb: { xs: 1.5, md: 0 },
                mr: { md: 3 },
                flexShrink: 0,
              }}
            >
              <TempleMark
                sx={(theme) => ({
                  fontSize: { xs: 37, md: 45 },
                  mr: 1.5,
                  color: theme.palette.secondary.main,
                })}
              />
              <Box>
                <Typography
                  component="strong"
                  variant="h6"
                  sx={{ fontWeight: 500 }}
                >
                  วัดประมุง
                </Typography>
                <Typography
                  component="span"
                  variant="caption"
                  sx={(theme) => ({
                    display: 'block',
                    color: theme.palette.text.secondary,
                  })}
                >
                  ประวัติและข้อมูลวัด
                </Typography>
              </Box>
            </RouterLink>
            <Grid
              component="nav"
              aria-label="เมนูหลัก"
              container
              columns={{ xs: 2, sm: 4, md: 12 }}
              spacing={{ xs: 1.5, md: 2.5 }}
              sx={(theme) => ({
                alignItems: 'center',
                justifyContent: { md: 'flex-end' },
                ml: { md: 'auto' },
                pt: { xs: 1, md: 0 },
                borderTop: { xs: 1, md: 0 },
                borderColor: theme.palette.divider,
              })}
            >
              {navItems.map(({ to, hash, label }) => (
                <Grid key={hash ?? to} size={{ xs: 1, md: 'auto' }}>
                  <RouterLink
                    to={to}
                    hash={hash}
                    activeOptions={{ exact: true, includeHash: true }}
                    color={palette.text.primary}
                    underline="hover"
                    sx={{
                      display: 'inline-block',
                      py: 1,
                      typography: 'button',
                      textUnderlineOffset: '0.4em',
                    }}
                  >
                    {label}
                  </RouterLink>
                </Grid>
              ))}
              {canManageEvents && (
                <Grid size={{ xs: 2, sm: 4, md: 'auto' }}>
                  <RouterButtonLink to="/schedule" variant="contained">
                    จัดการกิจกรรม
                  </RouterButtonLink>
                </Grid>
              )}
            </Grid>
          </Toolbar>
        </HomeContainer>
      </AppBar>
    </>
  )
}
