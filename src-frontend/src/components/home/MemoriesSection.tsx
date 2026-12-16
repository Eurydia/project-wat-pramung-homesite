import { Grid, Stack, Typography } from '@mui/material'
import type { FC } from 'react'
import { HomeContainer } from './HomeContainer'
import { PhotoPlaceholder } from './PhotoPlaceholder'

export const MemoriesSection: FC = () => {
  return (
    <HomeContainer
      component="section"
      id="memories"
      aria-labelledby="memories-title"
      sx={{
        py: { xs: 7.5, md: 12 },
        scrollMarginTop: { xs: '1rem', md: '110px' },
      }}
    >
      <Grid container spacing={{ xs: 4, md: 8 }} sx={{ alignItems: 'center' }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Stack spacing={1.5}>
            <Typography
              component="p"
              variant="overline"
              sx={(theme) => ({ color: theme.palette.secondary.main })}
            >
              ภาพเก่าและชุมชน
            </Typography>
            <Typography component="h2" variant="h2" id="memories-title">
              ภาพถ่ายในอดีต
            </Typography>
            <Typography
              sx={(theme) => ({ color: theme.palette.text.secondary })}
            >
              ภาพอาคาร งานบุญ และกิจกรรมของวัดในแต่ละช่วงเวลา
            </Typography>
            <Typography
              sx={(theme) => ({ color: theme.palette.text.secondary })}
            >
              คำบรรยายภาพระบุสถานที่ บุคคล ปีที่ถ่าย และเจ้าของภาพเท่าที่มีข้อมูล
            </Typography>
          </Stack>
        </Grid>
        <Grid
          size={{ xs: 12, md: 6 }}
          component="figure"
          sx={{ m: 0, order: { md: -1 } }}
        >
          <PhotoPlaceholder
            label="ภาพเก่าของวัด"
            detail="ภาพอาคารหรือกิจกรรมในอดีต"
            sx={(theme) => ({
              aspectRatio: '1.1',
              minHeight: 210,
              bgcolor: theme.palette.surface.photoWarm,
            })}
          />
          <Typography
            component="figcaption"
            variant="caption"
            sx={(theme) => ({ mt: 1.5, color: theme.palette.text.secondary })}
          >
            ภาพถ่ายจากชุมชน
          </Typography>
        </Grid>
      </Grid>
    </HomeContainer>
  )
}
