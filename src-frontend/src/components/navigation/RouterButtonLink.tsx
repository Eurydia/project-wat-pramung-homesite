import { Button } from '@mui/material'
import type { ButtonProps } from '@mui/material'
import { createLink } from '@tanstack/react-router'
import type { FC } from 'react'

const AnchorButton: FC<ButtonProps<'a'>> = (props) => (
  <Button {...props} component="a" />
)

export const RouterButtonLink = createLink(AnchorButton)
