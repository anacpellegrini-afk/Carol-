/* ============================================================
   HEADER: scroll state
   ============================================================ */
const header = document.getElementById('header');

const handleScroll = () => {
  if (window.scrollY > 60) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
};

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

/* ============================================================
   MOBILE NAV
   ============================================================ */
const navToggle = document.getElementById('navToggle');
const navMenu   = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

navMenu.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    document.body.style.overflow = '';
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

/* ============================================================
   ACTIVE NAV LINK on scroll
   ============================================================ */
const sections   = document.querySelectorAll('section[id]');
const navLinks   = document.querySelectorAll('.nav__link:not(.nav__link--cta)');

const activateLink = () => {
  const scrollY = window.scrollY;

  sections.forEach(section => {
    const top    = section.offsetTop - 120;
    const bottom = top + section.offsetHeight;
    const id     = section.getAttribute('id');

    if (scrollY >= top && scrollY < bottom) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        }
      });
    }
  });
};

window.addEventListener('scroll', activateLink, { passive: true });

/* ============================================================
   INTERSECTION OBSERVER: fade-in animations
   ============================================================ */
const animateTargets = document.querySelectorAll(
  '.about__grid > *, .education__block, .services__card, ' +
  '.philosophy__belief, .contact__grid > *, .section__header'
);

animateTargets.forEach(el => el.classList.add('fade-in'));

const observer = new IntersectionObserver(
  entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

animateTargets.forEach(el => observer.observe(el));

/* ============================================================
   CONTACT FORM: WhatsApp redirect
   ============================================================ */
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();

    const name    = document.getElementById('name').value.trim();
    const phone   = document.getElementById('phone').value.trim();
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value.trim();

    if (!name || !phone || !subject) {
      alert('Por favor, preencha os campos obrigatórios.');
      return;
    }

    const subjectLabels = {
      'saude-mulher':   'Saúde da Mulher',
      'oncologia':      'Suporte Oncológico',
      'emagrecimento':  'Emagrecimento',
      'massa-muscular': 'Ganho de Massa Muscular',
      'outro':          'Outro assunto',
    };

    const text = encodeURIComponent(
      `Olá, Fernanda! Me chamo ${name}.\n\n` +
      `Assunto: ${subjectLabels[subject] || subject}\n` +
      (message ? `Mensagem: ${message}\n\n` : '\n') +
      `Meu contato: ${phone}`
    );

    // Replace with actual WhatsApp number
    const waNumber = '5519000000000';
    window.open(`https://wa.me/${waNumber}?text=${text}`, '_blank');

    contactForm.classList.add('submitted');

    const formFields = contactForm.querySelector('.form__fields');
    if (!formFields) {
      const allFields = contactForm.querySelectorAll(
        '.contact__form-title, .form__group, button, .form__note'
      );
      allFields.forEach(el => (el.style.display = 'none'));
    }

    const success = document.createElement('div');
    success.className = 'form__success';
    success.innerHTML = `
      <div class="form__success-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <h4>Mensagem enviada!</h4>
      <p>Você será redirecionado para o WhatsApp para finalizar o contato.</p>
    `;

    contactForm.appendChild(success);
    success.style.display = 'flex';
  });
}

/* ============================================================
   SMOOTH SCROLL offset (compensate fixed header)
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = header.offsetHeight + 16;
    const top    = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ============================================================
   PHONE MASK
   ============================================================ */
const phoneInput = document.getElementById('phone');

if (phoneInput) {
  phoneInput.addEventListener('input', e => {
    let v = e.target.value.replace(/\D/g, '').slice(0, 11);
    if (v.length > 6) {
      v = `(${v.slice(0,2)}) ${v.slice(2,7)}-${v.slice(7)}`;
    } else if (v.length > 2) {
      v = `(${v.slice(0,2)}) ${v.slice(2)}`;
    }
    e.target.value = v;
  });
}
