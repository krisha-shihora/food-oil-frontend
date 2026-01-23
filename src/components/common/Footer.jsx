import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

/**
 * Footer - Site footer with company info, links, and contact information
 * Uses earthy colors (gold, green, brown) with mobile-first design
 */
export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { path: '/about', label: 'About Us' },
      { path: '/quality', label: 'Quality' },
      { path: '/contact', label: 'Contact' },
    ],
    products: [
      { path: '/products', label: 'All Products' },
      { path: '/bulk-order', label: 'Bulk Order' },
    ],
    resources: [
      { path: '/blogs', label: 'Blogs' },
    ],
  };

  return (
    <footer className="bg-[#1b2666] text-white mt-auto">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <h3 className="text-xl md:text-2xl font-bold text-[#e0a503] mb-4">
              Oil Business
            </h3>
            <p className="text-[#afc3ce] text-sm mb-4">
              Premium quality oils for your health and wellness.
            </p>
            {/* Contact Info */}
            <div className="space-y-2 mt-4">
              <div className="flex items-start gap-2 text-[#afc3ce] text-sm">
                <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                <span>123 Oil Street, City, Country</span>
              </div>
              <div className="flex items-center gap-2 text-[#afc3ce] text-sm">
                <Phone size={16} className="flex-shrink-0" />
                <a href="tel:+1234567890" className="hover:text-[#008fc4] transition-colors">
                  +1 (234) 567-890
                </a>
              </div>
              <div className="flex items-center gap-2 text-[#afc3ce] text-sm">
                <Mail size={16} className="flex-shrink-0" />
                <a href="mailto:info@oilbusiness.com" className="hover:text-[#008fc4] transition-colors">
                  info@oilbusiness.com
                </a>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold text-[#e0a503] mb-4 text-base">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-[#afc3ce] hover:text-[#008fc4] transition-colors text-sm block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products Links */}
          <div>
            <h4 className="font-semibold text-[#e0a503] mb-4 text-base">Products</h4>
            <ul className="space-y-2">
              {footerLinks.products.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-[#afc3ce] hover:text-[#008fc4] transition-colors text-sm block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h4 className="font-semibold text-[#e0a503] mb-4 text-base">Resources</h4>
            <ul className="space-y-2">
              {footerLinks.resources.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-[#afc3ce] hover:text-[#008fc4] transition-colors text-sm block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-[#008fc4] mt-8 pt-6 text-center text-[#afc3ce] text-sm">
          <p>&copy; {currentYear} Oil Business. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
