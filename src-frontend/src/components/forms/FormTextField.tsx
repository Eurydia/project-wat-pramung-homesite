import { TextField } from '@mui/material'
import type { TextFieldProps } from '@mui/material'
import { useSelector } from '@tanstack/react-form'
import type { FC } from 'react'
import { useFieldContext } from '#/forms/formContext'

export const FormTextField: FC<
  Pick<
    TextFieldProps,
    'label' | 'required' | 'fullWidth' | 'autoFocus' | 'multiline' | 'minRows'
  >
> = (props) => {
  const field = useFieldContext<string>()
  const value = useSelector(field.store, (state) => state.value)
  const isValid = useSelector(field.store, (state) => state.meta.isValid)
  const isSubmitting = useSelector(
    field.form.store,
    (state) => state.isSubmitting,
  )

  return (
    <TextField
      {...props}
      name={field.name}
      value={value}
      onBlur={field.handleBlur}
      onChange={(event) => field.handleChange(event.target.value)}
      disabled={isSubmitting}
      error={!isValid}
    />
  )
}
