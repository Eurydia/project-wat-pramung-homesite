import { Container } from '@mui/material'
import type { ContainerProps } from '@mui/material'
import type { FC } from 'react'

export const HomeContainer: FC<ContainerProps> = ({ sx = [], ...props }) => {
  return (
    <Container
      {...props}
      maxWidth={false}
      sx={[
        { maxWidth: '1392px', px: { xs: 2.5, md: 4.5, lg: 7 } },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    />
  )
}
