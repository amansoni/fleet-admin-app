import React from 'react';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import SettingsIcon from '@mui/icons-material/Settings';

const settings = [
  { label: 'Profile', icon: <SettingsIcon /> },
  { label: 'Notifications', icon: <SettingsIcon /> },
  { label: 'Theme', icon: <SettingsIcon /> },
  { label: 'Account', icon: <SettingsIcon /> }
];

export default function SettingsList() {
  return (
    <List>
      {settings.map((setting, idx) => (
        <ListItem key={setting.label}>
          <ListItemIcon>{setting.icon}</ListItemIcon>
          <ListItemText primary={setting.label} />
        </ListItem>
      ))}
    </List>
  );
}
