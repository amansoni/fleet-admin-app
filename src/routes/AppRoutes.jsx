// routes/AppRoutes.jsx
import { Routes, Route } from 'react-router-dom';
import Dashboard from '../components/Dashboard';
import DriverList from '../components/Drivers/DriverList';
import DriverForm from '../components/Drivers/DriverForm';
import CourseList from '../components/Courses/CourseList';
import VehicleList from '../components/Vehicles/VehicleList';
import InspectionsDashboard from '../components/Inspections/InspectionsDashboard';
import UserList from '../components/Users/UserList';
import Header from '../components/Header';
import SettingsList from '../pages/SettingsList';

export default function AppRoutes() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/drivers" element={<DriverList />} />
        <Route path="/drivers/:id" element={<DriverForm />} />
        <Route path="/courses" element={<CourseList />} />
        <Route path="/vehicles" element={<VehicleList />} />
        <Route path="/inspections" element={<InspectionsDashboard />} />
        <Route path="/users" element={<UserList />} />
        <Route path="/settings" element={<SettingsList />} />
      </Routes>
    </>
  );
}
