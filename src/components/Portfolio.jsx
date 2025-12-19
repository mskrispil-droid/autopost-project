import React from 'react'
import { Box, Container, Grid, Paper, Stack, Typography } from '@mui/material'

const projects = [
  { title: 'קמפיין מוצר', desc: 'דף נחיתה לקידום מוצר דיגיטלי', color: 'linear-gradient(180deg,#1a1b3c,#0F1020)' },
  { title: 'אירוע כנס', desc: 'דף הרשמה לאירוע שנתי', color: 'linear-gradient(180deg,#162840,#0F1020)' },
  { title: 'שירותי SaaS', desc: 'עמוד תמחור ותכונות', color: 'linear-gradient(180deg,#2a1a3f,#0F1020)' },
]

function Card({ title, desc, color }) {
  return (
    <Paper variant="outlined" sx={{ p: 1.5, borderRadius: 3, background: color }}>
      <Box sx={{ height: 220, borderRadius: 2, display: 'grid', placeItems: 'center', bgcolor: 'rgba(255,255,255,0.04)' }}>
        <Stack spacing={1}>
          <Typography variant="h6" textAlign="center">{title}</Typography>
          <Typography variant="body2" color="text.secondary" textAlign="center">{desc}</Typography>
        </Stack>
      </Box>
    </Paper>
  )
}

export default function Portfolio() {
  return (
    <Box id="portfolio" sx={{ py: { xs: 8, md: 12 } }}>
      <Container>
        <Stack spacing={2} sx={{ mb: 4 }}>
          <Typography variant="overline" color="secondary.main" sx={{ letterSpacing: 2 }}>דוגמאות</Typography>
          <Typography variant="h3">פרויקטים ונכסי עיצוב</Typography>
          <Typography variant="body1" color="text.secondary">תצוגה לדוגמא. החליפו בסקרינשוטים שלכם או בכרטיסי פרויקט אמיתיים.</Typography>
        </Stack>
        <Grid container spacing={3}>
          {projects.map((p, i) => (
            <Grid item xs={12} md={4} key={i}>
              <Card {...p} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  )
}
