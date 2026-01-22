import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/**
 * ProductCard - Reusable product card component for product listings
 * Displays product image, name, description, price, and link to details
 * 
 * @param {Object} props - Component props
 * @param {string} props.slug - Product slug for routing
 * @param {string} props.name - Product name
 * @param {string} props.image - Product image URL
 * @param {string} props.description - Product description
 * @param {Array} props.packSizes - Array of pack sizes with prices
 */
export const ProductCard = ({ slug, name, image, description, packSizes }) => {
  const startingPrice = packSizes && packSizes.length > 0 ? packSizes[0].price : 'N/A';

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 group">
      <Link to={`/products/${slug}`} className="block">
        <div className="w-full h-48 bg-amber-100 overflow-hidden">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.target.style.display = 'none';
              const parent = e.target.parentElement;
              if (parent && !parent.querySelector('.image-placeholder')) {
                const placeholder = document.createElement('div');
                placeholder.className = 'image-placeholder w-full h-full flex items-center justify-center bg-gradient-to-br from-amber-200 to-emerald-200 text-gray-700 font-semibold text-sm p-4 text-center';
                placeholder.textContent = name;
                parent.appendChild(placeholder);
              }
            }}
          />
        </div>
        <div className="p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-amber-600 transition-colors">
            {name}
          </h3>
          <p className="text-gray-600 text-sm mb-4 line-clamp-2 min-h-[2.5rem]">
            {description}
          </p>
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <span className="text-amber-600 font-semibold text-lg">
              From {startingPrice}
            </span>
            <span className="text-emerald-700 hover:text-emerald-800 font-medium text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
              View Details
              <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
};
