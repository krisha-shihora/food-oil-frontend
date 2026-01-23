import { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { ProductCard } from '../components/common/ProductCard';
import { SectionHeader } from '../components/common/SectionHeader';
import { getProducts } from '../services/product.api.js';

/**
 * Products - Products listing page with grid layout
 * Displays all products using ProductCard component
 */
export const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getProducts();
        setProducts(data);
      } catch (err) {
        setError(err.message || 'Failed to load products');
        if (import.meta.env.DEV) {
          console.error('Error fetching products:', err);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-[#eee8ef] py-8 md:py-12">
      <div className="container mx-auto px-4">
        <SectionHeader
          title="Our Premium Oil Collection"
          subtitle="Discover our complete range of high-quality, cold-pressed oils sourced from the finest ingredients worldwide"
        />
        
        {loading && (
          <div className="flex justify-center items-center py-12">
            <Loader2 className="w-8 h-8 text-[#008fc4] animate-spin" />
            <span className="ml-3 text-gray-600">Loading products...</span>
          </div>
        )}

        {error && (
          <div className="text-center py-12">
            <p className="text-red-600 text-lg mb-2">Error loading products</p>
            <p className="text-gray-600">{error}</p>
          </div>
        )}

        {!loading && !error && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {products.map((product) => (
                <ProductCard
                  key={product.id || product.slug}
                  slug={product.slug}
                  name={product.name}
                  image={product.image}
                  description={product.description}
                  packSizes={product.packSizes || []}
                />
              ))}
            </div>

            {products.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg">No products available at the moment.</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
