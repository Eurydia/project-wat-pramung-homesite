import { Grid, Stack, Typography } from '@mui/material'
import type { FC } from 'react'
import { HomeContainer } from './HomeContainer'

export const SourcesNote: FC = () => {
  return (
    <HomeContainer component="section" aria-labelledby="sources-title">
      <Grid
        container
        spacing={{ xs: 2, md: 7 }}
        sx={(theme) => ({
          py: 4,
          borderBottom: 1,
          borderColor: theme.palette.divider,
        })}
      >
        <Grid size={{ xs: 12, md: 4 }}>
          <Typography
            component="h2"
            variant="h6"
            id="sources-title"
            sx={{ fontWeight: 500 }}
          >
            เกี่ยวกับข้อมูล
          </Typography>
        </Grid>
        <Grid size={{ xs: 12, md: 8 }}>
          <Stack
            spacing={1.25}
            sx={(theme) => ({ color: theme.palette.text.secondary })}
          >
            <Typography variant="body2">
              หน้าเว็บตัวอย่าง ยังไม่ได้เพิ่มข้อมูลประวัติ ภาพถ่าย และกำหนดการจริง
            </Typography>
            <Typography variant="body2">
              แหล่งข้อมูลและเจ้าของภาพ: ยังไม่ได้ระบุ
            </Typography>
          </Stack>
        </Grid>
      </Grid>
    </HomeContainer>
  )
}
