(function() {
  'use strict';

  // ----- PRELOADER -----
  window.addEventListener('load', function() {
    document.getElementById('preloader').classList.add('hide');
    checkReleaseStatus();
  });

  // ----- NAVBAR SCROLL + ACTIVE LINK -----
  var navbar = document.getElementById('navbar');
  var navLinks = document.querySelectorAll('.nav-links a');
  var sections = document.querySelectorAll('section[id]');
  
  window.addEventListener('scroll', function() {
    var scrollY = window.scrollY;
    // navbar background
    if (scrollY > 60) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');

    // active link
    var current = '';
    sections.forEach(function(sec) {
      var top = sec.offsetTop - 100;
      if (scrollY >= top) current = sec.getAttribute('id');
    });
    navLinks.forEach(function(link) {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) link.classList.add('active');
    });

    // back to top button
    var btn = document.getElementById('backToTop');
    if (scrollY > 500) btn.classList.add('visible');
    else btn.classList.remove('visible');
  });

  // ----- HAMBURGER -----
  var hamburger = document.getElementById('hamburger');
  var navList = document.getElementById('navLinks');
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

  // ----- COUNTDOWN (target Aug 24, 2026 18:00:00) -----
  var target = new Date('August 24, 2026 18:00:00').getTime();
  
  function updateCountdown() {
    var now = Date.now();
    var diff = target - now;
    var isReleased = diff <= 0;
    
    if (isReleased) {
      document.getElementById('days').textContent = '00';
      document.getElementById('hours').textContent = '00';
      document.getElementById('minutes').textContent = '00';
      document.getElementById('seconds').textContent = '00';
      showReleaseActions();
    } else {
      var days = Math.floor(diff / (1000 * 60 * 60 * 24));
      var hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      var mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      var secs = Math.floor((diff % (1000 * 60)) / 1000);
      document.getElementById('days').textContent = String(days).padStart(2, '0');
      document.getElementById('hours').textContent = String(hours).padStart(2, '0');
      document.getElementById('minutes').textContent = String(mins).padStart(2, '0');
      document.getElementById('seconds').textContent = String(secs).padStart(2, '0');
    }
  }

  function showReleaseActions() {
    var preSaveBtn = document.getElementById('preSaveBtn');
    var streamBtn = document.getElementById('streamBtn');
    var watchVideoBtn = document.getElementById('watchVideoBtn');
    
    if (preSaveBtn) {
      preSaveBtn.style.display = 'none';
    }
    if (streamBtn) {
      streamBtn.style.display = 'inline-block';
    }
    if (watchVideoBtn) {
      watchVideoBtn.style.display = 'inline-block';
    }
  }

  function checkReleaseStatus() {
    var now = Date.now();
    if (now >= target) {
      showReleaseActions();
      // Update countdown to show zeros
      document.getElementById('days').textContent = '00';
      document.getElementById('hours').textContent = '00';
      document.getElementById('minutes').textContent = '00';
      document.getElementById('seconds').textContent = '00';
    }
  }

  // Initial call
  updateCountdown();
  // Update every second
  setInterval(updateCountdown, 1000);

  // ----- FAQ ACCORDION (only one open) -----
  var faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function(item) {
    var question = item.querySelector('.faq-question');
    var answer = item.querySelector('.faq-answer');
    var icon = question.querySelector('i');
    question.addEventListener('click', function() {
      var isOpen = answer.classList.contains('open');
      // close all
      document.querySelectorAll('.faq-answer').forEach(function(a) {
        a.classList.remove('open');
      });
      document.querySelectorAll('.faq-question i').forEach(function(ic) {
        ic.className = 'fas fa-plus';
      });
      if (!isOpen) {
        answer.classList.add('open');
        icon.className = 'fas fa-minus';
      }
    });
  });

  // ----- SCROLL FADE (Intersection Observer) -----
  var fadeEls = document.querySelectorAll('.fade-up');
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15 });
  fadeEls.forEach(function(el) {
    observer.observe(el);
  });

})();