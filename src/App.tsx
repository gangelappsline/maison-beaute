import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { Layout } from '@/components/layout/Layout';
import { ProtectedRoute } from '@/components/layout/ProtectedRoute';
import { ScrollToTop } from '@/components/ui/ScrollToTop';
import Home from '@/pages/Home';

const Account = lazy(() => import('@/pages/Account'));
const AuthCallback = lazy(() => import('@/pages/AuthCallback'));
const Bookings = lazy(() => import('@/pages/Bookings'));
const CourseDetail = lazy(() => import('@/pages/CourseDetail'));
const Courses = lazy(() => import('@/pages/Courses'));
const ForgotPassword = lazy(() => import('@/pages/ForgotPassword'));
const Login = lazy(() => import('@/pages/Login'));
const NotFound = lazy(() => import('@/pages/NotFound'));
const Register = lazy(() => import('@/pages/Register'));
const Services = lazy(() => import('@/pages/Services'));
const AdminBookings = lazy(() => import('@/pages/admin/AdminBookings'));
const AdminCourses = lazy(() => import('@/pages/admin/AdminCourses'));
const AdminDashboard = lazy(() => import('@/pages/admin/AdminDashboard'));
const AdminServices = lazy(() => import('@/pages/admin/AdminServices'));
const AdminUsers = lazy(() => import('@/pages/admin/AdminUsers'));

function RouteFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-ivory">
      <div className="text-center">
        <img src="/images/logo-mark.webp" alt="" className="mx-auto h-14 w-12 animate-pulse object-contain" />
        <p className="mt-4 text-[9px] font-semibold uppercase tracking-[0.25em] text-gold-dark">Preparando la experiencia</p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="servicios" element={<Services />} />
            <Route path="cursos" element={<Courses />} />
            <Route path="cursos/:courseId" element={<CourseDetail />} />
            <Route element={<ProtectedRoute />}>
              <Route path="reservas" element={<Bookings />} />
              <Route path="cuenta" element={<Account />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Route>

          <Route path="login" element={<Login />} />
          <Route path="registro" element={<Register />} />
          <Route path="recuperar-contraseña" element={<ForgotPassword />} />
          <Route path="auth/callback" element={<AuthCallback />} />

          <Route element={<ProtectedRoute adminOnly />}>
            <Route path="admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="servicios" element={<AdminServices />} />
              <Route path="cursos" element={<AdminCourses />} />
              <Route path="reservas" element={<AdminBookings />} />
              <Route path="usuarios" element={<AdminUsers />} />
            </Route>
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}
