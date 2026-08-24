// ============================================================
// HEALTHMEDIQ — INTERACTIVE LAYER
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- NAV: scroll shadow + mobile menu ---------- */
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.style.boxShadow = window.scrollY > 20 ? '0 10px 30px rgba(0,0,0,0.25)' : 'none';
  });
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

  /* ---------- LANGUAGE TOGGLE (EN / HI demo) ---------- */
  const langToggle = document.getElementById('langToggle');
  const translations = {
    '.hero-title': { en: 'Nurse staffing,<br>compressed from <span class="strike">hours</span> to <span class="hero-highlight">minutes.</span>', hi: 'नर्स स्टाफिंग,<br><span class="strike">घंटों</span> से <span class="hero-highlight">मिनटों</span> में।' },
    '.hero-sub': { en: 'HealthMediQ is the corporate portal hospitals use to book verified nurses, watch every shift live, and settle invoices without a single surprise line item.', hi: 'हेल्थमीडीक्यू वह कॉर्पोरेट पोर्टल है जिससे अस्पताल वेरिफाइड नर्स बुक करते हैं, हर शिफ्ट लाइव देखते हैं और बिना किसी छिपे शुल्क के इनवॉइस चुकाते हैं।' }
  };
  let isHindi = false;
  langToggle.addEventListener('click', () => {
    isHindi = !isHindi;
    document.querySelector('.lang-en').classList.toggle('active', !isHindi);
    document.querySelector('.lang-hi').classList.toggle('active', isHindi);
    Object.entries(translations).forEach(([sel, val]) => {
      const el = document.querySelector(sel);
      if (el) el.innerHTML = isHindi ? val.hi : val.en;
    });
    showToast('Language switched', isHindi ? 'भाषा बदल दी गई' : 'Now showing English');
  });

  /* ---------- HERO STAT COUNTERS ---------- */
  const counters = document.querySelectorAll('.stat-num');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  counters.forEach(c => counterObserver.observe(c));

  function animateCounter(el) {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    const isDecimal = target % 1 !== 0;
    let current = 0;
    const steps = 40;
    const increment = target / steps;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = prefix + (isDecimal ? current.toFixed(1) : Math.round(current)) + suffix;
    }, 30);
  }

  /* ---------- EKG LINE AMBIENT ANIMATION ---------- */
  const ekgPath = document.getElementById('ekgPath');
  if (ekgPath) {
    let offset = 0;
    function animateEkg() {
      offset -= 2;
      if (offset < -1600) offset = 0;
      ekgPath.style.transform = `translateX(${offset}px)`;
      requestAnimationFrame(animateEkg);
    }
    animateEkg();
  }

  /* ---------- SCROLL REVEAL ---------- */
  const revealTargets = document.querySelectorAll('.section, .module-card, .sec-card, .roadmap-card');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  revealTargets.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity .6s ease, transform .6s ease';
    revealObserver.observe(el);
  });
  // Sections should not start invisible above the fold before JS mounts observer — fade in hero immediately
  document.querySelector('.hero').style.opacity = '1';
  document.querySelector('.hero').style.transform = 'none';

  /* ============================================================
     DASHBOARD KPI CARDS
  ============================================================ */
  const kpis = [
    { num: '3', color: '#0891B2', label: 'Active Nurses Today', sub: 'ICU ×2, Gen Ward ×1' },
    { num: '2', color: '#EA580C', label: 'Pending Requests', sub: 'Awaiting admin review' },
    { num: '₹18,400', color: '#7C3AED', label: 'This Month Spend', sub: '₹4,480 outstanding' },
    { num: '5', color: '#16A34A', label: 'Shifts Next 7 Days', sub: 'Next: Tomorrow 7AM' },
    { num: '4.8 / 5', color: '#D97706', label: 'Avg Nurse Rating', sub: 'From 24 reviews' }
  ];
  const dashKpis = document.getElementById('dashKpis');
  dashKpis.innerHTML = kpis.map(k => `
    <div class="kpi-card" style="border-top-color:${k.color}">
      <div class="kpi-num" style="color:${k.color}">${k.num}</div>
      <div class="kpi-label">${k.label}</div>
      <div class="kpi-sub">${k.sub}</div>
    </div>
  `).join('');
  dashKpis.querySelectorAll('.kpi-card').forEach((card, i) => {
    card.addEventListener('click', () => showToast(kpis[i].label, 'Opens the full module in the live product'));
  });

  /* ---------- MINI CALENDAR (7 day strip) ---------- */
  const miniCal = document.getElementById('miniCal');
  const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const dotColors = [['#0891B2'],['#0891B2','#64748B'],[],['#7C3AED'],['#DC2626'],[],[]];
  miniCal.innerHTML = days.map((d, i) => `
    <div class="mini-cal-day ${i===2 ? 'today':''}">
      <span class="d">${18+i}</span>
      <div class="dots">${(dotColors[i]||[]).map(c=>`<span style="background:${c}"></span>`).join('') || '<span style="background:transparent"></span>'}</div>
    </div>
  `).join('');
  miniCal.querySelectorAll('.mini-cal-day').forEach(day => {
    day.addEventListener('click', () => showToast('Shift Calendar', `Opening daily view for ${day.querySelector('.d').textContent} Feb`));
  });

  document.getElementById('dashBookBtn').addEventListener('click', () => scrollToBooking());
  document.getElementById('bellBtn').addEventListener('click', () => showToast('Notifications', '3 unread — Priya assigned, invoice due, rating pending'));

  /* ============================================================
     BOOKING WIZARD
  ============================================================ */
  const NURSES = [
    { name:'Priya Sharma', initials:'PS', cat:'GNM Experienced', loc:'Dharampeth, Nagpur · 2.1 km', rating:'4.9 (28 reviews)', price:600, avail:'Available' },
    { name:'Sunita Devi', initials:'SD', cat:'GNM Experienced', loc:'Sadar, Nagpur · 3.4 km', rating:'4.7 (19 reviews)', price:580, avail:'Available' },
    { name:'Reena Patil', initials:'RP', cat:'BSc Nursing ICU', loc:'Civil Lines, Nagpur · 1.8 km', rating:'4.9 (31 reviews)', price:720, avail:'Partial' }
  ];

  let currentStep = 1;
  let selectedNurse = null;
  let nurseCount = 1;

  const steps = document.querySelectorAll('.wstep');
  const panels = document.querySelectorAll('.wpanel');

  function goToStep(n) {
    currentStep = n;
    steps.forEach(s => {
      const step = parseInt(s.dataset.step);
      s.classList.remove('active','done');
      if (step === n) s.classList.add('active');
      else if (step < n) s.classList.add('done');
    });
    panels.forEach(p => p.classList.remove('active'));
    document.getElementById(`wpanel-${n}`).classList.add('active');
    document.getElementById('booking').scrollIntoView({ behavior:'smooth', block:'start' });
  }

  function scrollToBooking(){
    goToStep(1);
    document.getElementById('booking').scrollIntoView({behavior:'smooth'});
  }

  // Step 1 interactions
  document.getElementById('stepMinus').addEventListener('click', () => {
    nurseCount = Math.max(1, nurseCount - 1);
    document.getElementById('f-count').value = nurseCount;
  });
  document.getElementById('stepPlus').addEventListener('click', () => {
    nurseCount = Math.min(10, nurseCount + 1);
    document.getElementById('f-count').value = nurseCount;
  });
  document.querySelectorAll('#shiftDuration button').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#shiftDuration button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
  document.querySelectorAll('#specChips button').forEach(btn => {
    btn.addEventListener('click', () => btn.classList.toggle('active'));
  });

  document.getElementById('toStep2').addEventListener('click', () => {
    const city = document.getElementById('f-city').value;
    document.getElementById('resultCity').textContent = city;
    renderNurseGrid();
    goToStep(2);
  });

  function renderNurseGrid() {
    const grid = document.getElementById('nurseGrid');
    grid.innerHTML = NURSES.map((n, i) => `
      <div class="nurse-search-card" data-idx="${i}">
        <span class="nsc-avail">${n.avail}</span>
        <div class="nsc-top">
          <div class="nsc-avatar">${n.initials}</div>
          <div>
            <div class="nsc-name">${n.name}</div>
            <div class="nsc-cat">${n.cat}</div>
            <div class="nsc-loc">📍 ${n.loc}</div>
            <div class="nsc-rating">⭐ ${n.rating}</div>
          </div>
        </div>
        <div class="nsc-price-row">
          <div class="nsc-price">₹${n.price}<span>8‑hour shift</span></div>
          <button class="nsc-pick" type="button">Select</button>
        </div>
      </div>
    `).join('');
    grid.querySelectorAll('.nurse-search-card').forEach(card => {
      card.addEventListener('click', () => {
        grid.querySelectorAll('.nurse-search-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        selectedNurse = NURSES[parseInt(card.dataset.idx)];
        document.getElementById('toStep3').disabled = false;
      });
    });
  }

  document.getElementById('backTo1').addEventListener('click', () => goToStep(1));
  document.getElementById('backTo2').addEventListener('click', () => goToStep(2));

  document.getElementById('toStep3').addEventListener('click', () => {
    if (!selectedNurse) return;
    document.getElementById('reviewNurse').textContent = selectedNurse.name;
    document.getElementById('reviewCategory').textContent = selectedNurse.cat;
    document.getElementById('reviewHospital').textContent = document.getElementById('f-hospital').value || 'City Hospital, Nagpur';
    document.getElementById('reviewRate').textContent = `₹${selectedNurse.price} / 8h shift`;
    document.getElementById('reviewTotal').textContent = `₹${(selectedNurse.price * 7).toLocaleString('en-IN')} (7 shifts)`;
    goToStep(3);
  });

  document.getElementById('submitBooking').addEventListener('click', () => {
    const id = `HMQ-2026-${Math.floor(1000 + Math.random()*8999)}`;
    document.getElementById('genRequestId').textContent = id;
    goToStep(4);
    showToast('Request submitted', `${id} — admin will review within 4 hours`);
    launchConfetti();
  });

  document.getElementById('copyId').addEventListener('click', () => {
    const id = document.getElementById('genRequestId').textContent;
    navigator.clipboard?.writeText(id).catch(()=>{});
    showToast('Copied', id + ' copied to clipboard');
  });

  document.getElementById('bookAnother').addEventListener('click', () => {
    selectedNurse = null;
    document.getElementById('toStep3').disabled = true;
    goToStep(1);
  });

  /* ---------- simple confetti burst on success ---------- */
  function launchConfetti() {
    const colors = ['#EA580C','#0891B2','#5EEAD4','#16A34A','#D97706'];
    for (let i = 0; i < 40; i++) {
      const piece = document.createElement('div');
      piece.style.cssText = `
        position:fixed; top:-10px; left:${Math.random()*100}vw; width:8px; height:8px;
        background:${colors[Math.floor(Math.random()*colors.length)]};
        z-index:500; border-radius:2px; pointer-events:none;
        transform:rotate(${Math.random()*360}deg);
      `;
      document.body.appendChild(piece);
      const duration = 2200 + Math.random()*1400;
      const drift = (Math.random()-0.5) * 200;
      piece.animate([
        { transform: `translate(0,0) rotate(0deg)`, opacity: 1 },
        { transform: `translate(${drift}px, 100vh) rotate(720deg)`, opacity: 0 }
      ], { duration, easing: 'cubic-bezier(.25,.46,.45,.94)' });
      setTimeout(() => piece.remove(), duration + 50);
    }
  }

  /* ============================================================
     MODULES GRID
  ============================================================ */
  const MODULES = [
    { icon:'📊', name:'Dashboard', desc:'Hospital nerve centre — KPIs, active nurses and requests in one screen, max one click to any action.' },
    { icon:'🔍', name:'Search & Book', desc:'4‑step wizard: requirement → nurse discovery → review → confirmation, with live rate‑card pricing.' },
    { icon:'📋', name:'My Requests', desc:'Full lifecycle tracking across 6 tabs — pending, assigned, active, completed, cancelled and drafts.' },
    { icon:'🟢', name:'Active Nurses', desc:'Real‑time duty monitoring with shift progress bars, call/WhatsApp actions and issue reporting.' },
    { icon:'📅', name:'Shift Calendar', desc:'Monthly, weekly, daily and list views with colour‑coded categories and one‑click booking on empty slots.' },
    { icon:'💳', name:'Billing & Payments', desc:'Invoices, payment history, outstanding dues with ageing buckets, and a hospital‑specific rate card.' },
    { icon:'📈', name:'Reports & Analytics', desc:'6 report types — staffing, nurse usage, spend, SLA tracking, shift patterns and department breakdowns.' },
    { icon:'⭐', name:'Feedback System', desc:'6‑dimension nurse ratings, highlight tags, private admin notes and AI sentiment pattern detection.' },
    { icon:'🏥', name:'My Organization', desc:'Hospital profile, contacts, multi‑user access matrix, contracts, documents and preferences — 7 tabs.' },
    { icon:'🎧', name:'Support & Helpdesk', desc:'Phone, WhatsApp, email and a 24/7 emergency line, plus a full ticketing system with SLA‑based priority.' }
  ];
  const moduleGrid = document.getElementById('moduleGrid');
  moduleGrid.innerHTML = MODULES.map((m, i) => `
    <div class="module-card" data-idx="${i}">
      <div class="module-num">M${i+1}</div>
      <div class="module-icon">${m.icon}</div>
      <div class="module-name">${m.name}</div>
      <div class="module-desc">${m.desc}</div>
    </div>
  `).join('');
  moduleGrid.querySelectorAll('.module-card').forEach(card => {
    card.addEventListener('click', () => card.classList.toggle('open'));
  });

  /* ============================================================
     DESIGN SYSTEM — COLOUR SWATCHES
  ============================================================ */
  const SWATCHES = [
    { name:'Primary Teal', hex:'#0891B2' },
    { name:'Secondary Orange', hex:'#EA580C' },
    { name:'Success Green', hex:'#16A34A' },
    { name:'Warning Amber', hex:'#D97706' },
    { name:'Danger Red', hex:'#DC2626' },
    { name:'Info Blue', hex:'#2563EB' },
    { name:'Dark Navy', hex:'#1E293B' },
    { name:'Gray', hex:'#64748B' },
    { name:'Slate', hex:'#334155' },
    { name:'Teal Dark', hex:'#0E7490' },
    { name:'Purple (BSc)', hex:'#7C3AED' },
    { name:'Background', hex:'#F8FAFC' }
  ];
  document.getElementById('swatchGrid').innerHTML = SWATCHES.map(s => `
    <div class="swatch">
      <div class="swatch-color" style="background:${s.hex}"></div>
      <div class="swatch-info">
        <span class="swatch-name">${s.name}</span>
        <span class="swatch-hex">${s.hex}</span>
      </div>
    </div>
  `).join('');

  /* ============================================================
     ROADMAP
  ============================================================ */
  const PHASES = [
    { phase:'Phase 1 · MVP', time:'Month 1–3', modules:'M1 Dashboard · M2 Search · M3 Requests · M6 Billing · M10 Support', metric:'Target: 50+ hospitals · ₹5L monthly GMV' },
    { phase:'Phase 2 · Growth', time:'Month 4–6', modules:'M4 Active Nurses · M5 Calendar · M7 Reports · M8 Feedback', metric:'Target: 200+ hospitals · 4.5+ app rating' },
    { phase:'Phase 3 · Scale', time:'Month 7–9', modules:'M9 Organization · Long‑Term Contracts · Mobile App', metric:'Target: 500+ hospitals · ₹50L monthly GMV' }
  ];
  document.getElementById('roadmapTrack').innerHTML = PHASES.map(p => `
    <div class="roadmap-card">
      <div class="roadmap-phase">${p.time}</div>
      <div class="roadmap-title">${p.phase}</div>
      <div class="roadmap-modules">${p.modules}</div>
      <div class="roadmap-metric">${p.metric}</div>
    </div>
  `).join('');

  const STACK = [
    { layer:'Frontend Web', tech:'React 18 + TypeScript' },
    { layer:'Styling', tech:'Tailwind CSS' },
    { layer:'Mobile App', tech:'React Native' },
    { layer:'Backend API', tech:'Node.js + Express' },
    { layer:'Database', tech:'PostgreSQL 15' },
    { layer:'Cache / Queue', tech:'Redis 7' },
    { layer:'Auth', tech:'JWT + OTP (MSG91)' },
    { layer:'Storage', tech:'AWS S3 (Mumbai)' },
    { layer:'Payments', tech:'Razorpay' },
    { layer:'Realtime', tech:'Socket.io' },
    { layer:'Hosting', tech:'AWS ap‑south‑1' },
    { layer:'Monitoring', tech:'CloudWatch + Sentry' }
  ];
  document.getElementById('stackGrid').innerHTML = STACK.map(s => `
    <div class="stack-item">
      <div class="stack-layer">${s.layer}</div>
      <div class="stack-tech">${s.tech}</div>
    </div>
  `).join('');

  /* ============================================================
     DOCS ACCORDION — full blueprint reference
  ============================================================ */
  const DOCS = [
    { title:'Part A — Platform Objective & User Types', body:`
      <p><strong>Core goal:</strong> compress nurse booking time from hours to minutes via a 4‑step wizard, automated matching, digital agreements and transparent billing.</p>
      <table><tr><th>Role</th><th>Can do</th><th>Cannot do</th></tr>
      <tr><td>Full Admin</td><td>Everything across all 10 modules</td><td>Nothing restricted</td></tr>
      <tr><td>Booking Manager</td><td>Book, track, manage nurses, view reports</td><td>Pay invoices, manage users, sign contracts</td></tr>
      <tr><td>Ward Manager</td><td>View nurses, report issues, submit ratings</td><td>Book nurses, see billing, manage users</td></tr>
      <tr><td>Accounts Staff</td><td>View invoices, pay, download reports</td><td>Book nurses, see nurse details</td></tr>
      <tr><td>View Only</td><td>Read‑only across all data</td><td>Any action</td></tr>
      </table>`
    },
    { title:'Part B — Design System Summary', body:`
      <p>Primary Teal <code>#0891B2</code> for CTAs and active states. Secondary Orange <code>#EA580C</code> reserved for submit actions only. Type: Calibri‑class headings + Inter body, 12‑column grid, 240px sidebar, 44px minimum touch targets, WCAG 2.1 AA contrast throughout.</p>`
    },
    { title:'Part C — All 10 Modules', body:`
      <p>M1 Dashboard · M2 Search &amp; Book a Nurse · M3 My Requests · M4 Active Nurses · M5 Shift Calendar · M6 Billing &amp; Payments · M7 Reports &amp; Analytics · M8 Feedback System · M9 My Organization · M10 Support &amp; Helpdesk.</p>
      <p>Each module is fully specified screen‑by‑screen in the source blueprint — every field, state, empty state and role permission documented for direct handoff to design and engineering.</p>`
    },
    { title:'Part D — Security & Compliance', body:`
      <table><tr><th>Requirement</th><th>Method</th><th>Standard</th></tr>
      <tr><td>Encryption at rest</td><td>AES‑256</td><td>HIPAA + GDPR</td></tr>
      <tr><td>Encryption in transit</td><td>TLS 1.3, HSTS</td><td>HIPAA + GDPR</td></tr>
      <tr><td>2FA</td><td>Password + SMS OTP</td><td>HIPAA</td></tr>
      <tr><td>RBAC</td><td>5 roles, API‑level enforcement</td><td>HIPAA</td></tr>
      <tr><td>Audit logs</td><td>90‑day retention minimum</td><td>HIPAA</td></tr>
      <tr><td>Data residency</td><td>AWS ap‑south‑1 (Mumbai)</td><td>DPDP Act 2023</td></tr>
      </table>`
    },
    { title:'Part E — Mobile Responsive Rules', body:`
      <p>Breakpoints: mobile &lt;768px, tablet 768–1023px, desktop ≥1024px. Sidebar collapses to a 5‑tab bottom navigation on mobile (Home, Search, Book, Requests, Menu). Filter panels become full‑screen bottom sheets. All tables convert to card‑per‑row layouts below 768px.</p>`
    },
    { title:'Part F — Notification System (12 Types)', body:`
      <p>Request Submitted · Nurse Assigned · Duty Reminder (1h) · Duty Completed · Nurse Absent/No‑show (URGENT) · Replacement Confirmed · Invoice Generated · Payment Due Reminder · Invoice Overdue · Contract Renewal Due · Feedback Reminder · Emergency Alert. Delivered across SMS, email and in‑app channels, with two types locked as non‑dismissible (no‑show and emergency alerts).</p>`
    },
    { title:'Part G — Tech Stack & Roadmap', body:`
      <p>React + TypeScript frontend, Node.js/Express backend, PostgreSQL + Redis, JWT/OTP auth, AWS Mumbai hosting, Razorpay payments. Delivered across 3 phases over 9 months — MVP, Growth, then Scale — targeting 500+ hospitals and ₹50L monthly GMV by month 9.</p>`
    },
    { title:'Core API Endpoints (selected)', body:`
      <table>
      <tr><th>Method</th><th>Endpoint</th><th>Description</th></tr>
      <tr><td>POST</td><td>/api/auth/signup</td><td>Create hospital account</td></tr>
      <tr><td>POST</td><td>/api/auth/otp/verify</td><td>Verify mobile OTP</td></tr>
      <tr><td>GET</td><td>/api/nurses?city=&amp;category=</td><td>Filtered nurse list</td></tr>
      <tr><td>POST</td><td>/api/requests</td><td>Submit booking request</td></tr>
      <tr><td>PUT</td><td>/api/duty/:id/end</td><td>End duty early</td></tr>
      <tr><td>POST</td><td>/api/payments/initiate</td><td>Start Razorpay payment</td></tr>
      <tr><td>GET</td><td>/api/reports/:type</td><td>Report data by type &amp; range</td></tr>
      <tr><td>POST</td><td>/api/feedback</td><td>Submit nurse rating</td></tr>
      <tr><td>POST</td><td>/api/tickets</td><td>Create support ticket</td></tr>
      </table>`
    }
  ];
  document.getElementById('accordion').innerHTML = DOCS.map((d, i) => `
    <div class="accordion-item">
      <div class="accordion-head"><span>${d.title}</span><span class="plus">+</span></div>
      <div class="accordion-body">${d.body}</div>
    </div>
  `).join('');
  document.querySelectorAll('.accordion-item').forEach(item => {
    item.querySelector('.accordion-head').addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ---------- module deep-link from dashboard "view all" links ---------- */
  document.querySelectorAll('[data-module]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      document.getElementById('modules').scrollIntoView({ behavior:'smooth' });
      setTimeout(() => {
        const idx = parseInt(link.dataset.module) - 1;
        const card = moduleGrid.querySelectorAll('.module-card')[idx];
        if (card) { card.classList.add('open'); card.scrollIntoView({behavior:'smooth', block:'center'}); }
      }, 500);
    });
  });

  /* ============================================================
     TOAST NOTIFICATIONS
  ============================================================ */
  function showToast(title, msg) {
    const stack = document.getElementById('toastStack');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<strong>${title}</strong><span>${msg}</span>`;
    stack.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('leaving');
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }

  // Welcome toast on load, demonstrating the live notification system
  setTimeout(() => showToast('Welcome to HealthMediQ', 'This is a fully interactive preview — try the booking flow below'), 1200);

});
