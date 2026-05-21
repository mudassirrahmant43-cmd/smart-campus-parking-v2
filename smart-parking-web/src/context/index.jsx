import { AuthProvider } from './AuthContext';
import { ParkingProvider } from './ParkingContext';
import { InfrastructureProvider } from './InfrastructureContext';
import { NotificationProvider } from './NotificationContext';
import { ThemeProvider } from './ThemeContext';
import { CameraProvider } from './CameraContext';

export const AppProviders = ({ children }) => {
  return (
    <ThemeProvider>
      <NotificationProvider>
        <AuthProvider>
          <ParkingProvider>
            <InfrastructureProvider>
              <CameraProvider>
                {children}
              </CameraProvider>
            </InfrastructureProvider>
          </ParkingProvider>
        </AuthProvider>
      </NotificationProvider>
    </ThemeProvider>
  );
};
