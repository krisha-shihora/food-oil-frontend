import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';

/**
 * MainLayout - Wraps all pages with Navbar and Footer
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Page content to render
 */
export const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
};
