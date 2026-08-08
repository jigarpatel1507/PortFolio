/* ==========================================================================
   JIGAR PATEL - PORTFOLIO INTERACTIVE LOGIC (VANILLA JS)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // ------------------------------------------------------------------------
  // 1. THEME TOGGLE (DARK / LIGHT MODE)
  // ------------------------------------------------------------------------
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeIcon = themeToggleBtn ? themeToggleBtn.querySelector('i') : null;
  const currentTheme = localStorage.getItem('portfolio-theme') || 'dark';

  if (currentTheme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
    if (themeIcon) themeIcon.className = 'bx bx-moon';
  } else {
    document.documentElement.setAttribute('data-theme', 'dark');
    if (themeIcon) themeIcon.className = 'bx bx-sun';
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const activeTheme = document.documentElement.getAttribute('data-theme');
      if (activeTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('portfolio-theme', 'light');
        if (themeIcon) themeIcon.className = 'bx bx-moon';
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('portfolio-theme', 'dark');
        if (themeIcon) themeIcon.className = 'bx bx-sun';
      }
    });
  }

  // ------------------------------------------------------------------------
  // 2. MOBILE NAVIGATION DRAWER
  // ------------------------------------------------------------------------
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
      const isExpanded = hamburger.classList.contains('active');
      hamburger.setAttribute('aria-expanded', isExpanded);
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ------------------------------------------------------------------------
  // 3. STICKY HEADER SHADOW ON SCROLL
  // ------------------------------------------------------------------------
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  });

  // ------------------------------------------------------------------------
  // 4. ACTIVE NAVIGATION LINK HIGHLIGHT ON SCROLL
  // ------------------------------------------------------------------------
  const sections = document.querySelectorAll('section[id]');
  
  function highlightNavOnScroll() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 100;
      const sectionId = current.getAttribute('id');
      const navLink = document.querySelector(`.nav-menu a[href*="${sectionId}"]`);

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLink?.classList.add('active');
      } else {
        navLink?.classList.remove('active');
      }
    });
  }

  window.addEventListener('scroll', highlightNavOnScroll);

  // ------------------------------------------------------------------------
  // 5. SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
  // ------------------------------------------------------------------------
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('active'));
  }

  // ------------------------------------------------------------------------
  // 6. PROJECT DETAILS MODAL
  // ------------------------------------------------------------------------
  const projectDetailsMap = {
    'task-manager': {
      title: 'Task Manager – Full-Stack MERN Web App',
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Redux Toolkit', 'JWT Authentication', 'REST APIs', 'Tailwind CSS'],
      description: 'A scalable task and workflow management application featuring interactive Kanban task boards, priority filtering, real-time status updates, and role-based access control.',
      features: [
        'Built responsive interactive task boards using React.js, Redux Toolkit, and Tailwind CSS.',
        'Engineered secure RESTful APIs with Node.js and Express.js for task creation, status updates, and priority tags.',
        'Implemented JWT-based user authentication, password encryption, and role-based route authorization.',
        'Designed MongoDB schemas with index optimization for fast queries across task boards and users.',
        'Followed modular component architecture and clean code principles.'
      ]
    },
    'easy-picker': {
      title: 'Easy Picker – Multi-Vendor eCommerce Web App',
      tech: ['React.js', 'TypeScript', 'Tailwind CSS', 'Redux Toolkit', 'Spring Boot', 'JWT', 'REST APIs', 'MySQL', 'Tomcat'],
      description: 'A full-stack enterprise multi-vendor e-commerce application designed to streamline seller management, product inventory, and customer transactions with role-based access control.',
      features: [
        'Built dynamic frontend UI with React, TypeScript, Tailwind CSS, and Redux Toolkit for seamless state management.',
        'Implemented robust Spring Boot RESTful API backend architecture integrated with MySQL data persistence.',
        'Secured application endpoints using JWT-based authentication and role-based authorization (Admin, Vendor, Customer).',
        'Implemented real-time cart handling, order fulfillment tracking, and catalog management.',
        'Followed MVC architecture and clean code principles to guarantee high performance and scalability.'
      ]
    }
  };

  const modalBackdrop = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalTitle = document.getElementById('modal-title');
  const modalTech = document.getElementById('modal-tech');
  const modalDesc = document.getElementById('modal-desc');
  const modalFeatures = document.getElementById('modal-features');
  const projectDetailButtons = document.querySelectorAll('.btn-view-details');

  projectDetailButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projectId = btn.getAttribute('data-project');
      const data = projectDetailsMap[projectId];

      if (data && modalBackdrop) {
        modalTitle.textContent = data.title;
        modalDesc.textContent = data.description;
        
        // Render tech tags
        modalTech.innerHTML = data.tech.map(t => `<span class="project-tag">${t}</span>`).join('');

        // Render features
        modalFeatures.innerHTML = data.features.map(f => `<li>${f}</li>`).join('');

        modalBackdrop.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  if (modalCloseBtn && modalBackdrop) {
    const closeModal = () => {
      modalBackdrop.classList.remove('active');
      document.body.style.overflow = '';
    };

    modalCloseBtn.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalBackdrop.classList.contains('active')) {
        closeModal();
      }
    });
  }

  // ------------------------------------------------------------------------
  // 7. CONTACT FORM SUBMISSION FEEDBACK
  // ------------------------------------------------------------------------
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      if (formStatus) {
        formStatus.textContent = 'Sending message...';
        formStatus.style.color = 'var(--accent-primary)';
      }
    });
  }
});