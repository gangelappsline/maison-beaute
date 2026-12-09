import { Outlet, useLocation } from 'react-router-dom';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';

export function Layout() {
  const location = useLocation();
  return (
    <div className="min-h-screen bg-ivory">
      <Navbar />
      <main key={location.pathname}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
