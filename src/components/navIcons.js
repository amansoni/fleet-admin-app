// navIcons.js
import DashboardIcon from '@mui/icons-material/Dashboard';
import BusIcon from '@mui/icons-material/DirectionsBus';
import SchoolIcon from '@mui/icons-material/School';
import DriverIcon from '@mui/icons-material/Badge';
import FactCheckIcon from '@mui/icons-material/FactCheck';
import UsersIcon from '@mui/icons-material/Group';
import SettingsIcon from '@mui/icons-material/Settings';

export const navIcons = {
  '/': <DashboardIcon />,
  '/drivers': <DriverIcon />,
  '/courses': <SchoolIcon />,
  '/vehicles': <BusIcon />,
  '/inspections': <FactCheckIcon />,
  '/users': <UsersIcon />,
  '/settings': <SettingsIcon />,
};
