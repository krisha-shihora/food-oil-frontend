import { Shield, CheckCircle, FileCheck, Microscope, Users, Award } from 'lucide-react';
import { CertificationBadge } from '../components/trust/CertificationBadge';
import { SectionHeader } from '../components/common/SectionHeader';

/**
 * Quality - Quality & Certifications page
 * Trust-focused page showcasing certifications, quality assurance, and compliance
 */
export const Quality = () => {
  const certifications = [
    {
      name: 'FSSAI Certified',
      description:
        'Licensed and certified by the Food Safety and Standards Authority of India. Our license number FSSAI-123456789 ensures all our products meet the highest food safety standards.',
      iconEmoji: '🏛️',
    },
    {
      name: 'ISO 22000:2018',
      description:
        'Certified under ISO 22000:2018 Food Safety Management System. This international standard ensures we maintain the highest levels of food safety throughout our supply chain.',
      iconEmoji: '🏆',
    },
    {
      name: 'HACCP Certified',
      description:
        'Hazard Analysis and Critical Control Points (HACCP) certified, ensuring systematic preventive approach to food safety from biological, chemical, and physical hazards.',
      iconEmoji: '✅',
    },
    {
      name: 'USDA Organic',
      description:
        'Certified organic by the United States Department of Agriculture. All our organic products are grown and processed according to federal guidelines addressing soil quality, pest control, and additives.',
      iconEmoji: '🌿',
    },
    {
      name: 'Non-GMO Project Verified',
      description:
        'Verified by the Non-GMO Project, the most trusted third-party verification for non-GMO food and products in North America.',
      iconEmoji: '✅',
    },
    {
      name: 'Fair Trade Certified',
      description:
        'Fair Trade certification ensures ethical sourcing, fair wages for farmers, and sustainable farming practices that protect the environment.',
      iconEmoji: '🤝',
    },
  ];

  const qualityProcess = [
    {
      icon: <FileCheck className="w-6 h-6" />,
      title: 'Supplier Verification',
      description:
        'We carefully vet all suppliers, ensuring they meet our strict quality standards. Every supplier undergoes comprehensive audits before partnership.',
    },
    {
      icon: <Microscope className="w-6 h-6" />,
      title: 'Laboratory Testing',
      description:
        'Every batch undergoes rigorous laboratory testing for purity, quality, and safety. We test for contaminants, nutritional content, and authenticity.',
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Quality Control',
      description:
        'Our quality control team inspects products at every stage of production, from raw materials to final packaging, ensuring consistency and excellence.',
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: 'Documentation & Traceability',
      description:
        'Complete documentation and traceability systems allow us to track every product from source to shelf, ensuring full transparency and accountability.',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Trained Staff',
      description:
        'Our team undergoes regular training in food safety protocols, quality standards, and best practices to maintain the highest levels of excellence.',
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: 'Continuous Improvement',
      description:
        'We continuously review and improve our processes, staying updated with the latest industry standards and implementing best practices.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-amber-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-amber-600 to-emerald-700 text-white py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Quality & Trust Assurance
            </h1>
            <p className="text-lg md:text-xl text-amber-50">
              Our commitment to excellence is backed by industry-leading certifications
              and rigorous quality assurance processes
            </p>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-12 md:py-16 lg:py-20">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Our Certifications"
            subtitle="We hold multiple certifications and licenses that demonstrate our commitment to quality, safety, and ethical practices"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {certifications.map((cert, index) => (
              <CertificationBadge
                key={index}
                name={cert.name}
                description={cert.description}
                iconEmoji={cert.iconEmoji}
              />
            ))}
          </div>
        </div>
      </section>

      {/* FSSAI Information Section */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-amber-50 to-emerald-50 rounded-lg p-8 md:p-12 border-2 border-amber-200">
              <div className="flex items-center gap-4 mb-6">
                <div className="text-5xl">🏛️</div>
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                    FSSAI Certification
                  </h2>
                  <p className="text-gray-700 font-semibold">
                    License Number: <span className="text-amber-600">FSSAI-123456789</span>
                  </p>
                </div>
              </div>
              <div className="space-y-4 text-gray-700">
                <p>
                  We are proud to be licensed and certified by the Food Safety and Standards
                  Authority of India (FSSAI). This certification ensures that all our products
                  comply with the food safety and standards regulations set by the Government of India.
                </p>
                <p>
                  Our FSSAI license covers the manufacturing, processing, packaging, and distribution
                  of all our oil products. This certification demonstrates our commitment to:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Maintaining the highest food safety standards</li>
                  <li>Compliance with all regulatory requirements</li>
                  <li>Regular inspections and quality audits</li>
                  <li>Transparent labeling and packaging</li>
                  <li>Safe handling and storage practices</li>
                </ul>
                <p className="pt-4 border-t border-amber-200">
                  All our products are manufactured in FSSAI-approved facilities and undergo
                  regular quality checks to ensure compliance with food safety standards.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ISO & HACCP Section */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="International Standards"
            subtitle="Our commitment to global quality standards"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* ISO 22000 */}
            <div className="bg-white rounded-lg p-8 shadow-md border-2 border-amber-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="text-4xl">🏆</div>
                <h3 className="text-2xl font-bold text-gray-900">ISO 22000:2018</h3>
              </div>
              <p className="text-gray-700 mb-4">
                ISO 22000:2018 is an international standard that specifies requirements for
                a food safety management system. Our certification demonstrates:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>Systematic approach to food safety</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>Risk-based food safety management</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>Continuous improvement processes</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>Compliance with international standards</span>
                </li>
              </ul>
            </div>

            {/* HACCP */}
            <div className="bg-white rounded-lg p-8 shadow-md border-2 border-amber-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="text-4xl">✅</div>
                <h3 className="text-2xl font-bold text-gray-900">HACCP Certified</h3>
              </div>
              <p className="text-gray-700 mb-4">
                Hazard Analysis and Critical Control Points (HACCP) is a systematic preventive
                approach to food safety. Our HACCP certification ensures:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>Identification and control of hazards</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>Critical control point monitoring</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>Preventive food safety measures</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>Documented safety procedures</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Assurance Process Section */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Our Quality Assurance Process"
            subtitle="A comprehensive approach to ensuring excellence at every step"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
            {qualityProcess.map((process, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-amber-50 to-emerald-50 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 border border-amber-100"
              >
                <div className="text-amber-600 mb-4">{process.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{process.title}</h3>
                <p className="text-gray-700 text-sm leading-relaxed">{process.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Statement Section */}
      <section className="py-12 md:py-16 bg-gradient-to-r from-amber-600 to-emerald-700 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Shield className="w-16 h-16 mx-auto mb-6 text-amber-200" />
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Your Trust is Our Priority
            </h2>
            <p className="text-lg md:text-xl text-amber-50 mb-8 leading-relaxed">
              We understand that quality and safety are non-negotiable when it comes to food products.
              That's why we go above and beyond industry standards to ensure every bottle meets our
              rigorous quality criteria. From sourcing to packaging, we maintain the highest levels
              of excellence and transparency.
            </p>
            <p className="text-lg text-amber-100">
              When you choose our products, you're choosing quality you can trust.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
