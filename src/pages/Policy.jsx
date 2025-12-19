import React from 'react'
import { Box, Container, Stack, Typography, Paper } from '@mui/material'

export default function PolicyPage() {
  return (
    <Box sx={{ py: { xs: 6, md: 10 } }}>
      <Container>
        <Stack spacing={3}>
          <Typography variant="overline" color="secondary.main" sx={{ letterSpacing: 2 }}>מדיניות</Typography>
          <Typography variant="h3">מדיניות שימוש בבינה מלאכותית</Typography>
          <Paper variant="outlined" sx={{ p: 3, bgcolor: 'rgba(255,255,255,0.02)', borderColor: 'rgba(255,255,255,0.08)' }}>
            <Stack spacing={2}>
              <Typography variant="body1">
                חלק מהתכנים באתר מופקים באמצעות בינה מלאכותית ועלולים לכלול אי־דיוקים, שגיאות או הטיות. אין לראות בתכנים אלה ייעוץ מקצועי.
              </Typography>
              <Typography variant="body1">
                האחריות לאימות נכונות המידע ולשימוש בו מוטלת על המשתמש. יש לבצע בדיקות משלימות וקבלת חוות דעת מקצועית לפי הצורך.
              </Typography>
              <Typography variant="body1">
                פרטיות: מידע שנשלח לעיבוד עשוי להיבדק לצורך שיפור השירות, בכפוף למדיניות הפרטיות. אנא הימנעו משליחת מידע רגיש שאינו נחוץ.
              </Typography>
            </Stack>
          </Paper>
        </Stack>
      </Container>
    </Box>
  )
}
