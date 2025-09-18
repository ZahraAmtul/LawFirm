import React from 'react';
import { Scale, Phone, Mail } from 'lucide-react';

const Footer = ({ scrollToSection }) => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Scale className="h-8 w-8 text-blue-400" />
              <span className="text-2xl font-bold">LegalPro</span>
            </div>
            <p className="text-gray-400 mb-4">
              Providing exceptional legal representation with integrity, dedication, and results that matter. Your trusted legal partner for over 25 years.
            </p>
            <div className="flex space-x-4">
              <div className="flex items-center">
                <Phone className="h-5 w-5 text-blue-400 mr-2" />
                <span>(555) 123-LEGAL</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-5 w-5 text-blue-400 mr-2" />
                <span>info@legalpro.com</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Practice Areas</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Personal Injury</li>
              <li>Criminal Defense</li>
              <li>Family Law</li>
              <li>Business Law</li>
              <li>Real Estate</li>
              <li>Estate Planning</li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <button onClick={() => scrollToSection('about')} className="hover:text-white transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('team')} className="hover:text-white transition-colors">
                  Our Team
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('testimonials')} className="hover:text-white transition-colors">
                  Testimonials
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('contact')} className="hover:text-white transition-colors">
                  Contact
                </button>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 LegalPro. All rights reserved. | Attorney Advertising | Prior results do not guarantee a similar outcome.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;