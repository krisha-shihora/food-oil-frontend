import { Routes, Route } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import { Home } from '../pages/Home';
import { Products } from '../pages/Products';
import { ProductDetails } from '../pages/ProductDetails';
import { Blogs } from '../pages/Blogs';
import { BlogDetails } from '../pages/BlogDetails';
import { Quality } from '../pages/Quality';
import { BulkOrder } from '../pages/BulkOrder';
import { Contact } from '../pages/Contact';
import { About } from '../pages/About';
import { NotFound } from '../pages/NotFound';
import { AdminRoutes } from '../admin/routes/AdminRoutes';

/**
 * AppRoutes - Defines all application routes
 * Includes both public routes and admin routes
 */
export const AppRoutes = () => {
  return (
    <Routes>
      {/* Admin routes (separate layout, handled in AdminRoutes) - Must be before catch-all */}
      <Route path="/admin/*" element={<AdminRoutes />} />

      {/* Public routes with MainLayout */}
      <Route
        path="/*"
        element={
          <MainLayout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/:slug" element={<ProductDetails />} />
              <Route path="/blogs" element={<Blogs />} />
              <Route path="/blogs/:slug" element={<BlogDetails />} />
              <Route path="/quality" element={<Quality />} />
              <Route path="/bulk-order" element={<BulkOrder />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/about" element={<About />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </MainLayout>
        }
      />
    </Routes>
  );
};
