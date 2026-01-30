const RoomCard = ({ image, title, price, description, features }) => `
  <div class="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group">
    <div class="relative overflow-hidden">
      <img 
        src="${image}" 
        alt="${title}" 
        class="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
      />
      <div class="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
        <span class="text-primary font-bold">${price}</span>
        <span class="text-muted text-sm">/night</span>
      </div>
    </div>
    <div class="p-6">
      <h3 class="font-serif text-xl font-bold text-dark mb-2">${title}</h3>
      <p class="text-muted text-sm mb-4">${description}</p>
      <div class="flex flex-wrap gap-2 mb-6">
        ${features.map(feature => `
          <span class="bg-cream text-dark text-xs px-3 py-1 rounded-full">${feature}</span>
        `).join('')}
      </div>
      <button class="w-full bg-primary hover:bg-primary/90 text-white py-3 rounded-xl font-medium transition-all duration-300 hover:shadow-lg">
        Book Now
      </button>
    </div>
  </div>
`;

export const Rooms = () => {
  const rooms = [
    {
      image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
      title: 'Royal Suite',
      price: '€599',
      description: 'Experience ultimate luxury with panoramic city views and premium amenities.',
      features: ['65 m²', 'King Bed', 'City View', 'Jacuzzi']
    },
    {
      image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=80',
      title: 'Deluxe Room',
      price: '€299',
      description: 'Perfect blend of comfort and elegance for the modern traveler.',
      features: ['35 m²', 'Queen Bed', 'Garden View', 'Balcony']
    },
    {
      image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80',
      title: 'Family Suite',
      price: '€449',
      description: 'Spacious accommodation designed for families with children.',
      features: ['80 m²', '2 Bedrooms', 'Kitchen', 'Kids Area']
    }
  ];

  return `
    <section id="rooms" class="py-20 bg-white">
      <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <span class="text-primary font-medium text-sm uppercase tracking-wider">Accommodations</span>
          <h2 class="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-dark mt-4">
            Our Featured Rooms
          </h2>
          <p class="text-muted text-lg mt-4 max-w-2xl mx-auto">
            Discover our handpicked selection of luxurious rooms and suites, each designed to provide an unforgettable stay.
          </p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          ${rooms.map(room => RoomCard(room)).join('')}
        </div>
        
        <div class="text-center mt-12">
          <a href="#" class="inline-block border-2 border-dark text-dark hover:bg-dark hover:text-white px-8 py-4 rounded-full font-medium transition-all duration-300">
            View All Rooms
          </a>
        </div>
      </div>
    </section>
  `;
};
