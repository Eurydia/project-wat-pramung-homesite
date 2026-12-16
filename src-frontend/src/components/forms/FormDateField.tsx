import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { thTH } from '@mui/x-date-pickers/locales'
import { useSelector } from '@tanstack/react-form'
import dayjs from 'dayjs'
import { useState } from 'react'
import type { FC } from 'react'
import 'dayjs/locale/th.js'
import {
  BuddhistDateAdapter,
  buddhistDateFieldFormat,
} from '#/core/BuddhistDateAdapter'
import { useFieldContext } from '#/forms/formContext'

const minDate = dayjs.utc(new Date('0000-01-01T00:00:00Z'))
const maxDate = dayjs.utc(new Date('9999-12-31T00:00:00Z'))

export const FormDateField: FC<{
  label: string
  required?: boolean
}> = ({ label, required }) => {
  const field = useFieldContext<string>()
  const isValid = useSelector(field.store, (state) => state.meta.isValid)
  const isSubmitting = useSelector(
    field.form.store,
    (state) => state.isSubmitting,
  )
  const [initialDate] = useState(() =>
    field.state.value
      ? dayjs.utc(new Date(`${field.state.value}T00:00:00Z`))
      : null,
  )

  return (
    <LocalizationProvider
      dateAdapter={BuddhistDateAdapter}
      adapterLocale="th"
      localeText={
        thTH.components.MuiLocalizationProvider.defaultProps.localeText
      }
    >
      <DatePicker
        name={field.name}
        label={label}
        format={buddhistDateFieldFormat}
        timezone="UTC"
        minDate={minDate}
        maxDate={maxDate}
        views={['month', 'day']}
        defaultValue={initialDate}
        onChange={(date, { validationError }) =>
          field.handleChange(
            !date || validationError ? '' : date.format('YYYY-MM-DD'),
          )
        }
        disabled={isSubmitting}
        slotProps={{
          field: { shouldRespectLeadingZeros: true },
          textField: {
            fullWidth: true,
            required,
            onBlur: field.handleBlur,
            error: !isValid || undefined,
          },
        }}
      />
    </LocalizationProvider>
  )
}
