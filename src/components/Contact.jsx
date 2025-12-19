import React, { useState } from 'react'
import { Box, Container, Paper, Stack, Typography, TextField, Button, Alert } from '@mui/material'

export default function Contact() {
  const [values, setValues] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!values.name.trim()) e.name = 'יש להזין שם'
    if (!values.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'כתובת אימייל לא תקינה'
    if (values.message.trim().length < 10) e.message = 'הודעה קצרה מדי'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = (ev) => {
    ev.preventDefault()
    if (!validate()) return
    setSubmitted(true)
  }

  const onChange = (field) => (ev) => setValues((v) => ({ ...v, [field]: ev.target.value }))

  return (
    <Box id="contact" sx={{ py: { xs: 8, md: 12 } }}>
      <Container>
        <Stack spacing={2} sx={{ mb: 3 }}>
          <Typography variant="overline" color="secondary.main" sx={{ letterSpacing: 2 }}>יצירת קשר</Typography>
          <Typography variant="h3">בואו נדבר</Typography>
          <Typography variant="body1" color="text.secondary">מלאו את הפרטים ונחזור אליכם. הטופס להדגמה בלבד.</Typography>
        </Stack>
        <Paper variant="outlined" sx={{ p: 3, bgcolor: 'rgba(255,255,255,0.02)' }}>
          {submitted ? (
            <Alert severity="success">תודה! פנייתכם התקבלה (דמו).</Alert>
          ) : (
            <Box component="form" onSubmit={onSubmit} noValidate>
              <Stack spacing={2}>
                <TextField label="שם" value={values.name} onChange={onChange('name')} error={!!errors.name} helperText={errors.name} required />
                <TextField label="אימייל" value={values.email} onChange={onChange('email')} error={!!errors.email} helperText={errors.email} required />
                <TextField label="הודעה" value={values.message} onChange={onChange('message')} error={!!errors.message} helperText={errors.message} required multiline minRows={4} />
                <Button variant="contained" type="submit">שליחה</Button>
              </Stack>
            </Box>
          )}
        </Paper>
      </Container>
    </Box>
  )
}
