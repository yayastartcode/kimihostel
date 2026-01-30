export const Featured = () => `
  <section class="py-20 bg-cream">
    <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div class="relative">
          <div class="relative z-10 rounded-2xl overflow-hidden shadow-2xl transform -rotate-3 hover:rotate-0 transition-transform duration-500">
            <img 
              src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80" 
              alt="Luxury Room" 
              class="w-full h-80 object-cover"
            />
          </div>
          <div class="absolute top-8 -right-4 z-20 rounded-2xl overflow-hidden shadow-2xl transform rotate-6 hover:rotate-0 transition-transform duration-500 w-2/3">
            <img 
              src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80" 
              alt="Hotel Interior" 
              class="w-full h-64 object-cover"
            />
          </div>
          <div class="absolute -bottom-4 left-8 z-30 bg-white rounded-xl shadow-xl p-4">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                </svg>
              </div>
              <div>
                <p class="text-sm text-muted">Satisfaction Rate</p>
                <p class="font-bold text-dark">98% Happy Guests</p>
              </div>
            </div>
          </div>
        </div>
        
        <div class="lg:pl-8">
          <span class="text-primary font-medium text-sm uppercase tracking-wider">About Us</span>
          <h2 class="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-dark mt-4 mb-6 leading-tight">
            Classy Deluxe Residences & Opulent Suites
          </h2>
          <p class="text-muted text-lg mb-8 leading-relaxed">
            Experience unparalleled luxury in our meticulously designed suites. Each room tells a story of elegance, combining classic European charm with modern amenities for the discerning traveler.
          </p>
          
          <div class="space-y-4 mb-8">
            <div class="flex items-center gap-3">
              <div class="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <svg class="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
              </div>
              <span class="text-dark">24/7 Premium Concierge Service</span>
            </div>
            <div class="flex items-center gap-3">
              <div class="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <svg class="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
              </div>
              <span class="text-dark">Exclusive Spa & Wellness Center</span>
            </div>
            <div class="flex items-center gap-3">
              <div class="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <svg class="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
              </div>
              <span class="text-dark">Michelin-Starred Restaurant Access</span>
            </div>
            <div class="flex items-center gap-3">
              <div class="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <svg class="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
              </div>
              <span class="text-dark">Private Airport Transfers</span>
            </div>
          </div>
          
          <div class="flex items-center gap-6 mb-8">
            <div class="bg-primary/10 px-6 py-4 rounded-xl">
              <span class="text-3xl font-bold text-primary">€299</span>
              <span class="text-muted text-sm">/night</span>
            </div>
            <div class="text-sm text-muted">
              <p>Starting from</p>
              <p class="text-dark font-medium">Deluxe Suite Package</p>
            </div>
          </div>
          
          <a href="#rooms" class="inline-block bg-dark hover:bg-dark/90 text-white px-8 py-4 rounded-full font-medium transition-all duration-300 hover:shadow-lg">
            Explore Rooms
          </a>
        </div>
      </div>
    </div>
  </section>
`;
