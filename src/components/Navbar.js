export const Navbar = () => `
  <nav id="navbar" class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-transparent">
    <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-20">
        <div class="flex-shrink-0">
          <a href="#" class="font-serif text-2xl font-bold text-white nav-text transition-colors duration-300">
            Grand Hotel
          </a>
        </div>
        
        <div class="hidden md:block">
          <div class="ml-10 flex items-baseline space-x-8">
            <a href="#home" class="nav-link text-white hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300">Home</a>
            <a href="#rooms" class="nav-link text-white hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300">Rooms</a>
            <a href="#services" class="nav-link text-white hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300">Services</a>
            <a href="#blog" class="nav-link text-white hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300">Blog</a>
            <a href="#contact" class="nav-link text-white hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300">Contact</a>
          </div>
        </div>
        
        <div class="hidden md:block">
          <a href="#booking" class="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 hover:shadow-lg">
            Reservations
          </a>
        </div>
        
        <div class="-mr-2 flex md:hidden">
          <button type="button" id="mobile-menu-btn" class="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-primary focus:outline-none">
            <svg class="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </div>
    
    <div id="mobile-menu" class="hidden md:hidden bg-white">
      <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3">
        <a href="#home" class="text-dark hover:text-primary block px-3 py-2 rounded-md text-base font-medium">Home</a>
        <a href="#rooms" class="text-dark hover:text-primary block px-3 py-2 rounded-md text-base font-medium">Rooms</a>
        <a href="#services" class="text-dark hover:text-primary block px-3 py-2 rounded-md text-base font-medium">Services</a>
        <a href="#blog" class="text-dark hover:text-primary block px-3 py-2 rounded-md text-base font-medium">Blog</a>
        <a href="#contact" class="text-dark hover:text-primary block px-3 py-2 rounded-md text-base font-medium">Contact</a>
        <a href="#booking" class="bg-primary text-white block px-3 py-2 rounded-md text-base font-medium mt-4 text-center">Reservations</a>
      </div>
    </div>
  </nav>
  
  <script>
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  </script>
`;
