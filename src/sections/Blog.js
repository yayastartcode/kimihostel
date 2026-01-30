const BlogCard = ({ image, category, title, date, excerpt }) => `
  <article class="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group cursor-pointer">
    <div class="relative overflow-hidden aspect-video">
      <img 
        src="${image}" 
        alt="${title}" 
        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />
      <div class="absolute top-4 left-4">
        <span class="bg-primary text-white text-xs font-medium px-3 py-1 rounded-full">${category}</span>
      </div>
    </div>
    <div class="p-6">
      <div class="flex items-center gap-2 text-muted text-sm mb-3">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
        </svg>
        <span>${date}</span>
      </div>
      <h3 class="font-serif text-xl font-bold text-dark mb-3 group-hover:text-primary transition-colors duration-300">
        ${title}
      </h3>
      <p class="text-muted text-sm mb-4 line-clamp-2">${excerpt}</p>
      <a href="#" class="inline-flex items-center text-primary font-medium text-sm hover:gap-2 transition-all duration-300">
        Read More
        <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
        </svg>
      </a>
    </div>
  </article>
`;

export const Blog = () => {
  const posts = [
    {
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
      category: 'Dining',
      title: 'A Culinary Journey Through European Flavors',
      date: 'January 15, 2026',
      excerpt: 'Discover the rich gastronomic heritage of Europe through our chef\'s specially curated tasting menu.'
    },
    {
      image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80',
      category: 'Travel',
      title: 'Hidden Gems: Secret Spots in European Capitals',
      date: 'January 10, 2026',
      excerpt: 'Our local experts share their favorite off-the-beaten-path destinations in Paris, Rome, and Vienna.'
    },
    {
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
      category: 'Wellness',
      title: 'The Art of Relaxation: Spa Trends for 2026',
      date: 'January 5, 2026',
      excerpt: 'Explore the latest wellness innovations and treatments available at our world-class spa facilities.'
    }
  ];

  return `
    <section id="blog" class="py-20 bg-cream">
      <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <span class="text-primary font-medium text-sm uppercase tracking-wider">News & Updates</span>
          <h2 class="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-dark mt-4">
            From Our Blog
          </h2>
          <p class="text-muted text-lg mt-4 max-w-2xl mx-auto">
            Stay updated with the latest news, travel tips, and exclusive insights from our luxury hotels.
          </p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          ${posts.map(post => BlogCard(post)).join('')}
        </div>
      </div>
    </section>
  `;
};
