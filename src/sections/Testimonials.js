export const Testimonials = () => `
  <section class="relative py-32">
    <div class="absolute inset-0 z-0">
      <div class="absolute inset-0 bg-dark/80 z-10"></div>
      <img 
        src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2000&q=80" 
        alt="Testimonials Background" 
        class="w-full h-full object-cover"
      />
    </div>
    
    <div class="relative z-20 container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <span class="text-primary font-medium text-sm uppercase tracking-wider">Testimonials</span>
        <h2 class="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white mt-4">
          What Our Guests Say
        </h2>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div class="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
          <div class="flex items-center gap-1 mb-4">
            ${Array(5).fill('<svg class="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>').join('')}
          </div>
          <p class="text-white/90 text-lg mb-6 leading-relaxed">
            "An absolutely stunning experience. The attention to detail in every aspect of our stay was remarkable. The staff went above and beyond to make our anniversary special."
          </p>
          <div class="flex items-center gap-4">
            <img 
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80" 
              alt="Sarah Johnson" 
              class="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <p class="text-white font-medium">Sarah Johnson</p>
              <p class="text-white/60 text-sm">New York, USA</p>
            </div>
          </div>
        </div>
        
        <div class="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
          <div class="flex items-center gap-1 mb-4">
            ${Array(5).fill('<svg class="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>').join('')}
          </div>
          <p class="text-white/90 text-lg mb-6 leading-relaxed">
            "The Royal Suite exceeded all our expectations. Waking up to that view every morning was magical. The spa treatments were world-class. We'll definitely be back!"
          </p>
          <div class="flex items-center gap-4">
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80" 
              alt="Michael Chen" 
              class="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <p class="text-white font-medium">Michael Chen</p>
              <p class="text-white/60 text-sm">Singapore</p>
            </div>
          </div>
        </div>
        
        <div class="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
          <div class="flex items-center gap-1 mb-4">
            ${Array(5).fill('<svg class="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>').join('')}
          </div>
          <p class="text-white/90 text-lg mb-6 leading-relaxed">
            "From the moment we arrived, we felt like royalty. The concierge service helped us discover hidden gems in the city. Best hotel experience we've ever had!"
          </p>
          <div class="flex items-center gap-4">
            <img 
              src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80" 
              alt="Emma Williams" 
              class="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <p class="text-white font-medium">Emma Williams</p>
              <p class="text-white/60 text-sm">London, UK</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
`;
