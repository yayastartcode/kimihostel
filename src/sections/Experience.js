export const Experience = () => `
  <section class="relative py-32">
    <div class="absolute inset-0 z-0">
      <div class="absolute inset-0 bg-dark/70 z-10"></div>
      <img 
        src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=2000&q=80" 
        alt="Hotel Experience" 
        class="w-full h-full object-cover"
      />
    </div>
    
    <div class="relative z-20 container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
      <span class="text-primary font-medium text-sm uppercase tracking-wider">Virtual Tour</span>
      <h2 class="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
        Take a Virtual Tour of Our Hotel
      </h2>
      <p class="text-white/80 text-lg max-w-2xl mx-auto mb-12">
        Explore our luxurious facilities, elegant rooms, and world-class amenities from the comfort of your home.
      </p>
      
      <button class="group relative inline-flex items-center justify-center w-24 h-24 bg-primary rounded-full hover:scale-110 transition-transform duration-300 shadow-2xl">
        <svg class="w-10 h-10 text-white ml-1" fill="currentColor" viewBox="0 0 20 20">
          <path d="M6.3 5.84a.75.75 0 011.06.04l4.5 5.25a.75.75 0 010 1.02l-4.5 5.25a.75.75 0 11-1.1-1.02L10.23 11 6.3 6.82a.75.75 0 01-.04-1.06v.08z"/>
        </svg>
        <div class="absolute inset-0 rounded-full border-2 border-primary animate-ping opacity-20"></div>
      </button>
      
      <div class="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
        <div class="text-center">
          <div class="text-4xl md:text-5xl font-bold text-primary mb-2">25+</div>
          <div class="text-white/80">Years Experience</div>
        </div>
        <div class="text-center">
          <div class="text-4xl md:text-5xl font-bold text-primary mb-2">150+</div>
          <div class="text-white/80">Luxury Rooms</div>
        </div>
        <div class="text-center">
          <div class="text-4xl md:text-5xl font-bold text-primary mb-2">50k+</div>
          <div class="text-white/80">Happy Guests</div>
        </div>
        <div class="text-center">
          <div class="text-4xl md:text-5xl font-bold text-primary mb-2">15</div>
          <div class="text-white/80">Awards Won</div>
        </div>
      </div>
    </div>
  </section>
`;
