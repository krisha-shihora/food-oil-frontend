import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Award, Shield, Leaf, Users, Loader2 } from 'lucide-react';
import { getFeaturedProducts } from '../services/product.api.js';
import { getRandomTestimonials } from '../data/testimonials'; // Keep static for now as backend requires admin auth
import { Button } from '../components/common/Button';
import { SectionHeader } from '../components/common/SectionHeader';

/**
 * Home - Landing page with hero, featured products, trust sections, and CTA
 * Conversion-focused layout with professional food-industry design
 */
export const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Get random testimonials (static for now)
  const featuredTestimonials = getRandomTestimonials(3);

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        setLoading(true);
        const products = await getFeaturedProducts();
        setFeaturedProducts(products.slice(0, 3)); // Get first 3 featured products
      } catch (error) {
        if (import.meta.env.DEV) {
          console.error('Error fetching featured products:', error);
        }
        // Fallback to empty array on error
        setFeaturedProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedProducts();
  }, []);

  // Why choose us features
  const whyChooseUs = [
    {
      icon: <Leaf className="w-8 h-8" />,
      title: '100% Natural & Organic',
      description: 'All our oils are cold-pressed and extracted using traditional methods, preserving natural nutrients and flavors.',
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Premium Quality',
      description: 'We source only the finest ingredients from trusted suppliers worldwide, ensuring exceptional quality in every bottle.',
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Certified & Tested',
      description: 'All products undergo rigorous quality testing and hold multiple certifications including organic, non-GMO, and food safety standards.',
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Trusted by Professionals',
      description: 'Restaurants, chefs, and nutritionists worldwide trust our oils for their quality, consistency, and exceptional flavor.',
    },
  ];

  // Certifications
  const certifications = [
    { name: 'USDA Organic', icon: '🌿' },
    { name: 'Non-GMO Project', icon: '✅' },
    { name: 'ISO 22000', icon: '🏆' },
    { name: 'HACCP Certified', icon: '✓' },
    { name: 'Fair Trade', icon: '🤝' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#eee8ef] via-white to-[#afc3ce] py-12 md:py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Premium Quality Oils for
              <span className="text-[#008fc4]"> Health & Wellness</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
              Discover our collection of cold-pressed, organic oils sourced from the finest ingredients worldwide. 
              Trusted by chefs, nutritionists, and health-conscious families.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/products">
                <Button variant="primary" className="w-full sm:w-auto">
                  Explore Products
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/bulk-order">
                <Button variant="secondary" className="w-full sm:w-auto">
                  Bulk Order
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Featured Products"
            subtitle="Discover our most popular premium oils, carefully selected for their exceptional quality and health benefits"
          />
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <Loader2 className="w-8 h-8 text-[#008fc4] animate-spin" />
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {featuredProducts.map((product) => (
                  <div
                    key={product.slug}
                    className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100"
                  >
                    <div className="w-full h-48 bg-[#eee8ef] overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          const parent = e.target.parentElement;
                          if (parent && !parent.querySelector('.image-placeholder')) {
                            const placeholder = document.createElement('div');
                            placeholder.className = 'image-placeholder w-full h-full flex items-center justify-center bg-gradient-to-br from-[#afc3ce] to-[#008fc4] text-gray-700 font-semibold text-sm p-4 text-center';
                            placeholder.textContent = product.name;
                            parent.appendChild(placeholder);
                          }
                        }}
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-[#e0a503] font-semibold">
                          From {product.packSizes && product.packSizes.length > 0 ? product.packSizes[0]?.price : 'N/A'}
                        </span>
                        <Link
                          to={`/products/${product.slug}`}
                          className="text-[#008fc4] hover:text-[#007aa3] font-medium text-sm flex items-center gap-1"
                        >
                          View Details
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {featuredProducts.length > 0 && (
                <div className="text-center mt-10">
                  <Link to="/products">
                    <Button variant="primary">
                      View All Products
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </Link>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-12 md:py-16 lg:py-20 bg-gradient-to-b from-white to-[#eee8ef]">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Why Choose Us"
            subtitle="We're committed to delivering the highest quality oils with uncompromising standards"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {whyChooseUs.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 text-center"
              >
                <div className="text-[#008fc4] mb-4 flex justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Trust Badges Section */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Certifications & Quality Assurance"
            subtitle="Our commitment to quality is backed by industry-leading certifications and rigorous testing"
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8 max-w-4xl mx-auto">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-[#eee8ef] to-[#afc3ce] p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 text-center border border-[#eee8ef]"
              >
                <div className="text-4xl mb-3">{cert.icon}</div>
                <h4 className="text-sm md:text-base font-semibold text-gray-800">{cert.name}</h4>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/quality">
              <Button variant="secondary">
                Learn More About Our Quality Standards
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-12 md:py-16 lg:py-20 bg-gradient-to-b from-[#eee8ef] to-white">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="What Our Customers Say"
            subtitle="Trusted by restaurants, chefs, and health professionals worldwide"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {featuredTestimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 border-l-4 border-[#008fc4]"
              >
                <div className="flex items-start mb-4">
                  <CheckCircle className="w-6 h-6 text-[#008fc4] flex-shrink-0 mt-1" />
                  <p className="text-gray-700 text-sm ml-2 italic">
                    "{testimonial.message}"
                  </p>
                </div>
                <div className="border-t border-gray-200 pt-4">
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call-to-Action Section */}
      <section className="py-12 md:py-16 lg:py-20 bg-gradient-to-r from-[#1b2666] to-[#008fc4] text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Ready to Experience Premium Quality?
            </h2>
            <p className="text-lg md:text-xl mb-8 text-white">
              Join thousands of satisfied customers who trust us for their cooking and wellness needs. 
              Start your journey to better health today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/products">
                <button className="inline-flex items-center justify-center px-6 py-3 md:px-8 md:py-3 text-sm md:text-base font-semibold rounded-lg transition-all duration-200 bg-white text-[#1b2666] hover:bg-[#eee8ef] border-2 border-[#1b2666] shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#1b2666] focus:ring-offset-2">
                  Shop Now
                  <ArrowRight className="ml-2 w-5 h-5" />
                </button>
              </Link>
              <Link to="/contact">
                <button className="inline-flex items-center justify-center px-6 py-3 md:px-8 md:py-3 text-sm md:text-base font-semibold rounded-lg transition-all duration-200 bg-[#008fc4] text-white hover:bg-[#007aa3] border-2 border-white shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#008fc4] focus:ring-offset-2">
                  Contact Us
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
