import { SvgIcon } from '@mui/material'
import type { FC } from 'react'
import type { SvgIconProps } from '@mui/material'

export const TempleMark: FC<SvgIconProps> = (props) => {
  return (
    <SvgIcon {...props} viewBox="0 0 48 48" aria-hidden="true">
      <path
        d="M24 5v7m-3-3h6M8 25l16-13 16 13H8Zm5 0v14m22-14v14M9 39h30M6 43h36M19 39V29h10v10M17 21h14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m7 21 1 4-4 2m37-6-1 4 4 2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </SvgIcon>
  )
}
