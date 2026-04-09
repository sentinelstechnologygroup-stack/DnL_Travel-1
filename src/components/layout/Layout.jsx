import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const HERO_ROUTES = new Set([
  '/',
  '/about',
  '/faq',
  '/travel-styles',
  '/cruises',
  '/caribbean',
  '/europe',
  '/group-travel',
  '/honeymoons',
  '/cruise-planning',
  '/caribbean-all-inclusive',
  '/honeymoon-travel',
  '/group-travel-planning',
]);

export default function Layout() {
  const location = useLocation();
  const hasHero = HERO_ROUTES.has(location.pathname);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-background text-foreground">
      <Header />
      <main className={hasHero ? 'w-full' : 'w-full pt-20'}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}