import { Grid, Typography, useTheme } from '@mui/material'
import type { FC } from 'react'
import { RouterLink } from '#/components/navigation/RouterLink'
import { HomeContainer } from './HomeContainer'

const chapters = [
  { id: 'story', label: 'ประวัติความเป็นมา', detail: 'การก่อตั้งและการบูรณะ' },
  { id: 'traces', label: 'อาคารและศิลปกรรม', detail: 'อุโบสถ ศาลา และรายละเอียด' },
  { id: 'memories', label: 'ภาพเก่าและชุมชน', detail: 'ภาพถ่ายและข้อมูลจากชุมชน' },
  { id: 'today', label: 'ข่าวสารและกิจกรรม', detail: 'ประกาศและกำหนดการ' },
]

export const ChapterIndex: FC = () => {
  const { palette } = useTheme()

  return (
    <HomeContainer component="nav" aria-label="สารบัญ">
      <Grid
        container
        columns={{ xs: 2, lg: 5 }}
        sx={(theme) => ({
          borderTop: 1,
          borderBottom: 1,
          borderColor: theme.palette.divider,
          py: { xs: 1, lg: 3 },
        })}
      >
        <Grid size={{ xs: 2, lg: 1 }} sx={{ py: { xs: 1.5, lg: 0 } }}>
          <Typography variant="overline" color={palette.secondary.main}>
            สารบัญ
          </Typography>
          <Typography component="p" variant="h6">
            เนื้อหาในหน้านี้
          </Typography>
        </Grid>
        {chapters.map(({ id, label, detail }) => (
          <Grid
            key={id}
            size={1}
            sx={(theme) => ({
              borderTop: { xs: 1, lg: 0 },
              borderLeft: { xs: 0, lg: 1 },
              borderColor: theme.palette.divider,
              py: { xs: 1.5, lg: 0 },
              px: { xs: 0, lg: 2.5 },
              pr: { xs: 1, lg: 2.5 },
            })}
          >
            <RouterLink
              to="/"
              hash={id}
              preload={false}
              color={palette.text.primary}
              underline="hover"
              sx={{ display: 'block' }}
            >
              <Typography
                component="span"
                variant="subtitle2"
                sx={{ display: 'block' }}
              >
                {label}
              </Typography>
              <Typography
                component="small"
                variant="caption"
                color={palette.text.secondary}
              >
                {detail}
              </Typography>
            </RouterLink>
          </Grid>
        ))}
      </Grid>
    </HomeContainer>
  )
}
