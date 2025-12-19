import React, { useState } from 'react'
import {
  AppBar,
  Box,
  Button,
  Chip,
  Container,
  Stack,
  Toolbar,
  Typography,
  Grid,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Link,
} from '@mui/material'
import { Routes, Route, Link as RouterLink } from 'react-router-dom'
import PolicyPage from './pages/Policy'
import AIDemo from './components/AIDemo'
import Testimonials from './components/Testimonials'
import Portfolio from './components/Portfolio'
import Contact from './components/Contact'
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch'
import PlayArrowIcon from '@mui/icons-material/PlayArrow'
import SpeedIcon from '@mui/icons-material/Speed'
import SecurityIcon from '@mui/icons-material/Security'
import DevicesIcon from '@mui/icons-material/Devices'
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome'
import TranslateIcon from '@mui/icons-material/Translate'
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined'
import TaskAltIcon from '@mui/icons-material/TaskAlt'

function Header({ onOpenPolicy }) {
  return (
    <AppBar position="sticky" elevation={0} color="transparent" sx={{ backdropFilter: 'blur(6px)' }}>
      <Toolbar sx={{ justifyContent: 'space-between', py: 1 }}>
        <Stack direction="row" alignItems="center" spacing={1.5}>
          <Box sx={{ width: 28, height: 28, bgcolor: 'primary.main', borderRadius: 2 }} />
          <Typography variant="h6" fontWeight={800}>Creativable IL</Typography>
        </Stack>
        <Stack direction="row" spacing={1.5} alignItems="center">
          <Chip label="משתמש בבינה מלאכותית" color="secondary" variant="outlined" size="small" icon={<InfoOutlinedIcon />} sx={{ fontWeight: 600 }} />
          <Button color="inherit">בית</Button>
          <Button color="inherit" component={RouterLink} to="/demo">דמו</Button>
          <Button color="inherit">צור קשר</Button>
          <Button component={RouterLink} to="/policy" color="inherit">מדיניות AI</Button>
          <Button variant="contained" startIcon={<RocketLaunchIcon />}>
            התחל עכשיו
          </Button>
        </Stack>
      </Toolbar>
    </AppBar>
  )
}

function FeatureCard({ icon, title, desc }) {
  return (
    <Paper variant="outlined" sx={{ p: 3, height: '100%', bgcolor: 'rgba(255,255,255,0.02)', borderColor: 'rgba(255,255,255,0.08)' }}>
      <Stack spacing={1.5}>
        <Box sx={{ width: 48, height: 48, borderRadius: 2, bgcolor: 'primary.main', color: 'primary.contrastText', display: 'grid', placeItems: 'center' }}>
          {icon}
        </Box>
        <Typography variant="h6" fontWeight={700}>{title}</Typography>
        <Typography variant="body2" color="text.secondary">{desc}</Typography>
      </Stack>
    </Paper>
  )
}

function Features({ onOpenPolicy }) {
  const items = [
    { icon: <SpeedIcon />, title: 'ביצועים מהירים', desc: 'טכנולוגיית Vite ו-React לטעינה מיידית וחוויית משתמש חלקה.' },
    { icon: <SecurityIcon />, title: 'אבטחה ועדכונים', desc: 'תשתית מודרנית עם עדכונים שוטפים ושיטות אבטחה מומלצות.' },
    { icon: <DevicesIcon />, title: 'רספונסיביות מלאה', desc: 'נראות מושלמת בנייד, בטאבלט ובמחשב שולחני בכל רזולוציה.' },
    { icon: <AutoAwesomeIcon />, title: 'עיצוב אלגנטי', desc: 'שפה עיצובית נקייה עם פוקוס על טיפוגרפיה ומרווחים.' },
    { icon: <TranslateIcon />, title: 'תמיכה ב-RTL', desc: 'עברית מלאה וכיוון מימין לשמאל עם Material UI ו-Emotion.' },
    { icon: <RocketLaunchIcon />, title: 'מוכן לשיווק', desc: 'SEO בסיסי, מטא תגיות ו-OG לשיתוף נוח ברשתות.' },
  ]
  return (
    <Box sx={{ py: { xs: 8, md: 12 } }}>
      <Container>
        <Stack spacing={2} sx={{ mb: 4 }}>
          <Typography variant="overline" color="secondary.main" sx={{ letterSpacing: 2 }}>למה לבחור בנו</Typography>
          <Typography variant="h3">יכולות מרכזיות שמקדמות את העסק</Typography>
          <Typography variant="body1" color="text.secondary">בנינו תבנית מודרנית וגמישה שתאפשר לכם לצאת לאוויר במהירות, עם חוויה נהדרת למשתמשים.</Typography>
          <Stack direction="row" spacing={2}>
            <Button size="small" color="secondary" onClick={onOpenPolicy}>קראו את מדיניות ה-AI</Button>
          </Stack>
        </Stack>
        <Grid container spacing={3}>
          {items.map((it, idx) => (
            <Grid item xs={12} sm={6} md={4} key={idx}>
              <FeatureCard icon={it.icon} title={it.title} desc={it.desc} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  )
}

function VerifyChecklist({ onOpenPolicy }) {
  const items = [
    'בדקו את תאריך המידע והאם הוא עדכני',
    'אשרו עובדות מול מקורות מהימנים (אתרים רשמיים/מאמרים)',
    'בדקו מספרים/חישובים ידנית או עם כלים חיצוניים',
    'בחינה אנושית לפני שימוש מקצועי או משפטי',
    'שמרו רישום של מקורות וקישורים שבדקתם',
  ]
  return (
    <Box sx={{ py: { xs: 8, md: 10 } }}>
      <Container>
        <Stack spacing={2} sx={{ mb: 3 }}>
          <Typography variant="overline" color="secondary.main" sx={{ letterSpacing: 2 }}>ווידוא תוצאות</Typography>
          <Typography variant="h3">צ׳קליסט לאימות תוצאות מבוססות AI</Typography>
          <Typography variant="body1" color="text.secondary">לפני הסתמכות על תוצרי בינה מלאכותית, מומלץ לבצע את השלבים הבאים:</Typography>
        </Stack>
        <Grid container spacing={2}>
          <Grid item xs={12} md={8}>
            <Paper variant="outlined" sx={{ p: 2.5, bgcolor: 'rgba(255,255,255,0.02)', borderColor: 'rgba(255,255,255,0.08)' }}>
              <List>
                {items.map((txt, i) => (
                  <ListItem key={i}>
                    <ListItemIcon>
                      <TaskAltIcon color="secondary" />
                    </ListItemIcon>
                    <ListItemText primaryTypographyProps={{ variant: 'body1' }} primary={txt} />
                  </ListItem>
                ))}
              </List>
              <Divider sx={{ my: 2 }} />
              <Stack direction="row" spacing={2}>
                <Button variant="outlined" color="secondary" onClick={onOpenPolicy}>מדיניות שימוש בבינה מלאכותית</Button>
                <Button variant="text" color="inherit" component={RouterLink} to="#top">חזרה לראש הדף</Button>
              </Stack>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  )
}

function Hero() {
  return (
    <Box sx={{ position: 'relative', overflow: 'hidden', pt: { xs: 8, md: 12 }, pb: { xs: 8, md: 14 } }}>
      <Box sx={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(800px 500px at 70% -10%, rgba(108,92,231,0.35), transparent 60%), radial-gradient(600px 400px at 20% 110%, rgba(0,196,179,0.25), transparent 60%)'
      }} />
      <Container>
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={6}>
            <Stack spacing={3}>
              <Typography variant="overline" color="secondary.main" sx={{ letterSpacing: 2 }}>
                פלטפורמה חכמה לצמיחת עסקים
              </Typography>
              <Typography variant="h2" component="h1" sx={{ lineHeight: 1.1 }}>
                בנו נוכחות דיגיטלית חזקה, מהר ויפה
              </Typography>
              <Typography variant="h6" color="text.secondary">
                אתר מודרני בעברית עם ביצועים גבוהים, SEO מעולה ותמיכה מלאה ב-RTL. התחילו היום ותקבלו דף נחיתה מרשים שתואם למותג שלכם.
              </Typography>
              <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mt: -0.5 }}>
                <InfoOutlinedIcon fontSize="small" color="secondary" />
                <Typography variant="body2" color="text.secondary">
                  הבהרה: המערכת עושה שימוש בבינה מלאכותית. מומלץ לאמת תוצאות ומידע לפני קבלת החלטות או שימוש מקצועי.
                </Typography>
              </Stack>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <Button variant="contained" size="large" startIcon={<RocketLaunchIcon />}>התחילו בחינם</Button>
                <Button variant="outlined" size="large" color="secondary" startIcon={<PlayArrowIcon />}>צפו בהדגמה</Button>
              </Stack>
              <Stack direction="row" spacing={4} sx={{ opacity: 0.9 }}>
                <Stack>
                  <Typography variant="h4" fontWeight={800}>+300%</Typography>
                  <Typography variant="body2" color="text.secondary">צמיחה בהמרות</Typography>
                </Stack>
                <Stack>
                  <Typography variant="h4" fontWeight={800}>95</Typography>
                  <Typography variant="body2" color="text.secondary">ציון ביצועים (Lighthouse)</Typography>
                </Stack>
                <Stack>
                  <Typography variant="h4" fontWeight={800}>24/7</Typography>
                  <Typography variant="body2" color="text.secondary">תמיכה וניטור</Typography>
                </Stack>
              </Stack>
            </Stack>
          </Grid>
          <Grid item xs={12} md={6}>
            <Paper elevation={8} sx={{ p: 1.5, borderRadius: 4, background: 'linear-gradient(180deg, #15163A, #0F1020)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <Box sx={{
                height: { xs: 260, sm: 320, md: 420 },
                borderRadius: 3,
                background: 'radial-gradient(120% 120% at 50% 30%, rgba(108,92,231,0.3), rgba(0,196,179,0.2) 30%, rgba(255,255,255,0.06) 60%)',
                display: 'grid',
                placeItems: 'center',
              }}>
                <Typography variant="h5" color="text.secondary" textAlign="center">
                  הדמיית מוצר/גלריה<br />
                  הוסיפו כאן צילום מסך, וידאו או קרוסלה
                </Typography>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  )
}

export default function App() {
  const [policyOpen, setPolicyOpen] = useState(false)
  const openPolicy = () => setPolicyOpen(true)
  const closePolicy = () => setPolicyOpen(false)
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', color: 'text.primary' }}>
      <Header onOpenPolicy={openPolicy} />

      <Routes>
        <Route path="/" element={
          <>
            <Hero />
            <Features onOpenPolicy={openPolicy} />
            <VerifyChecklist onOpenPolicy={openPolicy} />
            <Testimonials />
            <Portfolio />
            <Contact />
          </>
        } />
        <Route path="/policy" element={<PolicyPage />} />
        <Route path="/demo" element={<AIDemo />} />
      </Routes>

      <Dialog open={policyOpen} onClose={closePolicy} fullWidth maxWidth="md">
        <DialogTitle>מדיניות שימוש בבינה מלאכותית</DialogTitle>
        <DialogContent dividers>
          <Typography variant="body1" paragraph>
            חלק מהפונקציונליות באתר עושה שימוש בבינה מלאכותית לצורך הפקת תוצרים והמלצות. תכנים אלה עלולים לכלול אי-דיוקים.
          </Typography>
          <Typography variant="body1" paragraph>
            אתם אחראים לאימות המידע לפני שימוש בו, במיוחד בהקשרים מקצועיים, רפואיים, משפטיים או פיננסיים. אין לראות בתוכן זה ייעוץ מקצועי.
          </Typography>
          <Typography variant="body1" paragraph>
            במידה ואיתרתם טעות או בעיה, נשמח לקבל מכם משוב כדי שנוכל להשתפר.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={closePolicy} variant="contained">סגור</Button>
        </DialogActions>
      </Dialog>

      <Box component="footer" sx={{ py: 6, borderTop: '1px solid', borderColor: 'divider' }}>
        <Container>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="space-between" alignItems="center">
            <Typography variant="body2" color="text.secondary">© {new Date().getFullYear()} Creativable IL — כל הזכויות שמורות</Typography>
            <Stack direction="row" spacing={2}>
              <Button color="inherit" size="small">פרטיות</Button>
              <Button color="inherit" size="small">תנאים</Button>
              <Button color="inherit" size="small" component={RouterLink} to="/policy">מדיניות AI</Button>
            </Stack>
          </Stack>
        </Container>
      </Box>
    </Box>
  )
}
