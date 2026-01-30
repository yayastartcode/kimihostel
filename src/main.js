import './style.css';
import { Navbar } from './components/Navbar.js';
import { Hero } from './sections/Hero.js';
import { Featured } from './sections/Featured.js';
import { Rooms } from './sections/Rooms.js';
import { Experience } from './sections/Experience.js';
import { Amenities } from './sections/Amenities.js';
import { Testimonials } from './sections/Testimonials.js';
import { SpecialServices } from './sections/SpecialServices.js';
import { Blog } from './sections/Blog.js';
import { Footer } from './sections/Footer.js';

document.querySelector('#app').innerHTML = `
  ${Navbar()}
  ${Hero()}
  ${Featured()}
  ${Rooms()}
  ${Experience()}
  ${Amenities()}
  ${Testimonials()}
  ${SpecialServices()}
  ${Blog()}
  ${Footer()}
`;

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('bg-white', 'shadow-md');
    navbar.classList.remove('bg-transparent');
  } else {
    navbar.classList.remove('bg-white', 'shadow-md');
    navbar.classList.add('bg-transparent');
  }
});
