import React, { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import { ToastProvider } from './context/ToastContext';
import { ThemeProvider } from './context/ThemeContext';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { authService } from './services/authService';
import { SiteContentProvider } from './context/SiteContentContext';

export default function App() {
  useEffect(() => {
    // Startup session verification: purge stale/revoked tokens against backend /api/auth/me
    authService.verifySession();
  }, []);

  return (
    <ErrorBoundary>
      <ThemeProvider>
        <ToastProvider>
          <SiteContentProvider>
            <BrowserRouter>
              <AppRoutes />
            </BrowserRouter>
          </SiteContentProvider>
        </ToastProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
