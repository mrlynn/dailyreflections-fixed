'use client';

import { ThemeProvider } from "@mui/material/styles";
import { CssBaseline, Box } from "@mui/material";
import { SessionProvider } from 'next-auth/react';
import { SnackbarProvider } from 'notistack';
import { OnboardingProvider } from '@/components/Onboarding/OnboardingProvider';
import GuestSessionProvider from '@/components/GuestSessionProvider';
import PrivacyLockProvider from '@/components/Privacy/PrivacyLockProvider';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { AblyProvider } from '@/lib/ablyContext';
import theme from "@/theme";

export default function Providers({ children }) {
  return (
    <SessionProvider>
      <GuestSessionProvider>
        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            <SnackbarProvider
              maxSnack={3}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right'
              }}
              autoHideDuration={5000}
            >
              <OnboardingProvider>
                <PrivacyLockProvider>
                  <AblyProvider>
                    <Box
                      sx={{
                        minHeight: '100vh',
                        backgroundColor: 'background.default',
                      }}
                    >
                      {children}
                    </Box>
                  </AblyProvider>
                </PrivacyLockProvider>
              </OnboardingProvider>
            </SnackbarProvider>
          </ThemeProvider>
        </LocalizationProvider>
      </GuestSessionProvider>
    </SessionProvider>
  );
}
