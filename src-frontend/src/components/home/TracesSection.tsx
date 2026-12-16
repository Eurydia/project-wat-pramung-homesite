import { Box, Grid, Stack, Typography } from '@mui/material'
import type { FC } from 'react'
import { HomeContainer } from './HomeContainer'
import { PhotoPlaceholder } from './PhotoPlaceholder'

export const TracesSection: FC = () => {
  return (
    <Box
      component="section"
      id="traces"
      aria-labelledby="traces-title"
      sx={(theme) => ({
        bgcolor: theme.palette.surface.section,
        borderTop: 1,
        borderBottom: 1,
        borderColor: theme.palette.divider,
        scrollMarginTop: { xs: '1rem', md: '110px' },
      })}
    >
      <HomeContainer sx={{ py: { xs: 7.5, md: 12 } }}>
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={2}
          sx={{
            alignItems: { md: 'flex-end' },
            justifyContent: 'space-between',
            mb: { xs: 4, md: 5.5 },
          }}
        >
          <Box>
            <Typography
              component="p"
              variant="overline"
              sx={(theme) => ({ mb: 1.5, color: theme.palette.secondary.main })}
            >
              อาคารและศิลปกรรม
            </Typography>
            <Typography component="h2" variant="h2" id="traces-title">
              อาคารสำคัญภายในวัด
            </Typography>
          </Box>
          <Typography
            variant="body2"
            sx={(theme) => ({ color: theme.palette.text.secondary })}
          >
            ข้อมูลอาคาร รูปแบบสถาปัตยกรรม
            <br />
            และประวัติการบูรณะ
          </Typography>
        </Stack>
        <Grid container spacing={{ xs: 4, md: 5.5 }}>
          <Grid size={{ xs: 12, md: 7 }} component="figure" sx={{ m: 0 }}>
            <PhotoPlaceholder
              label="ภาพสถาปัตยกรรมของวัด"
              detail="อุโบสถ ศาลา หรือสิ่งปลูกสร้างสำคัญ"
              sx={{ aspectRatio: { xs: '1.3', md: '1.65' }, minHeight: 210 }}
            />
            <Box component="figcaption" sx={{ pt: 2.5 }}>
              <Typography component="h3" variant="h6">
                อุโบสถและศาลา
              </Typography>
              <Typography
                variant="body2"
                sx={(theme) => ({ mt: 1, color: theme.palette.text.secondary })}
              >
                ลักษณะอาคาร วัสดุที่ใช้ ช่วงเวลาที่สร้าง และการบูรณะ
              </Typography>
            </Box>
          </Grid>
          <Grid
            size={{ xs: 12, md: 5 }}
            component="figure"
            sx={{ m: 0, pt: { md: 6 } }}
          >
            <PhotoPlaceholder
              label="ภาพรายละเอียด"
              detail="ลวดลาย จารึก หรือวัตถุสำคัญ"
              sx={(theme) => ({
                aspectRatio: '1.23',
                minHeight: 210,
                bgcolor: theme.palette.surface.photoWarm,
              })}
            />
            <Box component="figcaption" sx={{ pt: 2.5 }}>
              <Typography component="h3" variant="h6">
                ลวดลายและจารึก
              </Typography>
              <Typography
                variant="body2"
                sx={(theme) => ({ mt: 1, color: theme.palette.text.secondary })}
              >
                รายละเอียดศิลปกรรม ข้อความจารึก และวัตถุสำคัญภายในวัด
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </HomeContainer>
    </Box>
  )
}
