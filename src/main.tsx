import '@fontsource/playpen-sans-arabic/300.css';
import '@fontsource/playpen-sans-arabic/400.css';
import '@fontsource/playpen-sans-arabic/500.css';
import '@fontsource/playpen-sans-arabic/600.css';
import '@fontsource/playpen-sans-arabic/700.css';
import '@fontsource/squada-one/400.css';
import '@fontsource/amiri-quran/400.css';

import './styles/tokens.css';
import './styles/global.css';
import './styles/typography.css';
import './styles/layout.css';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './app/App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
