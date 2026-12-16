import { Box, Grid, Stack, Typography } from '@mui/material'
import { RouterButtonLink } from '#/components/navigation/RouterButtonLink'
import type { FC } from 'react'
import { HomeContainer } from './HomeContainer'
import { PhotoPlaceholder } from './PhotoPlaceholder'

export const HeroSection: FC = () => {
  return (
    <HomeContainer
      component="section"
      id="home"
      aria-labelledby="hero-title"
      sx={{
        py: { xs: 5, md: 7, xl: 10 },
        scrollMarginTop: { xs: '1rem', md: '110px' },
      }}
    >
      <Grid container spacing={{ xs: 4, md: 6 }} sx={{ alignItems: 'center' }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography
            component="p"
            variant="overline"
            sx={(theme) => ({
              display: 'flex',
              alignItems: 'center',
              mb: 2.5,
              color: theme.palette.secondary.main,
            })}
          >
            <Box
              component="span"
              aria-hidden="true"
              sx={(theme) => ({
                width: 28,
                height: '1px',
                mr: 1.5,
                bgcolor: theme.palette.secondary.main,
              })}
            />
            ประวัติและข้อมูลวัด
          </Typography>
          <Typography component="h1" variant="h1" id="hero-title">
            วัดประมุง
          </Typography>
          <Typography
            sx={(theme) => ({ mt: 2.5, color: theme.palette.text.secondary })}
          >
            ประวัติความเป็นมา อาคารและศิลปกรรม และภาพเก่าของวัด
            <br /> รวมถึงข่าวสารและกำหนดการกิจกรรม
          </Typography>
          <RouterButtonLink
            variant="contained"
            to="/"
            hash="story"
            preload={false}
            sx={{ mt: 3.5, px: 3, py: 1.75 }}
          >
            ประวัติความเป็นมา
          </RouterButtonLink>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }} component="figure" sx={{ m: 0 }}>
          <PhotoPlaceholder
            label="ภาพวัดประมุง"
            detail="ภาพมุมกว้างของบริเวณวัด"
            sx={{
              minHeight: { xs: 220, md: 390, lg: 474 },
              aspectRatio: { xs: '1.25', md: 'auto' },
            }}
          />
          <Stack
            component="figcaption"
            direction="row"
            spacing={1.5}
            sx={{ justifyContent: 'space-between', pt: 1.5 }}
          >
            <Typography
              variant="caption"
              sx={(theme) => ({ color: theme.palette.text.secondary })}
            >
              ภาพรวมบริเวณวัด
            </Typography>
            <Typography
              variant="caption"
              sx={(theme) => ({ color: theme.palette.secondary.main })}
            >
              วัดประมุง
            </Typography>
          </Stack>
        </Grid>
      </Grid>
    </HomeContainer>
  )
}
