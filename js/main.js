'use strict';

/* ============================================================
   Hamburger Menu Toggle
   ============================================================ */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('open');
  navLinks.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
  hamburger.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
});

// Close menu when a link is clicked
navLinks.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', '메뉴 열기');
  });
});

/* ============================================================
   Scroll: Nav Background
   ============================================================ */
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

/* ============================================================
   Active Nav Link (IntersectionObserver)
   ============================================================ */
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav__link[data-section]');

const sectionObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinkEls.forEach(link => {
          link.classList.toggle('active', link.dataset.section === entry.target.id);
        });
      }
    });
  },
  {
    rootMargin: `-${getComputedStyle(document.documentElement).getPropertyValue('--nav-height') || '64px'} 0px -60% 0px`,
    threshold: 0,
  }
);

sections.forEach(section => sectionObserver.observe(section));

/* ============================================================
   Fade-in Animation (IntersectionObserver)
   ============================================================ */
const fadeObserver = new IntersectionObserver(
  entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings inside the same parent
        const siblings = Array.from(entry.target.parentElement.querySelectorAll('.fade-in:not(.visible)'));
        const delay = siblings.indexOf(entry.target) * 80;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        fadeObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));

/* ============================================================
   Contact Form Validation & Submission
   ============================================================ */
const form = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const formFeedback = document.getElementById('formFeedback');

function getField(id) {
  return document.getElementById(id);
}

function showError(inputId, errorId, msg) {
  const input = getField(inputId);
  const error = getField(errorId);
  input.classList.add('error');
  error.textContent = msg;
}

function clearError(inputId, errorId) {
  const input = getField(inputId);
  const error = getField(errorId);
  input.classList.remove('error');
  error.textContent = '';
}

function validateForm() {
  let valid = true;

  const name = getField('name').value.trim();
  const email = getField('email').value.trim();
  const message = getField('message').value.trim();

  // Name
  if (!name) {
    showError('name', 'nameError', '이름을 입력해 주세요.');
    valid = false;
  } else if (name.length < 2) {
    showError('name', 'nameError', '이름은 2자 이상 입력해 주세요.');
    valid = false;
  } else {
    clearError('name', 'nameError');
  }

  // Email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) {
    showError('email', 'emailError', '이메일을 입력해 주세요.');
    valid = false;
  } else if (!emailRegex.test(email)) {
    showError('email', 'emailError', '올바른 이메일 형식으로 입력해 주세요.');
    valid = false;
  } else {
    clearError('email', 'emailError');
  }

  // Message
  if (!message) {
    showError('message', 'messageError', '메시지를 입력해 주세요.');
    valid = false;
  } else if (message.length < 10) {
    showError('message', 'messageError', '메시지는 10자 이상 입력해 주세요.');
    valid = false;
  } else {
    clearError('message', 'messageError');
  }

  return valid;
}

// Real-time error clear on input
['name', 'email', 'message'].forEach(id => {
  getField(id).addEventListener('input', () => {
    if (getField(id).classList.contains('error')) {
      clearError(id, `${id}Error`);
    }
    formFeedback.className = 'form__feedback';
    formFeedback.textContent = '';
  });
});

form.addEventListener('submit', async e => {
  e.preventDefault();

  if (!validateForm()) return;

  // Simulate async send
  submitBtn.disabled = true;
  submitBtn.textContent = '전송 중...';

  await new Promise(resolve => setTimeout(resolve, 1000));

  formFeedback.className = 'form__feedback success';
  formFeedback.textContent = '메시지가 성공적으로 전송되었습니다! 빠른 시일 내에 답장 드리겠습니다.';

  form.reset();
  submitBtn.disabled = false;
  submitBtn.textContent = '메시지 보내기';

  // Auto-clear feedback after 6 seconds
  setTimeout(() => {
    formFeedback.className = 'form__feedback';
    formFeedback.textContent = '';
  }, 6000);
});
