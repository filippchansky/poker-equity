import { createTheme, CssBaseline, ThemeProvider } from '@mui/material';
import React from 'react';

interface IProps {
  children: React.ReactNode;
}

const Providers: React.FC<IProps> = ({ children }) => {
  const theme = createTheme({
    palette: {
      mode: 'dark',
      // Дополнительные кастомизации
      primary: {
        main: '#3f51b5',
      },
      secondary: {
        main: '#f50057',
      },
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline /> {/* Важно для фона */}
      {children}
    </ThemeProvider>
  );
};
export default Providers;
