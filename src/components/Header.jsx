// Header.jsx
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Box from '@mui/material/Box';
import { useThemeMode } from '../ThemeProvider';
import { navIcons } from './navIcons';

const links = [
  { to: '/', label: 'Dashboard' },
  { to: '/drivers', label: 'Drivers' },
  { to: '/courses', label: 'Courses' },
  { to: '/vehicles', label: 'Vehicles' },
  { to: '/inspections', label: 'Inspections' },
  { to: '/users', label: 'Users' },
  { to: '/settings', label: 'Settings' },
];

function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { mode, toggleTheme } = useThemeMode();
  const location = useLocation();

  return (
    <AppBar position="sticky" color="primary" elevation={2}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
          Fleet Manager
        </Typography>
        <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 2 }}>
          {links.map(link => {
            const isActive = location.pathname === link.to;
            const fontColor = mode === 'dark' ? '#fff' : '#FFD700';
            return (
              <Box key={link.to} sx={{ display: 'flex', alignItems: 'center' }}>
                <Link
                  to={link.to}
                  style={{ textDecoration: 'none' }}
                >
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      px: 1.5,
                      py: 0.5,
                      borderRadius: 2,
                      color: fontColor,
                      fontWeight: isActive ? 'bold' : 'normal',
                      textDecoration: isActive ? 'underline' : 'none',
                      borderBottom: isActive ? '2px solid' : 'none',
                      transition: 'background 0.2s',
                      '&:hover': {
                        backgroundColor: 'action.hover',
                        textDecoration: 'underline',
                        color: fontColor,
                      },
                    }}
                  >
                    <Box sx={{ mr: 1, display: 'flex', alignItems: 'center', color: fontColor }}>{navIcons[link.to]}</Box>
                    <Typography variant="body1" sx={{ fontWeight: isActive ? 'bold' : 'normal', color: fontColor }}>{link.label}</Typography>
                  </Box>
                </Link>
              </Box>
            );
          })}
        </Box>
        <IconButton sx={{ ml: 1 }} onClick={toggleTheme} color="inherit">
          {mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
        </IconButton>
        <IconButton
          edge="end"
          color="inherit"
          aria-label="menu"
          sx={{ display: { md: 'none' } }}
          onClick={() => setDrawerOpen(true)}
        >
          <MenuIcon />
        </IconButton>
        <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
          <Box sx={{ width: 220 }} role="presentation" onClick={() => setDrawerOpen(false)}>
            <List>
              {links.map(link => {
                const isActive = location.pathname === link.to;
                const fontColor = mode === 'dark' ? '#fff' : '#FFD700';
                return (
                  <ListItem key={link.to} disablePadding>
                    <ListItemButton component={Link} to={link.to} selected={isActive} sx={{
                      fontWeight: isActive ? 'bold' : 'normal',
                      textDecoration: isActive ? 'underline' : 'none',
                      borderBottom: isActive ? '2px solid' : 'none',
                      color: fontColor,
                      '&:hover': {
                        backgroundColor: 'action.hover',
                        textDecoration: 'underline',
                        color: fontColor,
                      },
                    }}>
                      <Box sx={{ mr: 1, color: fontColor }}>{navIcons[link.to]}</Box>
                      <ListItemText primary={link.label} sx={{ color: fontColor }} />
                    </ListItemButton>
                  </ListItem>
                );
              })}
            </List>
          </Box>
        </Drawer>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
