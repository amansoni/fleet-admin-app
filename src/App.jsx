
// App.jsx
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import { DriverProvider, VehicleProvider, InspectionProvider, UserProvider, AuthProvider } from './contexts';
import ThemeProvider from './ThemeProvider';

function App() {
  return (
    <ThemeProvider>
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
    </ThemeProvider>
  );
}

export default App;
