import { Building2, DollarSign, Truck, Shield, Users, CheckCircle, Mail, Phone, Building } from 'lucide-react';
import { Button } from '../components/common/Button';
import { SectionHeader } from '../components/common/SectionHeader';

/**
 * BulkOrder - B2B Bulk Order page
 * B2B-focused messaging with bulk purchase benefits, industries served, and enquiry form
 */
export const BulkOrder = () => {
  const bulkBenefits = [
    {
      icon: <DollarSign className="w-8 h-8" />,
      title: 'Competitive Pricing',
      description:
        'Enjoy significant cost savings with volume discounts. The more you order, the better the price per unit.',
    },
    {
      icon: <Truck className="w-8 h-8" />,
      title: 'Dedicated Logistics',
      description:
        'Streamlined shipping and delivery options tailored to your business needs. Reliable supply chain management.',
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Quality Assurance',
      description:
        'Consistent quality across all orders. All products meet our strict quality standards and certifications.',
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Account Management',
      description:
        'Dedicated account manager to handle your orders, answer questions, and ensure smooth business operations.',
    },
    {
      icon: <Building className="w-8 h-8" />,
      title: 'Custom Packaging',
      description:
        'Flexible packaging options including private labeling, custom sizes, and bulk containers to suit your needs.',
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: 'Flexible Terms',
      description:
        'Custom payment terms, credit facilities, and flexible ordering schedules to match your business cycle.',
    },
  ];

  const industriesServed = [
    {
      name: 'Restaurants & Cafes',
      description: 'Premium oils for professional kitchens and culinary establishments',
      icon: '🍽️',
    },
    {
      name: 'Food Manufacturing',
      description: 'Bulk quantities for food production and processing facilities',
      icon: '🏭',
    },
    {
      name: 'Retail & Supermarkets',
      description: 'Wholesale distribution for retail chains and grocery stores',
      icon: '🛒',
    },
    {
      name: 'Hotels & Hospitality',
      description: 'Consistent supply for hotels, resorts, and hospitality businesses',
      icon: '🏨',
    },
    {
      name: 'Catering Services',
      description: 'Reliable bulk supply for event catering and food service companies',
      icon: '🎉',
    },
    {
      name: 'Health & Wellness',
      description: 'Premium oils for health centers, spas, and wellness facilities',
      icon: '💚',
    },
    {
      name: 'Bakery & Confectionery',
      description: 'Specialized oils for bakeries, patisseries, and confectionery businesses',
      icon: '🥖',
    },
    {
      name: 'Export & Distribution',
      description: 'International shipping and distribution partnerships available',
      icon: '🌍',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#1b2666] to-[#008fc4] text-white py-12 md:py-16 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Building2 className="w-16 h-16 mx-auto mb-6 text-[#e0a503]" />
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Bulk Order Solutions for Businesses
            </h1>
            <p className="text-lg md:text-xl text-white mb-8 leading-relaxed">
              Partner with us for premium quality oils at competitive wholesale prices. 
              We serve restaurants, manufacturers, retailers, and businesses of all sizes 
              with reliable supply chain solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#enquiry-form">
                <button className="inline-flex items-center justify-center px-6 py-3 md:px-8 md:py-3 text-sm md:text-base font-semibold rounded-lg transition-all duration-200 bg-white text-[#1b2666] hover:bg-[#eee8ef] border-2 border-[#1b2666] shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#1b2666] focus:ring-offset-2">
                  Request a Quote
                </button>
              </a>
              <a href="#benefits">
                <button className="inline-flex items-center justify-center px-6 py-3 md:px-8 md:py-3 text-sm md:text-base font-semibold rounded-lg transition-all duration-200 bg-[#008fc4] text-white hover:bg-[#007aa3] border-2 border-white shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#008fc4] focus:ring-offset-2">
                  Learn More
                </button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Bulk Purchase Benefits Section */}
      <section id="benefits" className="py-12 md:py-16 lg:py-20 bg-gradient-to-b from-white to-[#eee8ef]">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Why Choose Our Bulk Order Solutions"
            subtitle="Comprehensive benefits designed to support your business growth and operational efficiency"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {bulkBenefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100"
              >
                <div className="text-[#008fc4] mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-700 text-sm leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Served Section */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Industries We Serve"
            subtitle="Trusted by businesses across various sectors for quality, reliability, and service excellence"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {industriesServed.map((industry, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-[#eee8ef] to-[#afc3ce] p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 border border-[#eee8ef] text-center"
              >
                <div className="text-5xl mb-4">{industry.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{industry.name}</h3>
                <p className="text-gray-700 text-sm">{industry.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Minimum Order & Requirements Section */}
      <section className="py-12 md:py-16 bg-[#eee8ef]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 border-2 border-[#afc3ce]">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-center">
                Bulk Order Requirements
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <CheckCircle className="w-6 h-6 text-[#008fc4]" />
                    Minimum Order
                  </h3>
                  <p className="text-gray-700 mb-4">
                    Minimum order quantity: <strong className="text-[#008fc4]">50 units</strong> per product
                  </p>
                  <p className="text-gray-700 text-sm">
                    For orders below minimum quantity, please visit our regular product pages.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Shield className="w-6 h-6 text-[#008fc4]" />
                    Payment Terms
                  </h3>
                  <p className="text-gray-700 mb-4">
                    Flexible payment options including:
                  </p>
                  <ul className="text-gray-700 text-sm space-y-2">
                    <li>• Net 30/60 payment terms (subject to credit approval)</li>
                    <li>• Bank transfer and letter of credit</li>
                    <li>• Custom payment schedules available</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry Form Section */}
      <section id="enquiry-form" className="py-12 md:py-16 lg:py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Request a Bulk Order Quote"
            subtitle="Fill out the form below and our team will contact you within 24 hours with a customized quote"
          />
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 border border-gray-200">
              <form className="space-y-6">
                {/* Company Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="company-name" className="block text-sm font-semibold text-gray-700 mb-2">
                      Company Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="company-name"
                      name="company-name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#008fc4] focus:border-[#008fc4] outline-none transition-colors"
                      placeholder="Your Company Name"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="industry" className="block text-sm font-semibold text-gray-700 mb-2">
                      Industry <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="industry"
                      name="industry"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#008fc4] focus:border-[#008fc4] outline-none transition-colors"
                      required
                    >
                      <option value="">Select Industry</option>
                      <option value="restaurant">Restaurant & Cafe</option>
                      <option value="manufacturing">Food Manufacturing</option>
                      <option value="retail">Retail & Supermarket</option>
                      <option value="hotel">Hotel & Hospitality</option>
                      <option value="catering">Catering Services</option>
                      <option value="wellness">Health & Wellness</option>
                      <option value="bakery">Bakery & Confectionery</option>
                      <option value="export">Export & Distribution</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                {/* Contact Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-semibold text-gray-700 mb-2">
                      Contact Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      name="contact-name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#008fc4] focus:border-[#008fc4] outline-none transition-colors"
                      placeholder="Your Full Name"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#008fc4] focus:border-[#008fc4] outline-none transition-colors"
                      placeholder="your.email@company.com"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#008fc4] focus:border-[#008fc4] outline-none transition-colors"
                      placeholder="+1 (234) 567-8900"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="country" className="block text-sm font-semibold text-gray-700 mb-2">
                      Country <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="country"
                      name="country"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#008fc4] focus:border-[#008fc4] outline-none transition-colors"
                      placeholder="Your Country"
                      required
                    />
                  </div>
                </div>

                {/* Order Details */}
                <div>
                  <label htmlFor="products-interest" className="block text-sm font-semibold text-gray-700 mb-2">
                    Products of Interest <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="products-interest"
                    name="products-interest"
                    rows="3"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#008fc4] focus:border-[#008fc4] outline-none transition-colors"
                    placeholder="List the products you're interested in ordering (e.g., Extra Virgin Olive Oil, Coconut Oil, etc.)"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="quantity" className="block text-sm font-semibold text-gray-700 mb-2">
                    Estimated Monthly Quantity
                  </label>
                  <input
                    type="text"
                    id="quantity"
                    name="quantity"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#008fc4] focus:border-[#008fc4] outline-none transition-colors"
                    placeholder="e.g., 500 units, 1000L, etc."
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                    Additional Requirements or Questions
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#008fc4] focus:border-[#008fc4] outline-none transition-colors"
                    placeholder="Any specific requirements, delivery preferences, or questions you'd like us to address..."
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <Button
                    type="button"
                    variant="primary"
                    className="w-full md:w-auto"
                    onClick={(e) => {
                      e.preventDefault();
                      alert('This is a UI-only form. In a real application, this would submit the form data.');
                    }}
                  >
                    <Mail className="w-5 h-5 mr-2" />
                    Submit Enquiry
                  </Button>
                  <p className="text-sm text-gray-600 mt-4">
                    <span className="text-red-500">*</span> Required fields. We'll respond within 24 hours.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information Section */}
      <section className="py-12 md:py-16 bg-gradient-to-r from-[#1b2666] to-[#008fc4] text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
              Prefer to Speak Directly?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              <div className="text-center">
                <Phone className="w-8 h-8 mx-auto mb-4 text-[#e0a503]" />
                <h3 className="font-semibold mb-2">Phone</h3>
                <a href="tel:+1234567890" className="text-white hover:text-[#e0a503] transition-colors">
                  +1 (234) 567-890
                </a>
              </div>
              <div className="text-center">
                <Mail className="w-8 h-8 mx-auto mb-4 text-[#e0a503]" />
                <h3 className="font-semibold mb-2">Email</h3>
                <a href="mailto:bulk@oilbusiness.com" className="text-white hover:text-[#e0a503] transition-colors">
                  bulk@oilbusiness.com
                </a>
              </div>
              <div className="text-center">
                <Building2 className="w-8 h-8 mx-auto mb-4 text-[#e0a503]" />
                <h3 className="font-semibold mb-2">Business Hours</h3>
                <p className="text-white text-sm">
                  Mon-Fri: 9 AM - 6 PM<br />
                  Sat: 10 AM - 2 PM
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
