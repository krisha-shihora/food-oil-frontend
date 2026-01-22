import { useState, useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, Package, Loader2 } from 'lucide-react';
import { getProductBySlug } from '../services/product.api.js';
import { Button } from '../components/common/Button';

/**
 * ProductDetails - Individual product detail page
 * Shows complete product information including image, description, benefits, usage, nutrition, and pack sizes
 */
export const ProductDetails = () => {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getProductBySlug(slug);
        setProduct(data);
      } catch (err) {
        setError(err.message || 'Failed to load product');
        if (import.meta.env.DEV) {
          console.error('Error fetching product:', err);
        }
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchProduct();
    }
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white py-8 md:py-12 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 text-amber-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading product...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return <Navigate to="/products" replace />;
  }

  return (
    <div className="min-h-screen bg-white py-8 md:py-12">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <Link
          to="/products"
          className="inline-flex items-center text-gray-600 hover:text-amber-600 mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Products
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 mb-12">
          {/* Product Image */}
          <div className="w-full">
            <div className="bg-amber-50 rounded-lg overflow-hidden shadow-lg">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-auto object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                  const parent = e.target.parentElement;
                  if (parent && !parent.querySelector('.image-placeholder')) {
                    const placeholder = document.createElement('div');
                    placeholder.className = 'image-placeholder w-full h-full min-h-[400px] flex items-center justify-center bg-gradient-to-br from-amber-200 to-emerald-200 text-gray-700 font-semibold text-lg p-8 text-center';
                    placeholder.textContent = product.name;
                    parent.appendChild(placeholder);
                  }
                }}
              />
            </div>
          </div>

          {/* Product Info */}
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {product.name}
            </h1>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              {product.description}
            </p>

            {/* Starting Price */}
            <div className="mb-6">
              <p className="text-sm text-gray-600 mb-2">Starting from</p>
              <p className="text-3xl font-bold text-amber-600">
                {product.packSizes[0]?.price || 'N/A'}
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button variant="primary" className="flex items-center justify-center">
                <ShoppingCart className="w-5 h-5 mr-2" />
                Add to Cart
              </Button>
              <Link to="/bulk-order">
                <Button variant="secondary" className="w-full sm:w-auto flex items-center justify-center">
                  <Package className="w-5 h-5 mr-2" />
                  Bulk Order
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Benefits Section */}
        {product.benefits && product.benefits.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Health Benefits</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {product.benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-4 bg-emerald-50 rounded-lg border border-emerald-100"
              >
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-600 flex items-center justify-center mt-0.5">
                  <span className="text-white text-xs font-bold">✓</span>
                </div>
                <p className="text-gray-700">{benefit}</p>
              </div>
              ))}
            </div>
          </section>
        )}

        {/* Usage Section */}
        {product.usage && product.usage.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">How to Use</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {product.usage.map((use, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-4 bg-amber-50 rounded-lg border border-amber-100"
              >
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-amber-600 flex items-center justify-center mt-0.5">
                  <span className="text-white text-xs font-bold">{index + 1}</span>
                </div>
                <p className="text-gray-700">{use}</p>
              </div>
              ))}
            </div>
          </section>
        )}

        {/* Nutrition Table Section */}
        {product.nutrition && product.nutrition.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Nutritional Information</h2>
            <div className="bg-gray-50 rounded-lg overflow-hidden border border-gray-200">
              <table className="w-full">
                <thead className="bg-amber-600 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold">Nutrient</th>
                    <th className="px-6 py-4 text-left font-semibold">Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {product.nutrition.map((item, index) => (
                  <tr
                    key={index}
                    className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                  >
                    <td className="px-6 py-4 font-medium text-gray-900">{item.label}</td>
                    <td className="px-6 py-4 text-gray-700">{item.value}</td>
                  </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Pack Sizes Section */}
        {product.packSizes && product.packSizes.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Available Sizes</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {product.packSizes.map((pack, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-amber-50 to-emerald-50 p-6 rounded-lg border-2 border-amber-200 hover:border-amber-400 transition-colors text-center"
              >
                <div className="mb-3">
                  <Package className="w-8 h-8 mx-auto text-amber-600 mb-2" />
                  <p className="font-semibold text-gray-900 text-lg mb-2">{pack.size}</p>
                </div>
                <p className="text-2xl font-bold text-amber-600 mb-4">{pack.price}</p>
                <Button variant="primary" className="w-full text-sm py-2">
                  Select Size
                </Button>
              </div>
              ))}
            </div>
          </section>
        )}

        {/* Bottom CTA Section */}
        <section className="bg-gradient-to-r from-amber-600 to-emerald-700 rounded-lg p-8 md:p-12 text-white text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to Order?
          </h2>
          <p className="text-lg mb-6 text-amber-50">
            Contact us for bulk orders or wholesale pricing
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button variant="primary" className="bg-white text-amber-600 hover:bg-amber-50">
                Contact Us
              </Button>
            </Link>
            <Link to="/bulk-order">
              <Button variant="secondary" className="bg-emerald-800 hover:bg-emerald-900 border-2 border-white">
                Bulk Order
              </Button>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};
