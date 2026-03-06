// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const href = a.getAttribute('href');
    if (!href || href === '#') return;
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Reveal on scroll with stagger
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('is-in');
      }, index * 50);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// Cursor glow effect (desktop only)
const cursorGlow = document.getElementById('cursorGlow');

if (cursorGlow && window.matchMedia('(pointer: fine)').matches) {
  let mouseX = 0, mouseY = 0;
  let glowX = 0, glowY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateGlow() {
    glowX += (mouseX - glowX) * 0.1;
    glowY += (mouseY - glowY) * 0.1;
    cursorGlow.style.left = glowX + 'px';
    cursorGlow.style.top = glowY + 'px';
    requestAnimationFrame(animateGlow);
  }

  animateGlow();

  // Show/hide glow on mouse enter/leave
  document.addEventListener('mouseenter', () => {
    cursorGlow.style.opacity = '1';
  });

  document.addEventListener('mouseleave', () => {
    cursorGlow.style.opacity = '0';
  });
} else if (cursorGlow) {
  cursorGlow.style.display = 'none';
}

// Parallax effect on hero video
const heroVideo = document.querySelector('.hero__video');

if (heroVideo && window.matchMedia('(pointer: fine)').matches) {
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * 0.3;
    heroVideo.style.transform = `scale(1.05) translateY(${rate}px)`;
  }, { passive: true });
}

// Nav background on scroll
const nav = document.querySelector('.nav');

if (nav) {
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 100) {
      nav.style.background = 'rgba(0,0,0,.9)';
    } else {
      nav.style.background = 'rgba(0,0,0,.7)';
    }
  }, { passive: true });
}

// Add magnetic effect to buttons
document.querySelectorAll('.btn, .pill').forEach((btn) => {
  if (!window.matchMedia('(pointer: fine)').matches) return;

  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
  });

  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'translate(0, 0)';
  });
});

// Typing effect for kicker (optional enhancement)
const kicker = document.querySelector('.kicker');
if (kicker) {
  const text = kicker.textContent;
  kicker.textContent = '';
  kicker.style.opacity = '1';
  
  let i = 0;
  const typeWriter = () => {
    if (i < text.length) {
      kicker.textContent += text.charAt(i);
      i++;
      setTimeout(typeWriter, 50);
    }
  };
  
  // Start typing after a short delay
  setTimeout(typeWriter, 500);
}
