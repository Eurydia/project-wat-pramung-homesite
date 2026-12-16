import { Box, Grid, Typography } from '@mui/material'
import type { FC } from 'react'
import { HomeContainer } from './HomeContainer'

const history = [
  {
    id: 'chapter-1-heading',
    title: 'การก่อตั้งและชื่อวัด',
    description: 'ปีที่ก่อตั้ง ผู้ก่อตั้ง ชื่อเดิม และที่มาของชื่อวัดในปัจจุบัน',
  },
  {
    id: 'chapter-2-heading',
    title: 'การก่อสร้างและบูรณะ',
    description: 'ลำดับการก่อสร้างและบูรณะอาคาร พร้อมปีที่ดำเนินการและหลักฐานที่เกี่ยวข้อง',
  },
  {
    id: 'chapter-3-heading',
    title: 'วัดกับชุมชน',
    description: 'ประเพณี งานบุญ และกิจกรรมที่วัดจัดร่วมกับคนในพื้นที่',
  },
]

export const HistorySection: FC = () => {
  return (
    <HomeContainer
      component="section"
      id="story"
      aria-labelledby="story-title"
      sx={{
        py: { xs: 7.5, md: 12 },
        scrollMarginTop: { xs: '1rem', md: '110px' },
      }}
    >
      <Grid container spacing={{ xs: 4, md: 8 }}>
        <Grid size={{ xs: 12, md: 5 }}>
          <Typography
            component="p"
            variant="overline"
            sx={(theme) => ({ mb: 1.5, color: theme.palette.secondary.main })}
          >
            ประวัติวัด
          </Typography>
          <Typography component="h2" variant="h2" id="story-title">
            ประวัติความเป็นมา
          </Typography>
          <Typography
            sx={(theme) => ({ mt: 2, color: theme.palette.text.secondary })}
          >
            การก่อตั้ง ที่มาของชื่อ และการเปลี่ยนแปลงของวัด
          </Typography>
        </Grid>
        <Grid
          size={{ xs: 12, md: 7 }}
          sx={(theme) => ({ borderTop: 1, borderColor: theme.palette.divider })}
        >
          {history.map(({ id, title, description }) => (
            <Box
              key={id}
              component="section"
              aria-labelledby={id}
              sx={(theme) => ({
                py: 3.5,
                borderBottom: 1,
                borderColor: theme.palette.divider,
              })}
            >
              <Typography
                component="h3"
                variant="h6"
                id={id}
                sx={{ fontWeight: 500, mb: 1.5 }}
              >
                {title}
              </Typography>
              <Typography
                variant="body2"
                sx={(theme) => ({
                  maxWidth: '65ch',
                  color: theme.palette.text.secondary,
                })}
              >
                {description}
              </Typography>
            </Box>
          ))}
        </Grid>
      </Grid>
    </HomeContainer>
  )
}
