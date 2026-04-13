import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded'
import DescriptionRoundedIcon from '@mui/icons-material/DescriptionRounded'
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Toolbar from '@mui/material/Toolbar'
import { NavLink, BrowserRouter as Router } from 'react-router-dom'
import { AppRoutes } from './routes'

const navLinkSx = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 0.75,
  px: 2,
  py: 1,
  borderRadius: 2,
  fontSize: '0.875rem',
  fontWeight: 600,
  textDecoration: 'none',
  color: 'text.secondary',
  transition: 'background-color 0.15s, color 0.15s',
  '&.active': {
    color: 'primary.main',
    bgcolor: 'action.selected',
  },
  '&:hover': {
    bgcolor: 'action.hover',
    color: 'text.primary',
  },
}

function App() {
  return (
    <Router>
      <AppBar
        position="sticky"
        color="inherit"
        elevation={0}
        sx={{
          borderBottom: '1px solid',
          borderColor: 'divider',
          bgcolor: 'rgba(255,255,255,0.92)',
          backdropFilter: 'blur(8px)',
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ minHeight: { xs: 56, sm: 64 }, gap: 2, py: 1 }}>
            <Box sx={{ fontWeight: 800, fontSize: '1rem', color: 'text.primary', mr: 2 }}>Dealers Auto</Box>
            <Box component="nav" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }} aria-label="Main">
              <NavLink to="/" end style={{ textDecoration: 'none' }}>
                {({ isActive }) => (
                  <Box component="span" sx={{ ...navLinkSx }} className={isActive ? 'active' : ''}>
                    <DashboardRoundedIcon sx={{ fontSize: 20 }} />
                    Dashboard
                  </Box>
                )}
              </NavLink>
              <NavLink to="/form" style={{ textDecoration: 'none' }}>
                {({ isActive }) => (
                  <Box component="span" sx={{ ...navLinkSx }} className={isActive ? 'active' : ''}>
                    <DescriptionRoundedIcon sx={{ fontSize: 20 }} />
                    Form
                  </Box>
                )}
              </NavLink>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      <AppRoutes />
    </Router>
  )
}

export default App
