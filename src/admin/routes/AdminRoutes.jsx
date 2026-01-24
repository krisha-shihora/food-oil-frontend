import { Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { AdminLayout } from '../layout/AdminLayout';
import { Login } from '../pages/Login';
import { Dashboard } from '../pages/Dashboard';
import { Products } from '../pages/Products';
import { Blogs } from '../pages/Blogs';
import { Certifications } from '../pages/Certifications';
import { Testimonials } from '../pages/Testimonials';
import { Inquiries } from '../pages/Inquiries';
import { Settings } from '../pages/Settings';

/**
 * AdminRoutes - Admin panel route definitions
 * Handles all admin routes including protected routes
 * Note: These routes are relative to /admin/* from AppRoutes
 */
export const AdminRoutes = () => {
  return (
    <Routes>
      {/* Public admin route - Login */}
      <Route path="login" element={<Login />} />

      {/* Protected admin routes */}
      <Route
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        {/* Redirect /admin to dashboard */}
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        
        {/* Dashboard */}
        <Route path="dashboard" element={<Dashboard />} />
        
        {/* Products */}
        <Route path="products" element={<Products />} />
        
        {/* Blogs */}
        <Route path="blogs" element={<Blogs />} />
        
        {/* Certifications */}
        <Route path="certifications" element={<Certifications />} />
        
        {/* Testimonials */}
        <Route path="testimonials" element={<Testimonials />} />
        
        {/* Inquiries */}
        <Route path="inquiries" element={<Inquiries />} />
        
        {/* Settings */}
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
};
