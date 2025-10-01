
// App.jsx
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import { DriverProvider, VehicleProvider, InspectionProvider, UserProvider, AuthProvider } from './contexts';

function App() {
  return (
    <DriverProvider>
      <VehicleProvider>
        <InspectionProvider>
          <UserProvider>
            <AuthProvider>
              {/* ...other providers */}
              <BrowserRouter>
                <AppRoutes />
              </BrowserRouter>
            </AuthProvider>
          </UserProvider>
        </InspectionProvider>
      </VehicleProvider>
    </DriverProvider>
  );
}

export default App;
