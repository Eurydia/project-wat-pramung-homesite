import { createFormHook } from '@tanstack/react-form'
import { FormDateField } from '#/components/forms/FormDateField'
import { FormTextField } from '#/components/forms/FormTextField'
import { fieldContext, formContext } from './formContext'

export const { useAppForm, withForm } = createFormHook({
  fieldContext,
  formContext,
  fieldComponents: { DateField: FormDateField, TextField: FormTextField },
  formComponents: {},
})
