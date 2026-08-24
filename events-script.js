// PRELOADER
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  preloader.classList.add('hide');
});

// NAVBAR SCROLL
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 80);
});

// HAMBURGER
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// BACK TO TOP
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 300);
});
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// PROGRESS BAR
const progressBar = document.getElementById('progressBar');
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = (scrollTop / docHeight) * 100 + '%';
});

// COUNTDOWN
function updateCountdown() {
  const target = new Date();
  target.setMonth(target.getMonth() + 6);
  target.setDate(15);
  target.setHours(0, 0, 0, 0);
  const diff = target - new Date();
  if (diff <= 0) {
    ['cdDays','cdHours','cdMinutes','cdSeconds'].forEach(id => document.getElementById(id).textContent = '00');
    return;
  }
  const d = Math.floor(diff / (1000*60*60*24));
  const h = Math.floor((diff % (1000*60*60*24)) / (1000*60*60));
  const m = Math.floor((diff % (1000*60*60)) / (1000*60));
  const s = Math.floor((diff % (1000*60)) / 1000);
  document.getElementById('cdDays').textContent = String(d).padStart(2,'0');
  document.getElementById('cdHours').textContent = String(h).padStart(2,'0');
  document.getElementById('cdMinutes').textContent = String(m).padStart(2,'0');
  document.getElementById('cdSeconds').textContent = String(s).padStart(2,'0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

// ============================================================
// VIDEO MODAL - WATCH HIGHLIGHT
// ============================================================
let videoModal = null;
let videoPlayer = null;

function createVideoModal() {
  // Check if modal already exists
  if (document.getElementById('videoModal')) {
    return;
  }
  
  // Create modal container
  const modal = document.createElement('div');
  modal.id = 'videoModal';
  modal.className = 'video-modal';
  modal.innerHTML = `
    <div class="video-modal-content">
      <span class="video-modal-close" onclick="closeVideoModal()">&times;</span>
      <div class="video-modal-play-btn" id="videoPlayBtn" onclick="playVideo()">
        <i class="fas fa-play"></i>
      </div>
      <video id="highlightVideo" preload="metadata" controls>
        <source src="https://res.cloudinary.com/izxlyyn5/video/upload/v1787569255/GOHP_HIGHLIGHT_1.mp4" type="video/mp4">
        Your browser does not support the video tag.
      </video>
    </div>
  `;
  document.body.appendChild(modal);
  
  videoModal = document.getElementById('videoModal');
  videoPlayer = document.getElementById('highlightVideo');
  
  // Close modal on click outside
  modal.addEventListener('click', function(e) {
    if (e.target === this) {
      closeVideoModal();
    }
  });
  
  // Close on Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closeVideoModal();
    }
  });
  
  // Handle video events
  videoPlayer.addEventListener('play', function() {
    const playBtn = document.getElementById('videoPlayBtn');
    if (playBtn) playBtn.classList.add('hidden');
  });
  
  videoPlayer.addEventListener('pause', function() {
    const playBtn = document.getElementById('videoPlayBtn');
    if (playBtn) playBtn.classList.remove('hidden');
  });
  
  videoPlayer.addEventListener('ended', function() {
    const playBtn = document.getElementById('videoPlayBtn');
    if (playBtn) playBtn.classList.remove('hidden');
  });
}

function openVideoModal() {
  // Create modal if it doesn't exist
  if (!document.getElementById('videoModal')) {
    createVideoModal();
  }
  
  videoModal = document.getElementById('videoModal');
  videoPlayer = document.getElementById('highlightVideo');
  
  // Show modal
  videoModal.classList.add('open');
  document.body.style.overflow = 'hidden';
  
  // Reset video and show play button
  videoPlayer.currentTime = 0;
  const playBtn = document.getElementById('videoPlayBtn');
  if (playBtn) playBtn.classList.remove('hidden');
}

function closeVideoModal() {
  const modal = document.getElementById('videoModal');
  if (!modal) return;
  
  modal.classList.remove('open');
  document.body.style.overflow = '';
  
  // Pause video
  const video = document.getElementById('highlightVideo');
  if (video) {
    video.pause();
  }
}

function playVideo() {
  const video = document.getElementById('highlightVideo');
  if (video) {
    video.play();
    const playBtn = document.getElementById('videoPlayBtn');
    if (playBtn) playBtn.classList.add('hidden');
  }
}

// ============================================================
// LIGHTBOX
// ============================================================
function openLightbox(element) {
  const lightbox = document.getElementById('lightbox');
  const img = document.getElementById('lightboxImg');
  const imgElement = element.querySelector('img');
  if (imgElement && imgElement.src) {
    img.src = imgElement.src;
  } else {
    img.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Crect width="400" height="400" fill="%23FFAE00" opacity="0.2"/%3E%3Ctext x="200" y="200" font-family="Arial" font-size="24" fill="%23FFAE00" text-anchor="middle" dy=".3em"%3ENo Image%3C/text%3E%3C/svg%3E';
  }
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
document.getElementById('lightbox').addEventListener('click', function(e) {
  if (e.target === this) closeLightbox();
});

// ============================================================
// GALLERY TOGGLE
// ============================================================
let galleryExpanded = false;

function toggleGallery() {
  const hiddenItems = document.querySelectorAll('.gallery-item.hidden');
  const button = document.getElementById('toggleGalleryBtn');
  
  galleryExpanded = !galleryExpanded;
  
  if (galleryExpanded) {
    hiddenItems.forEach((item, index) => {
      setTimeout(() => {
        item.classList.add('show');
        // Trigger lazy loading for images when shown
        const img = item.querySelector('img');
        if (img && img.dataset.src) {
          img.src = img.dataset.src;
        }
      }, index * 30);
    });
    button.textContent = 'VIEW LESS IMAGES';
  } else {
    hiddenItems.forEach((item) => {
      item.classList.remove('show');
    });
    button.textContent = 'VIEW MORE IMAGES';
  }
}

// ============================================================
// DOMContentLoaded - Initialize video modal
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
  // Create video modal on load
  createVideoModal();
  
  // Set up WATCH HIGHLIGHT button
  const watchHighlightBtn = document.querySelector('.btn-recap');
  if (watchHighlightBtn) {
    watchHighlightBtn.addEventListener('click', function(e) {
      e.preventDefault();
      openVideoModal();
    });
  }
  
  console.log('Images optimized with fetchpriority attributes');
});

// ============================================================
// CONSOLE MESSAGE
// ============================================================
console.log('%c QOL ASAPH ', 'background: #FFAE00; color: #040404; font-size: 20px; font-weight: bold; padding: 10px;');
console.log('%c Raising pleasant incense to Yahweh with ancient sounds ', 'color: #FFAE00; font-size: 14px;');