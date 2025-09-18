import React from 'react';

const Team = () => {
  const teamMembers = [
    {
      name: 'Sarah Johnson',
      title: 'Managing Partner',
      specialty: 'Personal Injury & Medical Malpractice',
      experience: '20+ years',
      education: 'Harvard Law School'
    },
    {
      name: 'Michael Chen',
      title: 'Senior Partner',
      specialty: 'Criminal Defense & White Collar',
      experience: '18+ years',
      education: 'Stanford Law School'
    },
    {
      name: 'Emily Rodriguez',
      title: 'Partner',
      specialty: 'Family Law & Divorce',
      experience: '15+ years',
      education: 'Yale Law School'
    },
    {
      name: 'David Thompson',
      title: 'Partner',
      specialty: 'Business Law & Litigation',
      experience: '12+ years',
      education: 'Columbia Law School'
    }
  ];

  return (
    <section id="team" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our attorneys are not just legal experts, they're advocates who truly care about achieving the best possible outcomes for our clients.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                {member.name.split(' ').map(n => n[0]).join('')}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
              <p className="text-blue-600 font-semibold mb-2">{member.title}</p>
              <p className="text-gray-600 text-sm mb-2">{member.specialty}</p>
              <div className="space-y-1 text-sm text-gray-500">
                <p>{member.experience}</p>
                <p>{member.education}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;