import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { Button } from '../components/common/Button';
import { SectionHeader } from '../components/common/SectionHeader';

/**
 * Contact - Contact page with address, phone/email, Google map placeholder, and contact form
 */
export const Contact = () => {
  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Address',
      content: '123 Oil Street, Industrial District',
      subContent: 'City, State 12345, Country',
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Phone',
      content: '+1 (234) 567-890',
      subContent: 'Mon-Fri: 9 AM - 6 PM',
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email',
      content: 'info@oilbusiness.com',
      subContent: 'We respond within 24 hours',
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Business Hours',
      content: 'Monday - Friday: 9:00 AM - 6:00 PM',
      subContent: 'Saturday: 10:00 AM - 2:00 PM',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-amber-600 to-emerald-700 text-white py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Get in Touch</h1>
            <p className="text-lg md:text-xl text-amber-50">
              We'd love to hear from you. Reach out to us with any questions, 
              feedback, or inquiries.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="py-12 md:py-16 bg-gradient-to-b from-white to-amber-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 max-w-6xl mx-auto">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100 text-center"
              >
                <div className="text-amber-600 mb-4 flex justify-center">{info.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{info.title}</h3>
                <p className="text-gray-700 text-sm mb-1">{info.content}</p>
                <p className="text-gray-600 text-xs">{info.subContent}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map and Form Section */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto">
            {/* Google Map Placeholder */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                Find Us
              </h2>
              <div className="bg-gray-200 rounded-lg overflow-hidden shadow-lg h-96 border-2 border-gray-300">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.184132576!2d-73.98811768459398!3d40.75889597932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae4e8!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Company Location Map"
                />
                <div className="bg-white p-4 border-t border-gray-300">
                  <p className="text-sm text-gray-600 text-center">
                    <MapPin className="w-4 h-4 inline mr-1" />
                    123 Oil Street, Industrial District, City, State 12345
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                Send Us a Message
              </h2>
              <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 border border-gray-200">
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="first-name" className="block text-sm font-semibold text-gray-700 mb-2">
                        First Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="first-name"
                        name="first-name"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-colors"
                        placeholder="John"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="last-name" className="block text-sm font-semibold text-gray-700 mb-2">
                        Last Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="last-name"
                        name="last-name"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-colors"
                        placeholder="Doe"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-colors"
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-colors"
                      placeholder="+1 (234) 567-8900"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">
                      Subject <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-colors"
                      required
                    >
                      <option value="">Select a subject</option>
                      <option value="general">General Inquiry</option>
                      <option value="product">Product Information</option>
                      <option value="bulk">Bulk Order Inquiry</option>
                      <option value="support">Customer Support</option>
                      <option value="partnership">Partnership Opportunity</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="5"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-colors resize-none"
                      placeholder="Please share your questions, feedback, or inquiries..."
                      required
                    />
                  </div>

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
                      <Send className="w-5 h-5 mr-2" />
                      Send Message
                    </Button>
                    <p className="text-sm text-gray-600 mt-4">
                      <span className="text-red-500">*</span> Required fields. We'll respond within 24 hours.
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Contact Section */}
      <section className="py-12 md:py-16 bg-gradient-to-b from-amber-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <SectionHeader
              title="Other Ways to Reach Us"
              subtitle="Choose the method that works best for you"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              <div className="bg-white p-6 rounded-lg shadow-md text-center border border-gray-100">
                <Phone className="w-8 h-8 mx-auto mb-4 text-amber-600" />
                <h3 className="font-bold text-gray-900 mb-2">Call Us</h3>
                <a href="tel:+1234567890" className="text-amber-600 hover:text-amber-700 transition-colors">
                  +1 (234) 567-890
                </a>
                <p className="text-sm text-gray-600 mt-2">Available during business hours</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md text-center border border-gray-100">
                <Mail className="w-8 h-8 mx-auto mb-4 text-amber-600" />
                <h3 className="font-bold text-gray-900 mb-2">Email Us</h3>
                <a href="mailto:info@oilbusiness.com" className="text-amber-600 hover:text-amber-700 transition-colors">
                  info@oilbusiness.com
                </a>
                <p className="text-sm text-gray-600 mt-2">We respond within 24 hours</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md text-center border border-gray-100">
                <MapPin className="w-8 h-8 mx-auto mb-4 text-amber-600" />
                <h3 className="font-bold text-gray-900 mb-2">Visit Us</h3>
                <p className="text-gray-700 text-sm">
                  123 Oil Street<br />
                  Industrial District<br />
                  City, State 12345
                </p>
                <p className="text-sm text-gray-600 mt-2">By appointment only</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
