import React from 'react'
import { Box, Container, Grid, Paper, Stack, Typography, Avatar } from '@mui/material'

const items = [
  { name: 'דנה לוי', role: 'מנהלת שיווק', quote: 'עזר לנו להשיק דף נחיתה בעברית מהר ובאיכות גבוהה.', color: '#6C5CE7' },
  { name: 'יואב כהן', role: 'מנכ"ל סטארטאפ', quote: 'התמיכה ב-RTL והביצועים מצוינים. ממליץ בחום.', color: '#00C4B3' },
  { name: 'מאיה רון', role: 'יועצת דיגיטל', quote: 'ממשק נוח וגמיש, והקוד מסודר וברור.', color: '#E15B64' },
]

export default function Testimonials() {
  return (
    <Box id="testimonials" sx={{ py: { xs: 8, md: 12 } }}>
      <Container>
        <Stack spacing={2} sx={{ mb: 4 }}>
          <Typography variant="overline" color="secondary.main" sx={{ letterSpacing: 2 }}>לקוחות מספרים</Typography>
          <Typography variant="h3">מה לקוחות אומרים</Typography>
          <Typography variant="body1" color="text.secondary">כמה מילים חמות ממי שכבר השתמש בתבנית והקים דף נחיתה בעברית.</Typography>
        </Stack>
        <Grid container spacing={3}>
          {items.map((t, i) => (
            <Grid item xs={12} md={4} key={i}>
              <Paper variant="outlined" sx={{ p: 3, bgcolor: 'rgba(255,255,255,0.02)' }}>
                <Stack spacing={2}>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Avatar sx={{ bgcolor: t.color }}>{t.name[0]}</Avatar>
                    <Stack>
                      <Typography fontWeight={700}>{t.name}</Typography>
                      <Typography variant="body2" color="text.secondary">{t.role}</Typography>
                    </Stack>
                  </Stack>
                  <Typography variant="body1">“{t.quote}”</Typography>
                </Stack>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  )
}
