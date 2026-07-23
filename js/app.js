/* ============================================
   Brand Chendra — App Logic
   ============================================ */

// Scroll reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.animate').forEach(el => observer.observe(el));

// Nav scroll state
window.addEventListener('scroll', () => {
  document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 50);
});

// Size guide tab switcher
function switchSizeTab(btn, category) {
  document.querySelectorAll('.size-tab').forEach(t => {
    t.classList.remove('active');
    t.setAttribute('aria-selected', 'false');
  });
  btn.classList.add('active');
  btn.setAttribute('aria-selected', 'true');

  document.querySelectorAll('.size-table').forEach(table => {
    table.style.display = 'none';
  });
  document.getElementById('size-' + category).style.display = 'table';
}

// Close modals on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', e => {
    if (e.target === overlay) overlay.classList.remove('active');
  });
});

// Close modals on Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active'));
  }
});

// Generic modal open/close
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// Quick View
function openQuickView(btn) {
  const card = btn.closest('.product-card');
  if (!card) return;
  const name = card.querySelector('.product-name')?.textContent || 'Product';
  const price = card.querySelector('.product-price')?.textContent || '';
  const imgEl = card.querySelector('.product-img img');
  const imgSrc = imgEl ? imgEl.src : '';
  const imgAlt = imgEl ? imgEl.alt : name;

  document.getElementById('qv-name').textContent = name;
  document.getElementById('qv-price').textContent = price;
  document.getElementById('qv-img').src = imgSrc;
  document.getElementById('qv-img').alt = imgAlt;

  openModal('quick-view-modal');
}

function closeQuickView() {
  closeModal('quick-view-modal');
}

// Subscribe handler
function handleSubscribe() {
  const input = document.getElementById('newsletter-email');
  const email = input ? input.value.trim() : '';
  if (email && email.includes('@')) {
    alert('Thank you for subscribing!');
    input.value = '';
  } else if (email) {
    alert('Please enter a valid email address.');
  } else {
    alert('Please enter your email address.');
  }
}
