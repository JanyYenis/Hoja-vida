/* =====================================================
   CV — Jany Esteban Escobar
   Lógica con jQuery
   ===================================================== */

$(function () {

  /* ---------- Año en el footer ---------- */
  $('#year').text(new Date().getFullYear());

  /* ---------- Navbar: cambio de color al hacer scroll ---------- */
  $(window).on('scroll', function () {
    const sc = $(this).scrollTop();
    $('.navbar').toggleClass('scrolled', sc > 60);
    $('#toTop').toggleClass('show', sc > 400);
  });

  /* ---------- Scroll suave para enlaces internos ---------- */
  $('a[href^="#"]').on('click', function (e) {
    const href = $(this).attr('href');
    if (href.length > 1 && $(href).length) {
      e.preventDefault();
      $('html, body').animate({
        scrollTop: $(href).offset().top - 70
      }, 700);
      // Cierra navbar móvil
      const $coll = $('.navbar-collapse');
      if ($coll.hasClass('show')) {
        new bootstrap.Collapse($coll[0]).hide();
      }
    }
  });

  /* ---------- Botón volver arriba ---------- */
  $('#toTop').on('click', function () {
    $('html, body').animate({ scrollTop: 0 }, 600);
  });

  /* ---------- Descargar CV (simulado) ---------- */
  $('#downloadCV').on('click', function (e) {
    e.preventDefault();
    alert('📄 La descarga del CV se iniciará pronto (simulado).');
  });

  /* ---------- Efecto typewriter ---------- */
  const phrases = [
    'Desarrollador Full Stack',
    'Laravel · Flutter · Docker · Google Play',
    'Apasionado por las APIs',
    'Resuelvo problemas con código'
  ];
  let pIdx = 0, cIdx = 0, deleting = false;
  function type() {
    const current = phrases[pIdx];
    $('#typed').text(current.substring(0, cIdx));
    if (!deleting && cIdx < current.length) {
      cIdx++;
      setTimeout(type, 80);
    } else if (deleting && cIdx > 0) {
      cIdx--;
      setTimeout(type, 40);
    } else {
      deleting = !deleting;
      if (!deleting) pIdx = (pIdx + 1) % phrases.length;
      setTimeout(type, deleting ? 1500 : 300);
    }
  }
  type();

  /* ---------- Scroll reveal con IntersectionObserver ---------- */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        $(entry.target).addClass('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  $('.reveal').each(function () { observer.observe(this); });

  /* ---------- Animación barras de skills ---------- */
  const skillObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        $(entry.target).find('.fill').each(function () {
          const pct = $(this).data('pct');
          $(this).css('width', pct + '%');
        });
        skillObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  $('#skills .skill-card').each(function () { skillObs.observe(this); });

  /* ---------- Contadores animados ---------- */
  const counterObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const $el = $(entry.target);
        const target = +$el.data('target');
        const suffix = $el.data('suffix') || '';
        let count = 0;
        const step = Math.max(1, Math.ceil(target / 50));
        const timer = setInterval(() => {
          count += step;
          if (count >= target) { count = target; clearInterval(timer); }
          $el.text(count + suffix);
        }, 30);
        counterObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  $('.counter').each(function () { counterObs.observe(this); });

  /* ---------- Render dinámico de proyectos ---------- */
  const projects = [
    {
      name: 'GIJAC Message Business',
      icon: 'fa-comments',
      short: 'Plataforma de mensajería empresarial integrada con WhatsApp Business API.',
      full: 'Sistema multi-tenant para gestionar campañas masivas y atención al cliente en WhatsApp Business. Incluye plantillas, métricas, colas de envío y bot conversacional.',
      tech: ['Laravel', 'WhatsApp API', 'Redis', 'Docker', 'JS', 'WebSockets', 'MySQL', 'IA', 'FA2', 
        'SSO Google', 'SSO Outlook', 'Charts', 'Node', 'Reporte en Excel', 'Reporte en PDF', 'Google Play'],
      url: 'https://message-business.gijac.com'
    },
    {
      name: 'Whats King',
      icon: 'fa-crown',
      short: 'Suite de automatización para WhatsApp con bots inteligentes.',
      full: 'Aplicación que combina chatbots, segmentación de audiencias y embudos de venta para PYMES. Integrada con CRMs y pasarelas de pago.',
      tech: ['Laravel', 'JS', 'WebSockets', 'MySQL', 'WhatsApp API', 'Redis', 'FA2', 
        'SSO Google', 'SSO Outlook', 'Charts', 'Node', 'Reporte en Excel', 'Reporte en PDF',],
      url: 'https://whatsking.k2digital.co'
    },
    {
      name: 'KDrive',
      icon: 'fa-cloud-arrow-up',
      short: 'Sistema de gestión y almacenamiento de archivos en la nube.',
      full: 'Plataforma estilo Google Drive para empresas, con permisos granulares, versionado de archivos y previsualización integrada.',
      tech: ['Laravel', 'JS', 'MySQL', 'Google API', 'FA2', 'Charts', 'Gantt', 'Node'],
      url: 'https://drive.k2digital.co/login'
    },
    {
      name: 'SIPAC',
      icon: 'fa-shield-halved',
      short: 'Plataforma de reciclaje con reportes en tiempo real.',
      full: 'Sistema para registrar y monitorear actividades de reciclaje con dashboards en vivo, geolocalización de recolectores y reportes ambientales.',
      tech: ['Laravel', 'Oracle', 'JS', 'Charts', 'Node', 'Reporte en Excel', 'Reporte en PDF',],
      url: 'https://sipac2.usc.edu.co/login'
    },
    {
      name: 'Juego JGB',
      icon: 'fa-gamepad',
      short: 'Juego interactivo gamificado para fidelización de marca.',
      full: 'Experiencia gamificada multiplataforma con sistema de puntos, ranking en tiempo real y premios canjeables. Diseñada para campañas de marketing.',
      tech: ['Pusher 3', 'Firebase', 'JS', 'Node'],
    },
    {
      name: 'Kangoobot',
      icon: 'fa-robot',
      short: 'Bot conversacional con IA para atención al cliente.',
      full: 'Bot de atención automatizada con flujos personalizables, integración a CRM y métricas de satisfacción. Multicanal (WhatsApp, Web, SMS).',
      tech: ['Node', 'Laravel', 'AWS S3', 'PostgreSQL', 'Mailchimp', 'SSO Outlook', 'JS', 'Charts', 
        'Reporte en Excel', 'Reporte en PDF',],
      url: 'https://farma-de-colombia.kangoobot.com'
    },
    {
      name: 'Reciiclar',
      icon: 'fa-recycle',
      short: 'Plataforma para la administración y programación de recolección de materiales reciclables.',
      full: 'Plataforma para la administración y programación de recolección de materiales reciclables.',
      tech: ['Node', 'Laravel', 'React', 'SMS', 'Reporte en Excel', 'Reporte en PDF', 'MySql'],
      url: 'https://web.ekomeritos.org/login'
    },
    {
      name: 'Cuida',
      icon: 'fa-heart-pulse',
      short: 'Plataforma para la administración y programación de recolección de materiales reciclables.',
      full: 'Plataforma para la administración y programación de recolección de materiales reciclables.',
      tech: ['Flutter', 'Dark', 'Firebase'],
      url: 'https://gijac.com/cuida'
    }
  ];

  const $grid = $('#projectsGrid');
  projects.forEach((p, i) => {
    const card = `
      <div class="col-md-6 col-lg-4 reveal">
        <div class="project-card">
          <div class="project-icon"><i class="fa-solid ${p.icon}"></i></div>
          <h5>${p.name}</h5>
          <p>${p.short}</p>
          <button class="btn btn-outline-neon btn-sm view-project" data-idx="${i}">
            Ver más <i class="fa-solid fa-arrow-right ms-1"></i>
          </button>
        </div>
      </div>`;
    $grid.append(card);
  });

  // Re-observar nuevas cards reveal
  $('#projectsGrid .reveal').each(function () { observer.observe(this); });

  // Modal de proyectos
  const projectModal = new bootstrap.Modal('#projectModal');
  $(document).on('click', '.view-project', function () {
    const p = projects[$(this).data('idx')];
    $('#projectModalTitle').text(p.name);
    $('#projectModalBody').html(`
      <p>${p.full}</p>
      <h6 class="text-neon mt-3">Tecnologías</h6>
      <div class="badges">
        ${p.tech.map(t => `<span class="tech-badge">${t}</span>`).join('')}
      </div>
    `);
    if (p.url) {
      $('#projectModalLink').attr('href', p.url).show();
    } else {
      $('#projectModalLink').hide();
    }
    projectModal.show();
  });

  /* ---------- Validación formulario de contacto ---------- */
  $('#contactForm').on('submit', function (e) {
    e.preventDefault();
    const form = this;
    let valid = true;

    // Validaciones manuales
    const $name = $('#name'), $email = $('#email'), $msg = $('#message');
    const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    [$name, $email, $msg].forEach($f => $f.removeClass('is-invalid'));

    if ($name.val().trim().length < 2) { $name.addClass('is-invalid'); valid = false; }
    if (!emailRx.test($email.val().trim())) { $email.addClass('is-invalid'); valid = false; }
    if ($msg.val().trim().length < 10) { $msg.addClass('is-invalid'); valid = false; }

    if (!valid) return;

    // "Envío" simulado
    $('#formAlert').removeClass('d-none').hide().fadeIn();
    form.reset();
    setTimeout(() => $('#formAlert').fadeOut(), 4000);
  });

  /* ---------- Partículas animadas en hero ---------- */
  const canvas = document.getElementById('particles');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let w, h, particles = [];

    function resize() {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    }
    resize();
    $(window).on('resize', resize);

    const COUNT = window.innerWidth < 768 ? 35 : 70;
    for (let i = 0; i < COUNT; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2 + 0.5,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5
      });
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      // partículas
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0,198,255,0.7)';
        ctx.fill();
      });
      // líneas
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx*dx + dy*dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0,198,255,${0.15 * (1 - dist/120)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    }
    draw();
  }
});
