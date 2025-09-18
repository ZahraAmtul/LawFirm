import React from 'react';
import { Users, Award, Scale, CheckCircle } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: <Users className="h-12 w-12 text-blue-600" />,
      title: 'Expert Team',
      description: 'Our attorneys are recognized leaders in their respective fields with decades of combined experience.'
    },
    {
      icon: <Award className="h-12 w-12 text-blue-600" />,
      title: 'Proven Results',
      description: 'We\'ve successfully handled thousands of cases and recovered millions for our clients.'
    },
    {
      icon: <Scale className="h-12 w-12 text-blue-600" />,
      title: 'Client First',
      description: 'Every decision we make is guided by what\'s best for our clients and their families.'
    }
  ];

  const commitmentPoints = [
    'Personalized attention for every case',
    'Transparent communication throughout',
    'Aggressive advocacy when needed',
    'Compassionate support always'
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About LegalPro</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Founded in 1998, we've built our reputation on delivering exceptional legal services with integrity, dedication, and results that speak for themselves.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {features.map((item, index) => (
            <div key={index} className="text-center bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex justify-center mb-4">{item.icon}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{item.title}</h3>
              <p className="text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Our Commitment</h3>
              <p className="text-lg text-gray-600 mb-6">
                At LegalPro, we understand that legal issues can be overwhelming and stressful. That's why we're committed to providing not just legal expertise, but also the support and guidance you need during difficult times.
              </p>
              <ul className="space-y-3">
                {commitmentPoints.map((point, index) => (
                  <li key={index} className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-blue-600 mr-3" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white p-8 rounded-xl">
              <h4 className="text-2xl font-bold mb-4">By the Numbers</h4>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold">25+</div>
                  <div className="text-blue-200">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold">5000+</div>
                  <div className="text-blue-200">Cases Won</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold">$50M+</div>
                  <div className="text-blue-200">Recovered</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold">95%</div>
                  <div className="text-blue-200">Success Rate</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;