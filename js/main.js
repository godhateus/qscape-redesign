document.addEventListener('DOMContentLoaded', function() {
  const modal = document.getElementById('priceModal');
  if (modal) {
    modal.style.display = 'none';
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
});


document.querySelector('.hamburger')?.addEventListener('click', function() {
  const nav = document.querySelector('.header-nav');
  if (nav) {
    nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
  }
});


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

const modal = document.getElementById('priceModal');
const openModalBtns = document.querySelectorAll('.open-modal-btn');
const closeModalBtn = document.getElementById('closeModalBtn');

function openModal() {
  if (modal) {
    modal.style.display = 'flex';
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal() {
  if (modal) {
    modal.style.display = 'none';
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
}

openModalBtns.forEach(btn => {
  btn.addEventListener('click', function(e) {
    e.preventDefault();
    openModal();
  });
});

closeModalBtn?.addEventListener('click', function(e) {
  e.preventDefault();
  closeModal();
});

modal?.addEventListener('click', function(e) {
  if (e.target === modal) closeModal();
});

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape' && modal?.classList.contains('active')) {
    closeModal();
  }
});

const priceForm = document.getElementById('priceForm');
priceForm?.addEventListener('submit', function(e) {
  e.preventDefault();
  alert('Спасибо! Ваша заявка принята.');
  closeModal();
  priceForm.reset();
});

document.getElementById('phone')?.addEventListener('input', function(e) {
  let value = e.target.value.replace(/\D/g, '');
  if (value.length > 0) {
    if (value[0] === '7' || value[0] === '8') value = value.substring(1);
    let formatted = '+7 ';
    if (value.length > 0) formatted += '(' + value.substring(0, 3);
    if (value.length >= 4) formatted += ') ' + value.substring(3, 6);
    if (value.length >= 7) formatted += '-' + value.substring(6, 8);
    if (value.length >= 9) formatted += '-' + value.substring(8, 10);
    e.target.value = formatted;
  }
});