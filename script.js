// Utils
const lerp = (start, end, factor) => start + (end - start) * factor;

// Preloader
const preloader = document.getElementById('preloader');
window.addEventListener('load', () => {
  setTimeout(() => {
    preloader.classList.add('loaded');
    document.body.style.overflow = 'auto';
    initAnimations();
    
    // Only init smooth scroll on desktop
    if (window.innerWidth > 768) {
      initSmoothScroll();
    } else {
      // Reset wrapper for mobile native scroll
      document.getElementById('smooth-wrapper').style.position = 'relative';
      document.getElementById('smooth-wrapper').style.height = 'auto';
      document.body.style.height = 'auto';
    }
  }, 2200);
});

// Smooth Scroll
function initSmoothScroll() {
  const scrollContent = document.getElementById('smooth-content');
  let scrollY = 0;
  let currentY = 0;
  const ease = 0.075;

  function runScroll() {
    currentY = lerp(currentY, scrollY, ease);
    scrollContent.style.transform = `translateY(${-currentY}px)`;
    
    // Calculate dynamic height based on content
    const body = document.body;
    const html = document.documentElement;
    const height = Math.max( body.scrollHeight, body.offsetHeight, html.clientHeight, html.scrollHeight, html.offsetHeight );
    body.style.height = scrollContent.clientHeight + 'px';

    requestAnimationFrame(runScroll);
  }

  window.addEventListener('scroll', () => {
    scrollY = window.scrollY;
  });

  runScroll();
}

// Spotlight Effect
if (window.matchMedia('(hover: hover)').matches) {
  const spotlight = document.querySelector('.spotlight-layer');
  window.addEventListener('mousemove', (e) => {
    document.documentElement.style.setProperty('--mouse-x', e.clientX + 'px');
    document.documentElement.style.setProperty('--mouse-y', e.clientY + 'px');
  });
}

// Custom Cursor
if (window.matchMedia('(hover: hover)').matches) {
  const cursor = document.querySelector('.cursor');
  const follower = document.querySelector('.cursor-follower');
  const magneticItems = document.querySelectorAll('.magnetic-item');

  window.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    
    setTimeout(() => {
      follower.style.left = e.clientX + 'px';
      follower.style.top = e.clientY + 'px';
    }, 80);

    magneticItems.forEach(item => {
      const rect = item.getBoundingClientRect();
      const itemX = rect.left + rect.width / 2;
      const itemY = rect.top + rect.height / 2;
      const dx = e.clientX - itemX;
      const dy = e.clientY - itemY;
      const dist = Math.sqrt(dx*dx + dy*dy);
      
      if(dist < 100) {
        item.style.transform = `translate(${dx * 0.25}px, ${dy * 0.25}px)`;
      } else {
        item.style.transform = 'translate(0, 0)';
      }
    });
  });

  document.querySelectorAll('a, button, .card-invert').forEach(el => {
    el.addEventListener('mouseenter', () => follower.classList.add('hovering'));
    el.addEventListener('mouseleave', () => follower.classList.remove('hovering'));
  });
}

// Reveal Animations
function initAnimations() {
  const reveals = document.querySelectorAll('.reveal-up');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

  reveals.forEach(rev => observer.observe(rev));
}

// Accordion Logic
function toggleAccordion(button) {
  const item = button.parentElement;
  const content = item.querySelector('.accordion-content');
  const isActive = item.classList.contains('active');

  document.querySelectorAll('.accordion-item').forEach(i => {
    i.classList.remove('active');
    i.querySelector('.accordion-content').style.maxHeight = null;
  });

  if (!isActive) {
    item.classList.add('active');
    content.style.maxHeight = content.scrollHeight + "px";
  }
}

// Mobile Menu Toggle
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.querySelector('.nav-links');

if(menuToggle) {
  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : 'auto';
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      navLinks.classList.remove('open');
      document.body.style.overflow = 'auto';
    });
  });
}