import React from 'react';
import { Star } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Jennifer Adams',
      case: 'Personal Injury',
      rating: 5,
      text: 'LegalPro fought tirelessly for my case and secured a settlement that exceeded my expectations. Their professionalism and dedication were outstanding.'
    },
    {
      name: 'Robert Miller',
      case: 'Criminal Defense',
      rating: 5,
      text: 'When I was facing serious charges, Michael Chen and his team provided expert defense that ultimately led to all charges being dismissed. I cannot recommend them highly enough.'
    },
    {
      name: 'Lisa Wong',
      case: 'Family Law',
      rating: 5,
      text: 'Emily Rodriguez guided me through my divorce with compassion and skill. She protected my interests while keeping my children\'s wellbeing as the priority.'
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Clients Say</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our clients have to say about their experience with LegalPro.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-50 rounded-xl p-8">
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 mb-6 italic">"{testimonial.text}"</p>
              <div>
                <p className="font-bold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.case}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;