import { Heart, Target, Leaf, Award, Users, Globe } from 'lucide-react';
import { SectionHeader } from '../components/common/SectionHeader';

/**
 * About - About page with company story, vision & mission, and manufacturing philosophy
 */
export const About = () => {
  const values = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Passion for Quality',
      description:
        'We are driven by an unwavering commitment to delivering the finest quality oils to our customers.',
    },
    {
      icon: <Leaf className="w-8 h-8" />,
      title: 'Sustainability',
      description:
        'We source our products responsibly, supporting sustainable farming practices and environmental conservation.',
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Excellence',
      description:
        'Every product undergoes rigorous quality testing to ensure it meets our high standards of excellence.',
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Customer Focus',
      description:
        'Our customers are at the heart of everything we do. We build lasting relationships based on trust and satisfaction.',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-amber-600 to-emerald-700 text-white py-12 md:py-16 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              About Our Company
            </h1>
            <p className="text-lg md:text-xl text-amber-50 leading-relaxed">
              Dedicated to bringing you the finest quality oils from around the world, 
              with a commitment to excellence, sustainability, and your health.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story Section */}
      <section className="py-12 md:py-16 lg:py-20 bg-gradient-to-b from-white to-amber-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <SectionHeader
              title="Our Story"
              subtitle="A journey of passion, quality, and dedication to bringing you the best"
            />
            <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 border border-gray-200">
              <div className="prose max-w-none">
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  Founded with a vision to make premium quality oils accessible to everyone, 
                  our company has grown from a small family business into a trusted name in 
                  the oil industry. What started as a passion for natural, healthy products 
                  has evolved into a comprehensive range of premium oils sourced from the finest 
                  producers worldwide.
                </p>
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  Our journey began when we discovered the remarkable health benefits and 
                  culinary excellence of high-quality oils. We realized that many people 
                  were missing out on these benefits due to limited access to authentic, 
                  premium products. This inspired us to create a company that would bridge 
                  this gap.
                </p>
                <p className="text-gray-700 text-lg leading-relaxed">
                  Today, we work directly with farmers and producers across the globe, 
                  ensuring that every bottle we deliver meets our strict quality standards. 
                  From the Mediterranean olive groves to tropical coconut plantations, we 
                  carefully select and source only the finest oils, preserving their natural 
                  goodness through traditional cold-pressing methods.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Our Vision & Mission"
            subtitle="Guiding principles that drive everything we do"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto">
            {/* Vision */}
            <div className="bg-gradient-to-br from-amber-50 to-emerald-50 rounded-lg p-8 md:p-10 shadow-lg border-2 border-amber-200">
              <div className="flex items-center gap-4 mb-6">
                <Target className="w-12 h-12 text-amber-600" />
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Our Vision</h2>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">
                To become the world's most trusted source for premium quality oils, 
                empowering individuals and businesses to lead healthier, more flavorful lives 
                through the power of nature's finest ingredients.
              </p>
            </div>

            {/* Mission */}
            <div className="bg-gradient-to-br from-emerald-50 to-amber-50 rounded-lg p-8 md:p-10 shadow-lg border-2 border-emerald-200">
              <div className="flex items-center gap-4 mb-6">
                <Globe className="w-12 h-12 text-emerald-600" />
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Our Mission</h2>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">
                To provide our customers with the highest quality oils through sustainable 
                sourcing, rigorous quality control, and exceptional customer service. We are 
                committed to promoting health, wellness, and culinary excellence while 
                supporting the communities and environments from which our products originate.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Manufacturing Philosophy Section */}
      <section className="py-12 md:py-16 lg:py-20 bg-gradient-to-b from-amber-50 to-white">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Our Manufacturing Philosophy"
            subtitle="Quality, tradition, and innovation in every bottle"
          />
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 border border-gray-200">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                    <Leaf className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Natural & Pure</h3>
                    <p className="text-gray-700 leading-relaxed">
                      We believe in preserving the natural goodness of oils. Our products are 
                      cold-pressed using traditional methods that retain essential nutrients, 
                      antioxidants, and flavors. No chemicals, no additives, just pure, 
                      natural oils as nature intended.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                    <Award className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Quality First</h3>
                    <p className="text-gray-700 leading-relaxed">
                      Every batch undergoes rigorous quality testing in our state-of-the-art 
                      laboratories. We test for purity, nutritional content, and authenticity 
                      to ensure that every product meets our exacting standards before it 
                      reaches you.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Ethical Sourcing</h3>
                    <p className="text-gray-700 leading-relaxed">
                      We work directly with farmers and producers, ensuring fair trade practices 
                      and supporting sustainable agriculture. Our partnerships are built on 
                      mutual respect, fair compensation, and shared commitment to quality and 
                      environmental stewardship.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                    <Heart className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Continuous Improvement</h3>
                    <p className="text-gray-700 leading-relaxed">
                      We continuously invest in research and development, staying at the 
                      forefront of food science and manufacturing technology. Our commitment 
                      to innovation ensures we can deliver even better products while 
                      maintaining our traditional values.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Our Core Values"
            subtitle="The principles that guide our daily operations"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-amber-50 to-emerald-50 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 border border-amber-100 text-center"
              >
                <div className="text-amber-600 mb-4 flex justify-center">{value.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-700 text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-16 bg-gradient-to-r from-amber-600 to-emerald-700 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Experience the Difference
            </h2>
            <p className="text-lg md:text-xl text-amber-50 mb-8">
              Discover our premium collection of oils and taste the quality that sets us apart
            </p>
            <a
              href="/products"
              className="inline-block px-8 py-3 bg-white text-amber-600 rounded-lg hover:bg-amber-50 transition-colors font-semibold text-lg"
            >
              Explore Our Products
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
