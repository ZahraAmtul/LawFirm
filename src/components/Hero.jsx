import React from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';

const Hero = ({ scrollToSection }) => {
  return (
      <section id="home" className="pt-16 bg-[url('/src/assets/hero-bg.jpg')] bg-cover bg-center text-white relative ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
              Fighting for Your Rights with
              <span className="block text-blue-300">Proven Results</span>
            </h1>
            <p className="text-xl mb-8 text-blue-100">
              With over 25 years of experience, our dedicated legal team provides exceptional representation across all practice areas. We're here when you need us most.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => scrollToSection('contact')}
                className="bg-white text-blue-900 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors flex items-center justify-center"
              >
                Free Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-colors"
              >
                Learn More
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold mb-6">Why Choose Us?</h3>
              <div className="space-y-4">
                {[
                  '95% Success Rate',
                  '$50M+ Recovered',
                  '24/7 Availability',
                  'No Win, No Fee'
                ].map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="h-6 w-6 text-blue-300 mr-3" />
                    <span className="text-lg">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;