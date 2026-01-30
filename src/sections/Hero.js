export const Hero = () => `
  <section id="home" class="relative min-h-screen flex items-center justify-center">
    <div class="absolute inset-0 z-0">
      <div class="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60 z-10"></div>
      <img 
        src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2000&q=80" 
        alt="Luxury Hotel" 
        class="w-full h-full object-cover"
      />
    </div>
    
    <div class="relative z-20 container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20">
      <div class="text-center mb-12">
        <h1 class="font-serif text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          Luxury Tour Across<br/>European Capitals
        </h1>
        <p class="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          Experience premium hospitality in the heart of Europe's most iconic cities
        </p>
        <button class="inline-flex items-center bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-8 py-4 rounded-full transition-all duration-300 group">
          <span class="w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
            <svg class="w-5 h-5 text-white ml-1" fill="currentColor" viewBox="0 0 20 20">
              <path d="M6.3 5.84a.75.75 0 011.06.04l4.5 5.25a.75.75 0 010 1.02l-4.5 5.25a.75.75 0 11-1.1-1.02L10.23 11 6.3 6.82a.75.75 0 01-.04-1.06v.08z"/>
            </svg>
          </span>
          <span class="font-medium">Watch Video</span>
        </button>
      </div>
      
      <div id="booking" class="bg-white rounded-2xl shadow-2xl p-6 md:p-8 max-w-5xl mx-auto">
        <form class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
          <div class="lg:col-span-1">
            <label class="block text-sm font-medium text-muted mb-2">Location</label>
            <select class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:outline-none bg-white">
              <option>Paris, France</option>
              <option>London, UK</option>
              <option>Rome, Italy</option>
              <option>Vienna, Austria</option>
            </select>
          </div>
          
          <div class="lg:col-span-1">
            <label class="block text-sm font-medium text-muted mb-2">Room Type</label>
            <select class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:outline-none bg-white">
              <option>Deluxe Suite</option>
              <option>Standard Room</option>
              <option>Presidential</option>
              <option>Family Suite</option>
            </select>
          </div>
          
          <div class="lg:col-span-1">
            <label class="block text-sm font-medium text-muted mb-2">Guests</label>
            <select class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:outline-none bg-white">
              <option>2 Adults</option>
              <option>1 Adult</option>
              <option>2 Adults, 1 Child</option>
              <option>2 Adults, 2 Children</option>
            </select>
          </div>
          
          <div class="lg:col-span-1">
            <label class="block text-sm font-medium text-muted mb-2">Check-in</label>
            <input type="date" class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:outline-none" />
          </div>
          
          <div class="lg:col-span-1">
            <label class="block text-sm font-medium text-muted mb-2">Check-out</label>
            <input type="date" class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:outline-none" />
          </div>
          
          <div class="lg:col-span-1 flex items-end">
            <button type="submit" class="w-full bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 hover:shadow-lg flex items-center justify-center gap-2">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
              Search
            </button>
          </div>
        </form>
      </div>
    </div>
  </section>
`;
