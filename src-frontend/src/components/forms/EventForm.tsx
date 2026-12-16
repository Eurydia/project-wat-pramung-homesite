import { Alert, Box, Button, Grid, Stack, Typography } from '@mui/material'
import { withForm } from '#/forms/appForm'
import { eventFormOptions } from '#/forms/eventForm'

export const EventForm = withForm({
  ...eventFormOptions,
  props: { title: '', titleId: 'event-form-title', onClose: () => {} },
  render: ({ form, title, titleId, onClose }) => (
    <Box
      component="form"
      aria-labelledby={titleId}
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        if (form.state.isSubmitting) return
        void form.handleSubmit().catch(() => {
          form.setErrorMap({
            onSubmit: { form: 'บันทึกกิจกรรมไม่สำเร็จ กรุณาลองอีกครั้ง', fields: {} },
          })
        })
      }}
      sx={(theme) => ({
        bgcolor: theme.palette.background.paper,
        border: 1,
        borderColor: theme.palette.divider,
        borderTop: '3px solid',
        borderTopColor: theme.palette.primary.main,
        p: { xs: 2, sm: 3 },
      })}
    >
      <Typography id={titleId} component="h2" variant="h5" sx={{ mb: 2 }}>
        {title}
      </Typography>
      <Stack spacing={2}>
        <form.Subscribe selector={(state) => state.errorMap.onSubmit}>
          {(error) =>
            typeof error === 'string' && <Alert severity="error">{error}</Alert>
          }
        </form.Subscribe>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <form.AppField name="scheduledDate">
              {(field) => <field.DateField label="วันที่ (พ.ศ.)" required />}
            </form.AppField>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <form.AppField name="name">
              {(field) => (
                <field.TextField
                  label="ชื่อกิจกรรม"
                  fullWidth
                  required
                  autoFocus
                />
              )}
            </form.AppField>
          </Grid>
        </Grid>
        <form.AppField name="details">
          {(field) => (
            <field.TextField label="รายละเอียด" multiline minRows={3} />
          )}
        </form.AppField>
        <form.Subscribe selector={(state) => state.isSubmitting}>
          {(isSubmitting) => (
            <Stack
              direction="row"
              spacing={1}
              sx={{ justifyContent: 'flex-end' }}
            >
              <Button type="button" disabled={isSubmitting} onClick={onClose}>
                ปิดแบบฟอร์ม
              </Button>
              <Button type="submit" variant="contained" disabled={isSubmitting}>
                บันทึก
              </Button>
            </Stack>
          )}
        </form.Subscribe>
      </Stack>
    </Box>
  ),
})
