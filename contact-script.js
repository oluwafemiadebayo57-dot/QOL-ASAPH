// PRELOADER
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  preloader.classList.add('hide');
});

// NAVBAR SCROLL EFFECT
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  if (window.scrollY > 80) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// HAMBURGER MENU TOGGLE
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// BACK TO TOP BUTTON
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
});
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// SCROLL PROGRESS BAR
const progressBar = document.getElementById('progressBar');
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = (scrollTop / docHeight) * 100;
  progressBar.style.width = progress + '%';
});

// ============================================================
// FORM SUBMISSION WITH WEB3FORMS
// ============================================================
const form = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

// Function to show form status
function showFormStatus(message, type) {
  formStatus.textContent = message;
  formStatus.className = 'form-status ' + type;
  formStatus.style.display = 'block';
  
  // Auto-hide after 6 seconds
  setTimeout(() => {
    formStatus.style.display = 'none';
  }, 6000);
}

// Function to hide form status
function hideFormStatus() {
  formStatus.style.display = 'none';
  formStatus.className = 'form-status';
}

// Form submission handler
form.addEventListener('submit', async function(e) {
  e.preventDefault();
  
  // Hide previous status
  hideFormStatus();
  
  // Get submit button
  const submitBtn = form.querySelector('.btn-submit');
  const originalText = submitBtn.textContent;
  
  // Show loading state
  submitBtn.textContent = 'SENDING...';
  submitBtn.disabled = true;
  submitBtn.style.opacity = '0.7';
  
  // Get form data
  const formData = new FormData(form);
  
  // Make sure subject is included with the selected value
  const subjectSelect = document.getElementById('subject');
  if (subjectSelect) {
    const subjectValue = subjectSelect.value;
    formData.set('subject', subjectValue);
  }
  
  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData
    });
    
    const data = await response.json();
    
    if (data.success) {
      // Show success modal
      showModal();
      // Reset form
      form.reset();
      // Show success message
      showFormStatus('✅ Your message was sent successfully!', 'success');
    } else {
      // Show error message from API
      const errorMsg = data.message || 'Something went wrong. Please try again.';
      showFormStatus('❌ ' + errorMsg, 'error');
    }
  } catch (error) {
    // Show network error
    showFormStatus('❌ Network error. Please check your connection and try again.', 'error');
    console.error('Form submission error:', error);
  } finally {
    // Reset button state
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
    submitBtn.style.opacity = '1';
  }
});

// ============================================================
// SUCCESS MODAL
// ============================================================
function showModal() {
  const modal = document.getElementById('successModal');
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  
  // Auto-dismiss after 5 seconds
  clearTimeout(window.modalTimeout);
  window.modalTimeout = setTimeout(() => {
    closeModal();
  }, 5000);
}

function closeModal() {
  const modal = document.getElementById('successModal');
  modal.classList.remove('open');
  document.body.style.overflow = '';
  clearTimeout(window.modalTimeout);
}

// Close modal on click outside
document.getElementById('successModal').addEventListener('click', function(e) {
  if (e.target === this) {
    closeModal();
  }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeModal();
  }
});

// ============================================================
// FAQ ACCORDION
// ============================================================
function toggleAccordion(index) {
  const items = document.querySelectorAll('.faq-item');
  const answers = document.querySelectorAll('.faq-answer');
  const questions = document.querySelectorAll('.faq-question');
  
  const isOpen = answers[index].classList.contains('open');
  
  // Close all
  answers.forEach(ans => ans.classList.remove('open'));
  questions.forEach(q => q.classList.remove('active'));
  
  // Toggle selected
  if (!isOpen) {
    answers[index].classList.add('open');
    questions[index].classList.add('active');
  }
}

// ============================================================
// FADE-UP ANIMATIONS WITH INTERSECTION OBSERVER
// ============================================================
const fadeEls = document.querySelectorAll('.fade-up');
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

fadeEls.forEach(el => fadeObserver.observe(el));

// Add fade-up class to elements
document.querySelectorAll(
  '.contact-card, .form-container, .pp-item, .faq-item, .cta-glass, .connect-glass, .prayer-partnership-glass'
).forEach(el => {
  el.classList.add('fade-up');
  fadeObserver.observe(el);
});

// ============================================================
// 3D TILT EFFECT ON GLASS CARDS (MOUSE HOVER)
// ============================================================
document.querySelectorAll(
  '.contact-card, .form-container, .prayer-partnership-glass, .connect-glass, .cta-glass'
).forEach(card => {
  card.addEventListener('mousemove', function(e) {
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 25;
    const rotateY = (centerX - x) / 25;
    this.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  });
  
  card.addEventListener('mouseleave', function() {
    this.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)';
  });
});

// ============================================================
// FLOATING PARTICLES (Golden particles for hero)
// ============================================================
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
  
  for (let i = 0; i < 25; i++) {
    const particle = document.createElement('div');
    const size = Math.random() * 5 + 2;
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const duration = Math.random() * 15 + 10;
    const delay = Math.random() * 10;
    
    particle.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      background: radial-gradient(circle, #FFAE00, transparent 70%);
      border-radius: 50%;
      left: ${x}%;
      top: ${y}%;
      opacity: ${Math.random() * 0.3 + 0.05};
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
    0% { transform: translate(0, 0) scale(1); opacity: 0.05; }
    33% { transform: translate(${Math.random() * 80 - 40}px, ${Math.random() * 80 - 40}px) scale(1.2); opacity: 0.3; }
    66% { transform: translate(${Math.random() * 80 - 40}px, ${Math.random() * 80 - 40}px) scale(0.8); opacity: 0.15; }
    100% { transform: translate(${Math.random() * 80 - 40}px, ${Math.random() * 80 - 40}px) scale(1.1); opacity: 0.25; }
  }
`;
document.head.appendChild(particleStyles);

// Initialize particles after a short delay
setTimeout(createParticles, 500);

// ============================================================
// GLASS SHIMMER EFFECT ON CARDS
// ============================================================
document.querySelectorAll('.glass-shimmer').forEach(el => {
  el.classList.add('glass-shimmer');
});

// ============================================================
// CONSOLE WELCOME MESSAGE
// ============================================================
console.log('%c QOL ASAPH ', 'background: #FFAE00; color: #040404; font-size: 20px; font-weight: bold; padding: 10px;');
console.log('%c Raising pleasant incense to Yahweh with ancient sounds ', 'color: #FFAE00; font-size: 14px;');