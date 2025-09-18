import React from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: 'Personal Injury',
      description: 'Comprehensive representation for accident victims and their families.',
      features: ['Car Accidents', 'Medical Malpractice', 'Slip & Fall', 'Workplace Injuries']
    },
    {
      title: 'Criminal Defense',
      description: 'Aggressive defense strategies to protect your rights and freedom.',
      features: ['DUI/DWI', 'Drug Crimes', 'Violent Crimes', 'White Collar']
    },
    {
      title: 'Family Law',
      description: 'Compassionate guidance through life\'s most challenging transitions.',
      features: ['Divorce', 'Child Custody', 'Adoption', 'Domestic Violence']
    },
    {
      title: 'Business Law',
      description: 'Strategic legal counsel to help your business thrive and grow.',
      features: ['Contract Law', 'Employment', 'Intellectual Property', 'Litigation']
    },
    {
      title: 'Real Estate',
      description: 'Expert guidance for all your property and real estate needs.',
      features: ['Transactions', 'Disputes', 'Zoning', 'Development']
    },
    {
      title: 'Estate Planning',
      description: 'Protect your legacy and secure your family\'s future.',
      features: ['Wills & Trusts', 'Probate', 'Elder Law', 'Asset Protection']
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Practice Areas</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We provide comprehensive legal services across multiple practice areas, ensuring you get the expert representation you deserve.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow group">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-6">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm text-gray-700">
                    <CheckCircle className="h-4 w-4 text-blue-600 mr-2" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="mt-6 text-blue-600 font-semibold hover:text-blue-800 transition-colors flex items-center">
                Learn More
                <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;