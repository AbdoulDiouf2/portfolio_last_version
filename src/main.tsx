import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import ReactGA from 'react-ga4';
import './i18n';
import App from './App.tsx';
import { ThemeProvider } from './context/ThemeProvider';
import './index.css';

// Initialisation de Google Analytics
ReactGA.initialize('G-2CGF0BGCGB');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <App />
      </MotionConfig>
    </ThemeProvider>
  </StrictMode>
);
