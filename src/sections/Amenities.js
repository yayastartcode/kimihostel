const AmenityCard = ({ icon, title, description }) => `
  <div class="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
    <div class="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
      <svg class="w-7 h-7 text-primary group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        ${icon}
      </svg>
    </div>
    <h3 class="font-serif text-lg font-bold text-dark mb-2">${title}</h3>
    <p class="text-muted text-sm">${description}</p>
  </div>
`;

export const Amenities = () => {
  const amenities = [
    {
      title: 'Fine Dining',
      description: 'Michelin-starred culinary experience with local and international cuisine.',
      icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>'
    },
    {
      title: 'Swimming Pool',
      description: 'Heated indoor and outdoor pools with stunning city views.',
      icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>'
    },
    {
      title: 'Spa & Wellness',
      description: 'Full-service spa offering massages, facials, and wellness treatments.',
      icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>'
    },
    {
      title: 'Fitness Center',
      description: 'State-of-the-art gym equipment with personal training available.',
      icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"/>'
    },
    {
      title: 'Conference Rooms',
      description: 'Modern meeting spaces equipped with the latest technology.',
      icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>'
    },
    {
      title: 'Bar & Lounge',
      description: 'Premium cocktails and beverages in an elegant atmosphere.',
      icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>'
    },
    {
      title: 'Free WiFi',
      description: 'High-speed internet access throughout the entire property.',
      icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0"/>'
    },
    {
      title: 'Room Service',
      description: '24/7 in-room dining with extensive menu options.',
      icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>'
    }
  ];

  return `
    <section id="services" class="py-20 bg-cream">
      <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <span class="text-primary font-medium text-sm uppercase tracking-wider">Facilities</span>
          <h2 class="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-dark mt-4">
            Hotel Amenities & Services
          </h2>
          <p class="text-muted text-lg mt-4 max-w-2xl mx-auto">
            We offer a comprehensive range of world-class amenities to make your stay comfortable and memorable.
          </p>
        </div>
        
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          ${amenities.map(amenity => AmenityCard(amenity)).join('')}
        </div>
      </div>
    </section>
  `;
};
