import { Grid, Link, Typography, useTheme } from '@mui/material'
import type { FC } from 'react'
import { HomeContainer } from './HomeContainer'
import { TempleMark } from './TempleMark'

export const TempleFooter: FC = () => {
  const { palette } = useTheme()

  return (
    <HomeContainer component="footer" sx={{ py: 3.5 }}>
      <Grid
        container
        spacing={1.5}
        sx={{ alignItems: 'center', justifyContent: 'space-between' }}
      >
        <Grid size="auto">
          <Link
            href="#home"
            color={palette.text.primary}
            underline="none"
            sx={{
              display: 'flex',
              alignItems: 'center',
              typography: 'h6',
            }}
          >
            <TempleMark
              sx={(theme) => ({
                fontSize: 33,
                mr: 1.25,
                color: theme.palette.secondary.main,
              })}
            />
            วัดประมุง
          </Link>
        </Grid>
        <Grid size={{ xs: 12, sm: 'auto' }} sx={{ order: { xs: 1, sm: 0 } }}>
          <Typography
            component="p"
            variant="caption"
            color={palette.text.secondary}
          >
            ข้อมูลวัดประมุง
          </Typography>
        </Grid>
        <Grid size="auto">
          <Link
            href="#home"
            color={palette.text.secondary}
            variant="caption"
            underline="always"
          >
            กลับสู่ด้านบน
          </Link>
        </Grid>
      </Grid>
    </HomeContainer>
  )
}
