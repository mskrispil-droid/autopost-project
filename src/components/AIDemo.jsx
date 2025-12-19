import React, { useState } from 'react'
import { Box, Container, Stack, Typography, Paper, TextField, Button, Divider, Alert } from '@mui/material'

const EXAMPLE_OUTPUT = {
  title: 'סיכום קצר של כתבה',
  content: 'לדברי המקור, שוק הטכנולוגיה בישראל צמח ב-18% בשנה האחרונה, בעיקר בתחומי ה-AI והסייבר. עם זאת, מומחים מזהירים מפני מחסור בכוח אדם מיומן.',
  sources: [
    { label: 'אתר רשמי 1', url: 'https://www.gov.il/' },
    { label: 'בלוג מומחה', url: 'https://example.com/blog' },
  ],
}

export default function AIDemo() {
  const [prompt, setPrompt] = useState('סכם בקצרה את מצב שוק ההייטק בישראל')
  const [output, setOutput] = useState(EXAMPLE_OUTPUT)
  const [verified, setVerified] = useState(false)

  const handleGenerate = () => {
    // סימולציה של תוצר AI - ללא קריאה אמיתית לשרת
    setOutput({ ...EXAMPLE_OUTPUT, title: 'סיכום קצר' })
    setVerified(false)
  }

  const handleVerify = () => {
    // בדיקה מדגימה: האם יש לפחות מקור אחד קיים?
    const ok = (output.sources || []).length > 0 && output.content.length > 40
    setVerified(ok)
  }

  return (
    <Box sx={{ py: { xs: 8, md: 10 } }}>
      <Container>
        <Stack spacing={2} sx={{ mb: 3 }}>
          <Typography variant="overline" color="secondary.main" sx={{ letterSpacing: 2 }}>הדגמת AI</Typography>
          <Typography variant="h3">דמו: תוצר AI ואימות בסיסי</Typography>
          <Typography variant="body1" color="text.secondary">
            זהו דמו מקומי שממחיש כיצד לאמת תוצרים: בדיקת מקורות ותוכן מינימלי. אין קריאות חיצוניות.
          </Typography>
        </Stack>

        <Paper variant="outlined" sx={{ p: 3, display: 'grid', gap: 16, bgcolor: 'rgba(255,255,255,0.02)', borderColor: 'rgba(255,255,255,0.08)' }}>
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
            <TextField
              fullWidth
              label="הנחיה (Prompt)"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
            <Button variant="contained" onClick={handleGenerate}>צור</Button>
          </Stack>
          <Divider />
          <Stack spacing={1}>
            <Typography variant="h6">{output.title}</Typography>
            <Typography variant="body1" color="text.secondary">{output.content}</Typography>
            <Stack direction="row" spacing={2}>
              {(output.sources || []).map((s, i) => (
                <Button key={i} variant="text" color="secondary" href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </Button>
              ))}
            </Stack>
          </Stack>
          <Divider />
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems="center">
            <Button variant="outlined" onClick={handleVerify}>אמת תוצאה</Button>
            {verified ? (
              <Alert severity="success">התוצאה עברה אימות בסיסי (קיימים מקורות ותוכן מספק)</Alert>
            ) : (
              <Alert severity="info">טרם בוצע אימות או שנדרש מידע נוסף</Alert>
            )}
          </Stack>
        </Paper>
      </Container>
    </Box>
  )
}
