(function() {
  'use strict';

  // ----- PRELOADER -----
  window.addEventListener('load', function() {
    document.getElementById('preloader').classList.add('hide');
  });

  // ----- SCROLL PROGRESS BAR -----
  const progressBar = document.getElementById('progressBar');
  window.addEventListener('scroll', function() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    progressBar.style.width = progress + '%';
  });

  // ----- NAVBAR SCROLL -----
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', function() {
    const scrollY = window.scrollY;
    
    // Navbar background
    if (scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active link
    let current = '';
    sections.forEach(function(sec) {
      const top = sec.offsetTop - 120;
      if (scrollY >= top) current = sec.getAttribute('id');
    });
    navLinks.forEach(function(link) {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) link.classList.add('active');
    });

    // Back to top button
    const btn = document.getElementById('backToTop');
    if (scrollY > 500) btn.classList.add('visible');
    else btn.classList.remove('visible');
  });

  // ----- HAMBURGER -----
  const hamburger = document.getElementById('hamburger');
  const navList = document.getElementById('navLinks');
  hamburger.addEventListener('click', function() {
    navList.classList.toggle('open');
  });
  navLinks.forEach(function(link) {
    link.addEventListener('click', function() {
      navList.classList.remove('open');
    });
  });

  // ----- BACK TO TOP -----
  document.getElementById('backToTop').addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ----- COUNTER ANIMATION (Intersection Observer) -----
  let countersAnimated = false;
  const statNumbers = document.querySelectorAll('.stat-number');

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'));
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 2000;
    const startTime = performance.now();
    
    function updateCounter(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const current = Math.floor(easeOutQuart * target);
      
      el.textContent = current + suffix;
      
      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        el.textContent = target + suffix;
      }
    }
    requestAnimationFrame(updateCounter);
  }

  const statsObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting && !countersAnimated) {
        countersAnimated = true;
        statNumbers.forEach(function(el) {
          animateCounter(el);
        });
      }
    });
  }, { threshold: 0.3 });

  const statsSection = document.getElementById('stats');
  if (statsSection) {
    statsObserver.observe(statsSection);
  }

  // ----- SCROLL FADE ANIMATIONS (Intersection Observer) -----
  const fadeElements = document.querySelectorAll('.fade-up');
  
  // Add glass-shimmer class to cards
  document.querySelectorAll('.story-card, .vm-card, .stat-card, .leader-content, .leader-name-badge').forEach(function(el) {
    el.classList.add('glass-shimmer');
  });

  const fadeObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  fadeElements.forEach(function(el) {
    fadeObserver.observe(el);
  });

  // Also observe story cards, vision cards, stat cards, leader section
  document.querySelectorAll('.story-card, .vm-card, .stat-card, .cta-glass-card, .who-glass-card, .leader-image, .leader-content, .leader-name-badge').forEach(function(el) {
    el.classList.add('fade-up');
    fadeObserver.observe(el);
  });

  // ----- 3D TILT EFFECT ON GLASS CARDS -----
  const tiltCards = document.querySelectorAll('.story-card, .vm-card, .stat-card, .who-glass-card, .leader-content, .leader-name-badge');

  tiltCards.forEach(function(card) {
    card.addEventListener('mousemove', function(e) {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / centerY * -8;
      const rotateY = (x - centerX) / centerX * 8;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });
    
    card.addEventListener('mouseleave', function() {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });
  });

  // // ----- GLASS MODAL / POPUP FOR "JOIN THE TRAIN" -----
  // const joinBtn = document.querySelector('.btn-cta-primary');
  // const ctaSecondaryBtn = document.querySelector('.btn-cta-secondary');
  
  // // Create modal
  // function createModal() {
  //   const modal = document.createElement('div');
  //   modal.id = 'glassModal';
  //   modal.style.cssText = `
  //     position: fixed;
  //     inset: 0;
  //     z-index: 99999;
  //     display: none;
  //     align-items: center;
  //     justify-content: center;
  //     background: rgba(4, 4, 4, 0.6);
  //     backdrop-filter: blur(10px);
  //     -webkit-backdrop-filter: blur(10px);
  //   `;
    
  //   modal.innerHTML = `
  //     <div style="
  //       background: rgba(255, 246, 225, 0.1);
  //       backdrop-filter: blur(30px);
  //       -webkit-backdrop-filter: blur(30px);
  //       border: 1px solid rgba(255, 174, 0, 0.3);
  //       border-radius: 30px;
  //       padding: 50px 40px;
  //       max-width: 450px;
  //       width: 90%;
  //       text-align: center;
  //       box-shadow: 0 8px 50px rgba(0, 0, 0, 0.5);
  //       position: relative;
  //       animation: modalFadeIn 0.4s ease;
  //     ">
  //       <button id="closeModal" style="
  //         position: absolute;
  //         top: 16px;
  //         right: 20px;
  //         background: transparent;
  //         border: none;
  //         color: var(--primary);
  //         font-size: 2rem;
  //         cursor: pointer;
  //         transition: 0.3s;
  //       ">&times;</button>
  //       <i class="fas fa-fire" style="font-size: 3.5rem; color: var(--primary); margin-bottom: 16px; text-shadow: 0 0 40px rgba(255, 174, 0, 0.3);"></i>
  //       <h2 style="font-family: var(--font-heading); color: var(--primary); font-size: 1.8rem; margin-bottom: 12px;">JOIN THE TRAIN</h2>
  //       <p style="color: var(--light); font-size: 1.1rem; margin-bottom: 24px; opacity: 0.9;">Fill in your details to become part of the ancient sound movement.</p>
  //       <div style="display: flex; flex-direction: column; gap: 14px;">
  //         <input type="text" placeholder="Your Name" style="padding: 14px 20px; border-radius: 12px; border: 1px solid rgba(255, 174, 0, 0.2); background: rgba(255, 246, 225, 0.08); color: var(--light); font-size: 1rem; backdrop-filter: blur(5px);">
  //         <input type="email" placeholder="Your Email" style="padding: 14px 20px; border-radius: 12px; border: 1px solid rgba(255, 174, 0, 0.2); background: rgba(255, 246, 225, 0.08); color: var(--light); font-size: 1rem; backdrop-filter: blur(5px);">
  //         <button style="padding: 16px; border-radius: 60px; border: none; background: var(--primary); color: var(--dark); font-weight: 700; font-size: 1rem; cursor: pointer; transition: 0.3s; box-shadow: 0 6px 20px rgba(255, 174, 0, 0.3);" 
  //           onmouseover="this.style.background='#e69900'" 
  //           onmouseout="this.style.background='var(--primary)'"
  //         >SUBMIT</button>
  //       </div>
  //     </div>
  //   `;
    
  //   document.body.appendChild(modal);
    
  //   // Close modal functionality
  //   const closeBtn = document.getElementById('closeModal');
  //   closeBtn.addEventListener('click', function() {
  //     modal.style.display = 'none';
  //   });
  //   modal.addEventListener('click', function(e) {
  //     if (e.target === modal) modal.style.display = 'none';
  //   });
    
  //   return modal;
  // }

  // const modal = createModal();

  // // Open modal on "JOIN THE TRAIN" click
  // // if (joinBtn) {
  // //   joinBtn.addEventListener('click', function(e) {
  // //     e.preventDefault();
  // //     modal.style.display = 'flex';
  // //   });
  // // }

  // // // Also open on "CONTACT US" if needed
  // // if (ctaSecondaryBtn) {
  // //   ctaSecondaryBtn.addEventListener('click', function(e) {
  // //     e.preventDefault();
  // //     modal.style.display = 'flex';
  // //   });
  // // }

  // Add keyframe animation for modal
  const styleSheet = document.createElement('style');
  styleSheet.textContent = `
    @keyframes modalFadeIn {
      from { opacity: 0; transform: scale(0.9) translateY(20px); }
      to { opacity: 1; transform: scale(1) translateY(0); }
    }
  `;
  document.head.appendChild(styleSheet);

  // ----- FLOATING PARTICLES (Golden particles) -----
  function createParticles() {
    const hero = document.getElementById('hero');
    if (!hero) return;
    
    const particleContainer = document.createElement('div');
    particleContainer.style.cssText = `
      position: absolute;
      inset: 0;
      overflow: hidden;
      pointer-events: none;
      z-index: 1;
    `;
    
    for (let i = 0; i < 30; i++) {
      const particle = document.createElement('div');
      const size = Math.random() * 6 + 3;
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      const duration = Math.random() * 15 + 10;
      const delay = Math.random() * 10;
      
      particle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: radial-gradient(circle, var(--primary), transparent 70%);
        border-radius: 50%;
        left: ${x}%;
        top: ${y}%;
        opacity: ${Math.random() * 0.4 + 0.1};
        animation: floatParticle ${duration}s ease-in-out ${delay}s infinite alternate;
        box-shadow: 0 0 ${size * 3}px rgba(255, 174, 0, 0.1);
      `;
      
      particleContainer.appendChild(particle);
    }
    
    hero.appendChild(particleContainer);
  }

  // Add floating animation keyframes
  const particleStyles = document.createElement('style');
  particleStyles.textContent = `
    @keyframes floatParticle {
      0% { transform: translate(0, 0) scale(1); opacity: 0.1; }
      33% { transform: translate(${Math.random() * 80 - 40}px, ${Math.random() * 80 - 40}px) scale(1.2); opacity: 0.4; }
      66% { transform: translate(${Math.random() * 80 - 40}px, ${Math.random() * 80 - 40}px) scale(0.8); opacity: 0.2; }
      100% { transform: translate(${Math.random() * 80 - 40}px, ${Math.random() * 80 - 40}px) scale(1.1); opacity: 0.35; }
    }
  `;
  document.head.appendChild(particleStyles);
  
  // Initialize particles after a short delay
  setTimeout(createParticles, 500);

})();