const ServiceCard = ({ image, title, description }) => `
  <div class="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer">
    <div class="aspect-[3/4] overflow-hidden">
      <img 
        src="${image}" 
        alt="${title}" 
        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />
    </div>
    <div class="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/40 to-transparent"></div>
    <div class="absolute bottom-0 left-0 right-0 p-6">
      <h3 class="font-serif text-xl font-bold text-white mb-2">${title}</h3>
      <p class="text-white/80 text-sm leading-relaxed">${description}</p>
    </div>
    <div class="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
      </svg>
    </div>
  </div>
`;

export const SpecialServices = () => {
  const services = [
    {
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=600&q=80',
      title: 'Wellness & Spa',
      description: 'Rejuvenate your body and mind with our premium spa treatments and wellness programs.'
    },
    {
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=600&q=80',
      title: 'Fine Dining',
      description: 'Savor exquisite culinary creations prepared by our world-renowned chefs using local ingredients.'
    },
    {
      image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80',
      title: 'City Tours',
      description: 'Discover the hidden treasures of European capitals with our exclusive guided experiences.'
    }
  ];

  return `
    <section class="py-20 bg-white">
      <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <span class="text-primary font-medium text-sm uppercase tracking-wider">Special Services</span>
          <h2 class="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-dark mt-4">
            Exclusive Experiences
          </h2>
          <p class="text-muted text-lg mt-4 max-w-2xl mx-auto">
            Elevate your stay with our curated selection of premium services designed for discerning travelers.
          </p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          ${services.map(service => ServiceCard(service)).join('')}
        </div>
      </div>
    </section>
  `;
};
