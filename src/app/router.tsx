import { Navigate, Route, Routes, useParams } from 'react-router-dom';
import { AppShell } from '../components/AppShell/AppShell';
import { isValidLocale } from '../data/locales';
import { AboutPage } from '../pages/AboutPage';
import { HomePage } from '../pages/HomePage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { VersePage } from '../pages/VersePage';
import type { LocaleId } from '../types/locale';

function LocalizedLayout({ page }: { page: 'home' | 'verse' | 'about' | 'not_found' }) {
  const { locale } = useParams<{ locale: string }>();

  if (!isValidLocale(locale)) {
    return (
      <AppShell locale="ar">
        <NotFoundPage locale="ar" />
      </AppShell>
    );
  }

  const validLocale: LocaleId = locale;

  return (
    <AppShell locale={validLocale}>
      {page === 'home' && <HomePage locale={validLocale} />}
      {page === 'verse' && <VersePage locale={validLocale} />}
      {page === 'about' && <AboutPage locale={validLocale} />}
      {page === 'not_found' && <NotFoundPage locale={validLocale} />}
    </AppShell>
  );
}

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/ar" replace />} />
      <Route path="/:locale" element={<LocalizedLayout page="home" />} />
      <Route path="/:locale/quran/1/:ayah" element={<LocalizedLayout page="verse" />} />
      <Route path="/:locale/about" element={<LocalizedLayout page="about" />} />
      <Route path="/:locale/*" element={<LocalizedLayout page="not_found" />} />
    </Routes>
  );
}
