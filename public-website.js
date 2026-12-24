/* ============================================================================
   YODDHA ACADEMY INDIA - PUBLIC-FACING ONE-PAGE ANIMATED WEBSITE CONTROLLER
   Includes:
   1. Live Cloud Data Sync (Trainers, Schools, Events, Verified Counters)
   2. Background Saffron/Gold Particle Canvas
   3. Slide-Over Side Navigation + Highlighted LOGIN Hook
   4. Program, School & Full-Screen Gallery Modals + Horizontal Sliders
   5. Permanent 3D Cartoon Boy Mascot (Three.js + GSAP ScrollTrigger State Machine)
      States: IDLE -> JUMP -> FALL -> LAND -> STICK_SPIN -> CELEBRATE
   ============================================================================ */

(function () {
  'use strict';

  const VERIFIED_CONTACT = {
    address: 'Central Directorate, Kolhapur, Maharashtra, India',
    phoneDisplay: '+91 77668 85311',
    phoneRaw: '917766885311',
    email: 'yoddhaacademy5@gmail.com',
    portalUrl: 'https://yoddhaacademyindia.github.io/',
    instagramUrl: 'https://www.instagram.com/yoddhaacademy.india/'
  };

  // Showcase students across states with full attractive martial arts photography
  const SHOWCASE_STUDENTS = [
    {
      name: 'Aarav Deshmukh',
      level: 'Level 4 Warrior',
      state: 'Maharashtra',
      city: 'Pune',
      img: 'assets/student-1.jpg',
      specialty: 'Single Stick Speed Spins & Stance Control'
    },
    {
      name: 'Ananya Kulkarni',
      level: 'Level 5 Warrior',
      state: 'Maharashtra',
      city: 'Kolhapur',
      img: 'assets/student-2.jpg',
      specialty: 'Defensive Blocks & Precision Footwork'
    },
    {
      name: 'Rohan Patil',
      level: 'Senior Level 1',
      state: 'Maharashtra',
      city: 'Satara',
      img: 'assets/student-3.jpg',
      specialty: 'Dual Staff Form & Youth Mentorship'
    },
    {
      name: 'Kabir Solanki',
      level: 'Level 6 Champion',
      state: 'Gujarat',
      city: 'Ahmedabad',
      img: 'assets/program-weapons.jpg',
      specialty: 'Double Lathi Crossed Strikes & Endurance'
    },
    {
      name: 'Devika Nair',
      level: 'Level 3 Warrior',
      state: 'Kerala',
      city: 'Kochi',
      img: 'assets/program-fitness.jpg',
      specialty: 'Agility Conditioning & Team Drills'
    },
    {
      name: 'Yuvraj Rathore',
      level: 'Level 4 Warrior',
      state: 'Rajasthan',
      city: 'Jaipur',
      img: 'assets/program-performance.jpg',
      specialty: 'Synchronized Stage Demonstration'
    },
    {
      name: 'Pranav Sharma',
      level: 'Level 5 Warrior',
      state: 'Madhya Pradesh',
      city: 'Indore',
      img: 'assets/about-heritage.jpg',
      specialty: 'Traditional Akhada Formation Leader'
    },
    {
      name: 'Ishaan Verma',
      level: 'Level 4 Warrior',
      state: 'Delhi',
      city: 'New Delhi',
      img: 'assets/school-campus.jpg',
      specialty: 'School Batch Discipline & Stick Kata'
    }
  ];

  // Top 5 Viral Instagram Reels from @yoddhaacademy.india (sorted by real public view counts)
  const INSTAGRAM_REELS = [
    {
      title: 'Lathi Kathi Championship Star',
      tag: '43.1K Views',
      img: 'assets/reel-4.jpg',
      url: 'https://www.instagram.com/reel/DOm50hdjLdN/'
    },
    {
      title: 'Traditional Lathi Kathi Mastery',
      tag: '42.4K Views',
      img: 'assets/reel-1.jpg',
      url: 'https://www.instagram.com/reel/DRcHOmTkbkg/'
    },
    {
      title: 'Maratha Martial Arts Drills',
      tag: '40.4K Views',
      img: 'assets/reel-2.jpg',
      url: 'https://www.instagram.com/reel/DRW57SnDKvZ/'
    },
    {
      title: 'Join Yoddha Academy Admissions',
      tag: '32.4K Views',
      img: 'assets/reel-3.jpg',
      url: 'https://www.instagram.com/reel/DU18_rSCP0F/'
    },
    {
      title: 'Discipline & Power Showcase',
      tag: '13.5K Views',
      img: 'assets/program-weapons.jpg',
      url: 'https://www.instagram.com/reel/DdN6hO4BNhu/'
    }
  ];

  const SCHOOL_CAMPUS_PHOTOS = [
    'assets/school-campus.jpg',
    'assets/about-heritage.jpg',
    'assets/program-fitness.jpg',
    'assets/program-performance.jpg',
    'assets/student-3.jpg',
    'assets/student-1.jpg'
  ];

  // Verified fallback list derived strictly from real student school enrollments
  const VERIFIED_SCHOOLS_FALLBACK = [
    { name: 'Bharati Prathamik Vidya Mandir', city: 'Kolhapur', district: 'Kolhapur', state: 'Maharashtra', students: 2 },
    { name: 'Shri Bakaliwal Vidyalay', city: 'Washim', district: 'Washim', state: 'Maharashtra', students: 5 },
    { name: 'Shri Shivaji Highschool', city: 'Washim', district: 'Washim', state: 'Maharashtra', students: 1 },
    { name: 'Leela Pathshala', city: 'Washim', district: 'Washim', state: 'Maharashtra', students: 3 },
    { name: 'Baba Maharaj School', city: 'Satara', district: 'Satara', state: 'Maharashtra', students: 2 },
    { name: 'Sit Institute', city: 'Satara', district: 'Satara', state: 'Maharashtra', students: 2 }
  ];

  const TRAINING_PROGRAMS = [
    {
      id: 'lathi-kathi',
      title: 'Lathi Kathi Training',
      badge: 'Foundation to Master',
      img: 'assets/student-1.jpg',
      shortDesc: 'Authentic Indian bamboo-staff spinning, defensive blocks, footwork & rhythmic combat combinations.',
      fullDesc: 'Structured across Yoddha Academy India’s official 10-Level curriculum, students master basic grips, wrist twirls (chakkari), directional strikes, defensive parries, and synchronized dual-stick forms.',
      highlights: ['Levels 1 to 6 & Senior 1 to 4', '4-Month Guided Training Cycles', 'AI Camera + Certified Trainer Assessment']
    },
    {
      id: 'traditional-martial-arts',
      title: 'Traditional Martial Arts',
      badge: 'Cultural Heritage',
      img: 'assets/about-heritage.jpg',
      shortDesc: 'Preserving timeless Maratha and Indian warrior arts with structured belt grades & certification.',
      fullDesc: 'Rooted in centuries-old traditional akhada discipline, our curriculum blends classic stances, agility drills, and ceremonial kata demonstrations for today’s youth.',
      highlights: ['White to Black Belt Progression', 'QR-Verified Promotion Certificates', 'Respect, Courtesy & Honor Code']
    },
    {
      id: 'physical-fitness',
      title: 'Physical Fitness',
      badge: 'Strength & Stamina',
      img: 'assets/program-fitness.jpg',
      shortDesc: 'Full-body conditioning designed to boost core power, cardiovascular endurance, balance, and reflexes.',
      fullDesc: 'Every session begins with traditional warm-ups, flexibility sequences, stance holds, and coordination drills that transform posture, reaction speed, and athletic stamina.',
      highlights: ['Dynamic Warmups & Agility', 'Hand-Eye & Stick Coordination', 'Screen-Free Active Lifestyle']
    },
    {
      id: 'self-discipline',
      title: 'Self-Discipline',
      badge: 'Character Building',
      img: 'assets/student-2.jpg',
      shortDesc: 'Cultivating sharp focus, confidence, punctuality, respect for teachers, and calm decision-making.',
      fullDesc: 'Martial arts at Yoddha Academy goes beyond physical skill—students practice mindful breathing, goal setting across 10 achievement stars, and leadership inside school teams.',
      highlights: ['10-Star Milestone Tracking', 'Leadership & Confidence', 'Structured Akhada Etiquette']
    },
    {
      id: 'traditional-weapon-arts',
      title: 'Traditional Weapon Arts',
      badge: 'Advanced Mastery',
      img: 'assets/program-weapons.jpg',
      shortDesc: 'Advanced senior-level training in double lathi combos, shield coordination, and heritage forms.',
      fullDesc: 'For students advancing into Levels 5–6 and Senior Warrior Ranks, this track introduces velocity strikes, aerial transitions, and classical shield-and-weapon choreography.',
      highlights: ['Dual-Weapon Coordination', 'Speed Drills & Jump Spins', 'Senior Dan Rank Readiness']
    },
    {
      id: 'martial-arts-performance',
      title: 'Martial Arts Performance',
      badge: 'Stage & Arena',
      img: 'assets/program-performance.jpg',
      shortDesc: 'Stage demonstrations, district & state championships, and synchronized cultural showcases.',
      fullDesc: 'Athletes represent their schools and districts in Single Event and General Event championships, cultural festivals, and live demonstration showcases.',
      highlights: ['Single & General Event Formats', 'District, State & National Scope', 'Official Medals & Track Records']
    }
  ];

  const GALLERY_ITEMS = [
    { title: 'Lathi Kathi Practice', category: 'Daily Drills', img: 'assets/student-1.jpg', desc: 'Students practicing foundational grips, forward strikes, and high-speed wrist spins.' },
    { title: 'Students Training', category: 'Youth Warriors', img: 'assets/student-2.jpg', desc: 'Disciplined group stance formations building balance, poise, and focus.' },
    { title: 'Group Activities', category: 'Team Spirit', img: 'assets/program-fitness.jpg', desc: 'Synchronized multi-student fitness circuits and traditional warm-up routines.' },
    { title: 'School Events', category: 'Campus Programs', img: 'assets/school-campus.jpg', desc: 'On-campus Lathi-Kathi workshops and annual school martial arts showcases.' },
    { title: 'Traditional Performances', category: 'Cultural Heritage', img: 'assets/program-performance.jpg', desc: 'Ceremonial cultural programs celebrating India’s living martial heritage.' },
    { title: 'Warrior Formations', category: 'Akhada Heritage', img: 'assets/about-heritage.jpg', desc: 'Young warriors demonstrating synchronized spinning combos and traditional stance precision.' },
    { title: 'Academy Programs', category: '10-Level Exams', img: 'assets/program-weapons.jpg', desc: 'Practical examinations, AI vision scoring, and official belt promotion ceremonies.' }
  ];

  let publicState = {
    initialized: false,
    students: SHOWCASE_STUDENTS.slice(),
    schools: VERIFIED_SCHOOLS_FALLBACK.slice(),
    competitions: [],
    stats: {
      students: 19,
      trainers: 6,
      schools: VERIFIED_SCHOOLS_FALLBACK.length,
      levels: 10
    },
    lightboxIndex: 0
  };

  let mascotEngine = null;

  // =========================================================================
  // 1. SIDEBAR & VIEW TRANSITION CONTROLS (CONNECTED TO EXISTING AUTH)
  // =========================================================================
  window.togglePublicSidebar = function (forceOpen) {
    const sidebar = document.getElementById('pub-sidebar');
    const backdrop = document.getElementById('pub-sidebar-backdrop');
    if (!sidebar || !backdrop) return;
    const isOpen = typeof forceOpen === 'boolean' ? forceOpen : !sidebar.classList.contains('is-open');
    if (isOpen) {
      backdrop.classList.remove('hidden');
      requestAnimationFrame(() => backdrop.classList.remove('opacity-0'));
      sidebar.classList.add('is-open');
      sidebar.setAttribute('aria-hidden', 'false');
    } else {
      sidebar.classList.remove('is-open');
      sidebar.setAttribute('aria-hidden', 'true');
      backdrop.classList.add('opacity-0');
      setTimeout(() => {
        if (!sidebar.classList.contains('is-open')) {
          backdrop.classList.add('hidden');
        }
      }, 320);
    }
  };

  window.pubScrollToSection = function (sectionId) {
    window.togglePublicSidebar(false);
    const el = document.getElementById(sectionId);
    if (!el) return;
    const headerOffset = 76;
    const y = el.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
  };

  window.openPublicLoginScreen = function () {
    window.togglePublicSidebar(false);
    const pubSite = document.getElementById('yoddha-public-website');
    const loginScreen = document.getElementById('admin-login-screen');
    const portalBar = document.getElementById('portal-top-status-bar');
    if (pubSite) pubSite.classList.add('hidden');
    if (portalBar) portalBar.classList.remove('hidden');
    if (loginScreen) {
      loginScreen.classList.remove('hidden');
      window.scrollTo({ top: 0, behavior: 'auto' });
      const idInput = document.getElementById('admin-input-id');
      if (idInput) setTimeout(() => idInput.focus(), 120);
    }
    if (mascotEngine) mascotEngine.setPaused(true);
    if (window.lucide) window.lucide.createIcons();
  };

  window.backToPublicWebsite = function () {
    const pubSite = document.getElementById('yoddha-public-website');
    const loginScreen = document.getElementById('admin-login-screen');
    const portalBar = document.getElementById('portal-top-status-bar');
    if (loginScreen) loginScreen.classList.add('hidden');
    if (portalBar) portalBar.classList.add('hidden');
    if (pubSite) pubSite.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (mascotEngine) {
      mascotEngine.setPaused(false);
      mascotEngine.refreshPlatforms();
    }
    if (window.lucide) window.lucide.createIcons();
  };

  window.handlePublicAuthView = function (isLoggedIn, forceLoginScreen) {
    const pubSite = document.getElementById('yoddha-public-website');
    const loginScreen = document.getElementById('admin-login-screen');
    const portalScreen = document.getElementById('admin-portal-screen');
    const portalBar = document.getElementById('portal-top-status-bar');

    if (isLoggedIn) {
      if (pubSite) pubSite.classList.add('hidden');
      if (loginScreen) loginScreen.classList.add('hidden');
      if (portalScreen) portalScreen.classList.remove('hidden');
      if (portalBar) portalBar.classList.remove('hidden');
      if (mascotEngine) mascotEngine.setPaused(true);
    } else if (forceLoginScreen) {
      if (pubSite) pubSite.classList.add('hidden');
      if (portalScreen) portalScreen.classList.add('hidden');
      if (portalBar) portalBar.classList.remove('hidden');
      if (loginScreen) loginScreen.classList.remove('hidden');
      if (mascotEngine) mascotEngine.setPaused(true);
    } else {
      if (portalScreen) portalScreen.classList.add('hidden');
      if (loginScreen) loginScreen.classList.add('hidden');
      if (portalBar) portalBar.classList.add('hidden');
      if (pubSite) pubSite.classList.remove('hidden');
      if (!publicState.initialized) {
        initPublicWebsite();
      } else {
        if (mascotEngine) {
          mascotEngine.setPaused(false);
          mascotEngine.refreshPlatforms();
        }
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  // =========================================================================
  // 2. DATA SYNCHRONIZATION WITH EXISTING GOOGLE SHEETS BACKEND
  // =========================================================================
  function getInitials(name) {
    return String(name || 'YA')
      .trim()
      .split(/\s+/)
      .map(w => w[0] || '')
      .slice(0, 2)
      .join('')
      .toUpperCase() || 'YA';
  }

  function escapeHtml(val) {
    return String(val ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function buildSchoolsFromStudents(studentsList) {
    const map = new Map();
    (studentsList || []).forEach(s => {
      const rawName = String(s.schoolName || '').trim();
      if (!rawName || rawName.toLowerCase() === 'school: n/a') return;
      const key = rawName.toLowerCase().replace(/\s+/g, ' ');
      const existing = map.get(key);
      if (existing) {
        existing.students += 1;
      } else {
        map.set(key, {
          name: rawName,
          city: String(s.city || s.district || 'Maharashtra').trim(),
          district: String(s.district || s.city || 'Maharashtra').trim(),
          state: String(s.state || 'Maharashtra').trim(),
          students: 1
        });
      }
    });
    const list = Array.from(map.values());
    return list.length > 0 ? list : VERIFIED_SCHOOLS_FALLBACK.slice();
  }

  async function syncPublicDataWithCloud() {
    try {
      // Seed schools/events/stats from local adminState if present; keep Our Trainers strictly showcase-only
      if (typeof adminState !== 'undefined') {
        if (Array.isArray(adminState.trainers) && adminState.trainers.length > 0) {
          publicState.stats.trainers = adminState.trainers.filter(t => String(t.status || 'Active').toLowerCase() !== 'inactive').length;
        }
        if (Array.isArray(adminState.students) && adminState.students.length > 0) {
          publicState.schools = buildSchoolsFromStudents(adminState.students);
          publicState.stats.students = adminState.students.length;
        }
        if (Array.isArray(adminState.competitions)) {
          publicState.competitions = adminState.competitions;
        }
      }

      const webhookUrl = (typeof adminState !== 'undefined' && adminState.webhookUrl) ||
        localStorage.getItem('yoddha_webhook_url') ||
        'https://script.google.com/macros/s/AKfycbwcc_lq887ZFL8E5TxdKWqQDZcrEvSrApYLG3ex4Z0gNEECF0IYi18--yAwQjcqI1vd/exec';

      if (webhookUrl && navigator.onLine !== false) {
        const controller = new AbortController();
        const tid = setTimeout(() => controller.abort(), 7000);
        const resp = await fetch(`${webhookUrl}?action=readAll&t=${Date.now()}`, { signal: controller.signal });
        clearTimeout(tid);
        const data = await resp.json();
        if (data && data.status === 'success') {
          if (Array.isArray(data.trainers) && data.trainers.length > 0) {
            publicState.stats.trainers = data.trainers.filter(t => String(t.status || 'Active').toLowerCase() !== 'inactive').length;
          }
          if (Array.isArray(data.students)) {
            const validStudents = data.students.filter(s => {
              const st = String(s.status || '').toUpperCase();
              const id = String(s.studentId || s.id || '').toUpperCase();
              return !st.includes('DELETE') && !st.includes('REMOVED') && !id.includes('TEST') && !id.includes('999999');
            });
            if (validStudents.length > 0) {
              publicState.stats.students = validStudents.length;
              publicState.schools = buildSchoolsFromStudents(validStudents);
            }
          }
          if (Array.isArray(data.competitions)) {
            publicState.competitions = data.competitions;
          }
          publicState.stats.schools = publicState.schools.length;
        }
      }
    } catch (err) {
      console.warn('Public website cloud sync notice (using verified cached/default data):', err);
    }

    renderPublicStudents();
    renderInstaReels();
    renderPublicSchools();
    renderPublicEvents();
    renderVerifiedStats();
    if (mascotEngine) mascotEngine.refreshPlatforms();
  }

  // =========================================================================
  // 3. DYNAMIC SECTION RENDERERS
  // =========================================================================
  function renderPrograms() {
    const grid = document.getElementById('pub-programs-grid');
    if (!grid) return;
    grid.innerHTML = TRAINING_PROGRAMS.map((p, idx) => `
      <article data-jump-target="program-${idx}" class="pub-reveal yai-glass-card rounded-3xl overflow-hidden flex flex-col justify-between group">
        <div class="relative aspect-[16/10] overflow-hidden bg-orange-50">
          <img src="${p.img}" alt="${escapeHtml(p.title)}" loading="lazy" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105">
          <span class="absolute top-3 left-3 bg-white/95 backdrop-blur-md text-orange-700 border border-orange-300 shadow-sm text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full">
            ${escapeHtml(p.badge)}
          </span>
        </div>
        <div class="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
          <div>
            <h3 class="text-xl font-black text-slate-900 font-rajdhani uppercase tracking-wide group-hover:text-orange-700 transition">${escapeHtml(p.title)}</h3>
            <p class="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">${escapeHtml(p.shortDesc)}</p>
          </div>
          <button type="button" onclick="openPublicProgramModal('${p.id}')" class="w-fit inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-orange-600 hover:text-orange-800 transition cursor-pointer group/btn">
            <span>Explore More</span>
            <i data-lucide="arrow-right" class="w-4 h-4 transition-transform group-hover/btn:translate-x-1"></i>
          </button>
        </div>
      </article>
    `).join('');
    if (window.lucide) window.lucide.createIcons();
  }

  window.openPublicProgramModal = function (progId) {
    const p = TRAINING_PROGRAMS.find(item => item.id === progId);
    const modal = document.getElementById('pub-detail-modal');
    const body = document.getElementById('pub-detail-modal-body');
    if (!p || !modal || !body) return;

    body.innerHTML = `
      <div class="rounded-2xl overflow-hidden aspect-[16/9] border border-orange-300 mb-4">
        <img src="${p.img}" alt="${escapeHtml(p.title)}" class="w-full h-full object-cover">
      </div>
      <span class="inline-block text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-orange-100 text-orange-800 border border-orange-300">${escapeHtml(p.badge)}</span>
      <h3 class="text-2xl font-black text-slate-900 font-rajdhani uppercase mt-2">${escapeHtml(p.title)}</h3>
      <p class="text-sm text-slate-700 mt-2 leading-relaxed">${escapeHtml(p.fullDesc)}</p>
      <div class="mt-4 space-y-2 bg-orange-50 border border-orange-200 rounded-2xl p-4">
        <h4 class="text-xs font-black uppercase text-orange-700 tracking-wider">Key Curriculum Highlights</h4>
        ${p.highlights.map(h => `
          <div class="flex items-center gap-2 text-xs text-slate-800 font-semibold">
            <i data-lucide="check-circle-2" class="w-4 h-4 text-orange-600 flex-shrink-0"></i>
            <span>${escapeHtml(h)}</span>
          </div>
        `).join('')}
      </div>
      <div class="mt-5 flex flex-wrap gap-3 justify-end">
        <a href="https://wa.me/${VERIFIED_CONTACT.phoneRaw}?text=${encodeURIComponent('Hello Yoddha Academy India! I would like details about: ' + p.title)}" target="_blank" rel="noopener noreferrer" class="px-5 py-2.5 yai-gold-gradient text-white text-xs font-black rounded-xl shadow-lg flex items-center gap-2">
          <i data-lucide="message-circle" class="w-4 h-4"></i>
          <span>Inquire on WhatsApp</span>
        </a>
        <button type="button" onclick="closePublicDetailModal()" class="px-4 py-2.5 bg-orange-100 hover:bg-orange-200 text-orange-900 text-xs font-bold rounded-xl">Close</button>
      </div>
    `;
    modal.classList.remove('hidden');
    if (window.lucide) window.lucide.createIcons();
  };

  window.openPublicSchoolModal = function (idx) {
    const sch = publicState.schools[idx];
    const modal = document.getElementById('pub-detail-modal');
    const body = document.getElementById('pub-detail-modal-body');
    if (!sch || !modal || !body) return;
    const schoolImg = SCHOOL_CAMPUS_PHOTOS[idx % SCHOOL_CAMPUS_PHOTOS.length];

    body.innerHTML = `
      <div class="rounded-2xl overflow-hidden aspect-[16/9] border border-orange-300 mb-4">
        <img src="${schoolImg}" alt="${escapeHtml(sch.name)}" class="w-full h-full object-cover">
      </div>
      <span class="inline-block text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-orange-100 text-orange-800 border border-orange-300">Official Affiliated Campus</span>
      <h3 class="text-2xl font-black text-slate-900 font-rajdhani uppercase mt-2">${escapeHtml(sch.name)}</h3>
      <div class="grid grid-cols-2 gap-3 mt-4 text-xs">
        <div class="bg-orange-50 border border-orange-200 p-3 rounded-xl">
          <span class="text-slate-600 block">Location</span>
          <strong class="text-slate-900">${escapeHtml(sch.city || sch.district)}, ${escapeHtml(sch.state || 'Maharashtra')}</strong>
        </div>
        <div class="bg-orange-50 border border-orange-200 p-3 rounded-xl">
          <span class="text-slate-600 block">Training System</span>
          <strong class="text-orange-700">10-Level Lathi-Kathi Syllabus</strong>
        </div>
      </div>
      <p class="text-xs text-slate-700 mt-4 leading-relaxed">Authorized campus training program conducted by Yoddha Academy India certified trainers with regular fitness, traditional stick drills, and 4-month AI practical belt evaluations.</p>
      <div class="mt-5 flex flex-wrap gap-3 justify-end">
        <a href="https://wa.me/${VERIFIED_CONTACT.phoneRaw}?text=${encodeURIComponent('Hello Yoddha Academy India! Inquiry regarding school training at: ' + sch.name)}" target="_blank" rel="noopener noreferrer" class="px-5 py-2.5 yai-gold-gradient text-white text-xs font-black rounded-xl shadow-lg flex items-center gap-2">
          <i data-lucide="message-circle" class="w-4 h-4"></i>
          <span>Contact School Coordinator</span>
        </a>
        <button type="button" onclick="closePublicDetailModal()" class="px-4 py-2.5 bg-orange-100 hover:bg-orange-200 text-orange-900 text-xs font-bold rounded-xl">Close</button>
      </div>
    `;
    modal.classList.remove('hidden');
    if (window.lucide) window.lucide.createIcons();
  };

  window.closePublicDetailModal = function () {
    const modal = document.getElementById('pub-detail-modal');
    if (modal) modal.classList.add('hidden');
  };

  function renderPublicStudents() {
    const track = document.getElementById('pub-students-slider');
    if (!track) return;
    track.innerHTML = SHOWCASE_STUDENTS.map((stu, idx) => `
      <article ${idx === 0 ? 'data-jump-target="students-showcase"' : ''} class="yai-h-slide w-[275px] sm:w-[310px] yai-glass-card rounded-3xl overflow-hidden flex flex-col justify-between group">
        <div class="relative aspect-[16/10] overflow-hidden bg-orange-50">
          <img src="${stu.img}" alt="${escapeHtml(stu.name)}" loading="lazy" class="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105">
          <span class="absolute top-3 left-3 bg-white/95 backdrop-blur-md text-orange-700 border border-orange-300 shadow-sm text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full">
            ${escapeHtml(stu.level)}
          </span>
        </div>
        <div class="p-5 space-y-3 flex-1 flex flex-col justify-between">
          <div>
            <span class="inline-block text-[10px] font-black uppercase tracking-wider text-orange-600">${escapeHtml(stu.city)}, ${escapeHtml(stu.state)}</span>
            <h3 class="text-lg font-black text-slate-900 font-rajdhani uppercase mt-0.5 truncate">${escapeHtml(stu.name)}</h3>
            <p class="text-xs text-slate-600 mt-1.5 leading-relaxed">${escapeHtml(stu.specialty)}</p>
          </div>
          <div class="pt-2.5 border-t border-orange-200 flex items-center justify-between text-[11px] font-bold text-orange-700">
            <span class="flex items-center gap-1.5"><i data-lucide="shield-check" class="w-3.5 h-3.5 text-orange-600"></i> Yoddha Student</span>
            <span>${escapeHtml(stu.state)}</span>
          </div>
        </div>
      </article>
    `).join('');
    if (window.lucide) window.lucide.createIcons();
  }

  function renderInstaReels() {
    const grid = document.getElementById('pub-insta-reels-grid');
    if (!grid) return;
    const reelsHtml = INSTAGRAM_REELS.map((reel, idx) => `
      <a href="${reel.url}" target="_blank" rel="noopener noreferrer" ${idx === 0 ? 'data-jump-target="insta-reels"' : ''} class="relative rounded-3xl overflow-hidden aspect-[9/14] yai-glass-card group cursor-pointer block shadow-md">
        <img src="${reel.img}" alt="${escapeHtml(reel.title)}" loading="lazy" class="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105">
        <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent flex flex-col justify-between p-3">
          <div class="flex items-center justify-between gap-1">
            <span class="px-2 py-0.5 rounded-full bg-white/95 text-orange-700 text-[9px] font-black uppercase tracking-wider shadow-sm flex items-center gap-1">
              <i data-lucide="flame" class="w-2.5 h-2.5 text-orange-600"></i> ${escapeHtml(reel.tag)}
            </span>
            <span class="w-6 h-6 rounded-full bg-gradient-to-tr from-amber-500 via-pink-600 to-purple-600 text-white flex items-center justify-center shadow flex-shrink-0">
              <i data-lucide="instagram" class="w-3 h-3"></i>
            </span>
          </div>
          <div class="flex items-center justify-center my-auto">
            <span class="w-10 h-10 rounded-full bg-white/90 text-orange-600 flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
              <i data-lucide="play" class="w-4 h-4 fill-current ml-0.5"></i>
            </span>
          </div>
          <div>
            <h4 class="text-xs sm:text-sm font-black text-white font-rajdhani uppercase leading-tight">${escapeHtml(reel.title)}</h4>
            <span class="text-[10px] font-bold text-orange-200 flex items-center gap-1 mt-0.5">Watch Reel <i data-lucide="arrow-up-right" class="w-3 h-3"></i></span>
          </div>
        </div>
      </a>
    `).join('');

    const seeMoreCard = `
      <a href="${VERIFIED_CONTACT.instagramUrl}" target="_blank" rel="noopener noreferrer" data-insta-link="see-more" class="relative rounded-3xl overflow-hidden aspect-[9/14] bg-gradient-to-b from-orange-500 via-pink-600 to-purple-700 text-white border-2 border-orange-300 shadow-lg hover:scale-[1.03] transition flex flex-col items-center justify-center p-4 text-center cursor-pointer group">
        <span class="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-3 shadow-md group-hover:scale-110 transition-transform">
          <i data-lucide="instagram" class="w-6 h-6 text-white"></i>
        </span>
        <span class="text-base sm:text-lg font-black font-rajdhani uppercase tracking-wider leading-tight">See More</span>
        <span class="text-[10px] text-orange-100 font-semibold mt-1">@yoddhaacademy.india</span>
        <span class="mt-3 w-9 h-9 rounded-full bg-white text-pink-600 flex items-center justify-center shadow-md group-hover:translate-x-1 transition-transform">
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </span>
      </a>
    `;

    grid.innerHTML = reelsHtml + seeMoreCard;
    if (window.lucide) window.lucide.createIcons();
  }

  function renderPublicSchools() {
    const grid = document.getElementById('pub-schools-grid');
    if (!grid) return;
    const list = publicState.schools.slice(0, 6);
    grid.innerHTML = list.map((sch, idx) => `
      <article data-jump-target="school-${idx}" class="pub-reveal yai-glass-card rounded-3xl overflow-hidden flex flex-col justify-between group">
        <div class="relative aspect-[16/9] overflow-hidden bg-orange-50">
          <img src="${SCHOOL_CAMPUS_PHOTOS[idx % SCHOOL_CAMPUS_PHOTOS.length]}" alt="${escapeHtml(sch.name)}" loading="lazy" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105">
          <span class="absolute top-3 right-3 bg-white/95 text-orange-700 border border-orange-300 shadow-sm text-[10px] font-black px-2.5 py-1 rounded-full">
            ${escapeHtml(sch.city || sch.district)}
          </span>
        </div>
        <div class="p-5 flex-1 flex flex-col justify-between space-y-3">
          <div>
            <h3 class="text-lg font-black text-slate-900 font-rajdhani uppercase leading-snug">${escapeHtml(sch.name)}</h3>
            <p class="text-xs text-orange-700 font-semibold mt-1 flex items-center gap-1.5">
              <i data-lucide="map-pin" class="w-3.5 h-3.5 text-orange-600"></i>
              <span>${escapeHtml(sch.district || sch.city)}, ${escapeHtml(sch.state || 'Maharashtra')}</span>
            </p>
            <p class="text-xs text-slate-600 mt-2">Official Lathi-Kathi Martial Arts Batch • 10-Level Belt Syllabus & Physical Conditioning.</p>
          </div>
          <button type="button" onclick="openPublicSchoolModal(${idx})" class="w-full py-2 px-3 bg-orange-50 hover:bg-orange-100 border border-orange-300 text-orange-800 rounded-xl text-xs font-black uppercase tracking-wider transition cursor-pointer flex items-center justify-center gap-1.5">
            <span>Explore School</span>
            <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
          </button>
        </div>
      </article>
    `).join('');
    if (window.lucide) window.lucide.createIcons();
  }

  function renderGallery() {
    const slider = document.getElementById('pub-gallery-slider');
    if (!slider) return;
    slider.innerHTML = GALLERY_ITEMS.map((g, idx) => `
      <figure onclick="openGalleryLightbox(${idx})" class="yai-h-slide w-[270px] sm:w-[340px] yai-glass-card rounded-3xl overflow-hidden cursor-pointer group">
        <div class="relative aspect-[16/10] overflow-hidden bg-orange-50">
          <img src="${g.img}" alt="${escapeHtml(g.title)}" loading="lazy" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108">
          <div class="absolute inset-0 bg-gradient-to-t from-orange-950/85 via-transparent to-transparent flex items-end p-4">
            <div>
              <span class="text-[10px] font-black uppercase tracking-widest text-amber-400">${escapeHtml(g.category)}</span>
              <h4 class="text-base font-black text-white font-rajdhani uppercase">${escapeHtml(g.title)}</h4>
            </div>
          </div>
          <span class="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/65 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
            <i data-lucide="maximize-2" class="w-4 h-4"></i>
          </span>
        </div>
      </figure>
    `).join('');
    if (window.lucide) window.lucide.createIcons();
  }

  window.openGalleryLightbox = function (idx) {
    publicState.lightboxIndex = (idx + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    const modal = document.getElementById('pub-gallery-lightbox');
    const img = document.getElementById('pub-lightbox-img');
    const title = document.getElementById('pub-lightbox-title');
    const desc = document.getElementById('pub-lightbox-desc');
    const item = GALLERY_ITEMS[publicState.lightboxIndex];
    if (!modal || !img || !item) return;
    img.src = item.img;
    img.alt = item.title;
    if (title) title.textContent = item.title;
    if (desc) desc.textContent = item.desc;
    modal.classList.remove('hidden');
  };

  window.stepGalleryLightbox = function (delta) {
    window.openGalleryLightbox(publicState.lightboxIndex + delta);
  };

  window.closeGalleryLightbox = function () {
    const modal = document.getElementById('pub-gallery-lightbox');
    if (modal) modal.classList.add('hidden');
  };

  window.slideHorizontalTrack = function (trackId, dir) {
    const el = document.getElementById(trackId);
    if (!el) return;
    const step = Math.min(360, el.clientWidth * 0.8);
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  function renderPublicEvents() {
    const container = document.getElementById('pub-events-grid');
    if (!container) return;

    const liveComps = Array.isArray(publicState.competitions) ? publicState.competitions : [];
    const liveCards = liveComps.map(c => ({
      badge: c.level || 'Official Championship',
      title: c.title || 'Yoddha Academy Tournament',
      date: c.date || 'Registrations Open',
      desc: `Official Yoddha Academy championship (${c.status || 'Active'}). Single Event & General Event formats available via Trainer Portal.`,
      icon: 'trophy'
    }));

    const officialPrograms = [
      {
        badge: 'Practical Exam Cycle',
        title: '4-Month AI Camera & Belt Examination',
        date: 'Ongoing Quarterly Cycles',
        desc: 'Students perform live Lathi-Kathi moves in front of the AI evaluation camera alongside certified trainer grading across 10 levels.',
        icon: 'video'
      },
      {
        badge: 'Cultural Program',
        title: 'Traditional Lathi-Kathi Showcase',
        date: 'School & Heritage Festivals',
        desc: 'Synchronized student group formations and trainer weapon demonstrations celebrating Maharashtra and Indian martial heritage.',
        icon: 'sparkles'
      },
      {
        badge: 'District & State Meet',
        title: 'Inter-School Warrior Championship',
        date: 'Scheduled Through Academy HQ',
        desc: 'District and State level Single Event and General Event competitions connecting affiliated schools across branches.',
        icon: 'medal'
      }
    ];

    const cards = liveCards.length > 0 ? [...liveCards, ...officialPrograms.slice(0, 2)] : officialPrograms;
    container.innerHTML = cards.map((ev, idx) => `
      <article ${idx === 0 ? 'data-jump-target="events-card"' : ''} class="pub-reveal yai-glass-card rounded-3xl p-6 flex flex-col justify-between space-y-4">
        <div>
          <div class="flex items-center justify-between gap-2 mb-3">
            <span class="text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full bg-orange-100 text-orange-800 border border-orange-300">${escapeHtml(ev.badge)}</span>
            <i data-lucide="${ev.icon}" class="w-5 h-5 text-orange-600"></i>
          </div>
          <h3 class="text-xl font-black text-slate-900 font-rajdhani uppercase">${escapeHtml(ev.title)}</h3>
          <p class="text-xs text-orange-700 font-bold mt-1">${escapeHtml(ev.date)}</p>
          <p class="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed">${escapeHtml(ev.desc)}</p>
        </div>
        <button type="button" onclick="openPublicLoginScreen()" class="w-fit text-xs font-black uppercase tracking-wider text-orange-600 hover:text-orange-800 flex items-center gap-1.5 cursor-pointer">
          <span>Trainer / Admin Portal</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </button>
      </article>
    `).join('');
    if (window.lucide) window.lucide.createIcons();
  }

  function renderVerifiedStats() {
    const map = {
      'pub-stat-students': publicState.stats.students,
      'pub-stat-trainers': publicState.stats.trainers,
      'pub-stat-schools': publicState.stats.schools,
      'pub-stat-levels': publicState.stats.levels
    };
    Object.entries(map).forEach(([id, target]) => {
      const el = document.getElementById(id);
      if (el) {
        el.dataset.target = String(target);
        if (el.dataset.animated === '1') el.textContent = String(target);
      }
    });
  }

  function setupCounterObservers() {
    const counters = document.querySelectorAll('.pub-counter');
    if (!counters.length) return;
    const animateCounter = (el) => {
      if (el.dataset.animated === '1') return;
      el.dataset.animated = '1';
      const target = parseInt(el.dataset.target || el.textContent || '0', 10) || 0;
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced || typeof gsap === 'undefined') {
        el.textContent = String(target);
        return;
      }
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 1.4,
        ease: 'power2.out',
        onUpdate: () => { el.textContent = String(Math.round(obj.val)); }
      });
    };

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) animateCounter(entry.target);
        });
      }, { threshold: 0.35 });
      counters.forEach(c => io.observe(c));
    } else {
      counters.forEach(animateCounter);
    }
  }

  // =========================================================================
  // 4. HERO BACKGROUND GOLDEN PARTICLES
  // =========================================================================
  function initHeroParticles() {
    const canvas = document.getElementById('pub-particles-canvas');
    if (!canvas) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth || window.innerWidth;
      canvas.height = canvas.offsetHeight || window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const count = window.innerWidth < 640 ? 28 : 55;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 1.2 + Math.random() * 2.8,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -0.35 - Math.random() * 0.75,
      alpha: 0.25 + Math.random() * 0.65,
      gold: Math.random() > 0.45
    }));

    function tick() {
      const pubSite = document.getElementById('yoddha-public-website');
      if (pubSite && !pubSite.classList.contains('hidden')) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -10) { p.y = canvas.height + 10; p.x = Math.random() * canvas.width; }
          if (p.x < -10) p.x = canvas.width + 10;
          if (p.x > canvas.width + 10) p.x = -10;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = p.gold ? `rgba(217, 119, 6, ${Math.min(0.85, p.alpha)})` : `rgba(234, 88, 12, ${Math.min(0.85, p.alpha)})`;
          ctx.fill();
        }
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // =========================================================================
  // 5. 3D CARTOON MARTIAL ARTS BOY MASCOT + SCROLL JUMP & AUTO STICK SPIN
  //    State Machine: IDLE | JUMP | FALL | LAND | STICK_SPIN | CELEBRATE
  // =========================================================================
  function createYodhaMascotEngine() {
    const stage = document.getElementById('yodha-mascot-stage');
    const statePill = document.getElementById('yodha-mascot-state-pill');
    if (!stage) return null;

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let isPaused = false;
    let currentState = 'IDLE'; // IDLE | JUMP | FALL | LAND | STICK_SPIN | CELEBRATE
    let platforms = [];
    let currentTargetIdx = 0;
    let scrollStopTimer = null;
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    // Position state in viewport coordinates (x = center of mascot, y = feet bottom Y)
    const pos = {
      x: window.innerWidth < 768 ? window.innerWidth - 78 : window.innerWidth * 0.74,
      y: window.innerWidth < 768 ? window.innerHeight * 0.72 : window.innerHeight * 0.68,
      arcOffset: 0,
      scaleX: 1,
      scaleY: 1,
      leanZ: 0
    };

    const setState = (next) => {
      if (currentState === next) return;
      currentState = next;
      if (statePill) {
        const labels = {
          IDLE: 'Ready • Yoddha Boy',
          JUMP: 'Leaping...',
          FALL: 'Landing...',
          LAND: 'Landed!',
          STICK_SPIN: 'Stick Spin ✨',
          CELEBRATE: 'Jai Bhavani! 🏆'
        };
        statePill.textContent = labels[next] || 'Yoddha Boy';
      }
    };

    const spawnLandingRipple = (x, y) => {
      if (reducedMotion) return;
      const ring = document.createElement('div');
      ring.className = 'yai-landing-ripple';
      ring.style.left = `${x}px`;
      ring.style.top = `${y}px`;
      document.body.appendChild(ring);
      setTimeout(() => ring.remove(), 580);
    };

    // Bind User's Cartoon Martial Arts Boy Video inside Mascot Stage
    let mascotVideo = document.getElementById('yodha-mascot-video');
    if (!mascotVideo) {
      mascotVideo = document.createElement('video');
      mascotVideo.id = 'yodha-mascot-video';
      mascotVideo.src = 'assets/yodha-mascot.mp4';
      mascotVideo.autoplay = true;
      mascotVideo.loop = true;
      mascotVideo.muted = true;
      mascotVideo.playsInline = true;
      mascotVideo.setAttribute('playsinline', '');
      mascotVideo.setAttribute('muted', '');
      mascotVideo.preload = 'auto';
      stage.insertBefore(mascotVideo, stage.firstChild);
    }
    const ensureVideoPlay = () => {
      if (mascotVideo && !isPaused && typeof mascotVideo.play === 'function') {
        const p = mascotVideo.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      }
    };
    ensureVideoPlay();

    // Collect designated jump landing cards in document order
    const refreshPlatforms = () => {
      const nodes = Array.from(document.querySelectorAll('#yoddha-public-website [data-jump-target]'));
      platforms = nodes.filter(el => el.offsetParent !== null);
    };
    refreshPlatforms();

    const getPlatformScreenTarget = (el) => {
      const rect = el.getBoundingClientRect();
      const stageW = stage.offsetWidth || 132;
      const stageH = stage.offsetHeight || 224;
      const safeMargin = stageW * 0.52;
      // Place feet cleanly on top edge of the card (clamped safely inside viewport below header)
      let x = rect.left + rect.width * 0.5;
      if (el.dataset.jumpTarget === 'hero-pad') {
        x = window.innerWidth < 768 ? rect.left + rect.width * 0.5 : rect.left + rect.width * 0.52;
      }
      x = Math.max(safeMargin, Math.min(window.innerWidth - safeMargin, x));
      let y = rect.top + 8;
      y = Math.max(stageH + 78, Math.min(window.innerHeight - 22, y));
      return { x, y, el };
    };

    const pickNearestPlatformIndex = () => {
      if (!platforms.length) return 0;
      const vh = window.innerHeight;
      // If near very bottom, target last platform (Final CTA celebratory pose)
      if ((window.scrollY + vh) >= (document.documentElement.scrollHeight - 140)) {
        return platforms.length - 1;
      }
      if (window.scrollY < 100) return 0;

      const anchorY = vh * 0.54;
      let bestIdx = 0;
      let bestDist = Infinity;
      platforms.forEach((el, idx) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < 70 || r.top > vh + 60) return;
        const dist = Math.abs(r.top - anchorY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });
      return bestIdx;
    };

    // Place initially on Hero pad
    if (platforms[0]) {
      const p0 = getPlatformScreenTarget(platforms[0]);
      pos.x = p0.x;
      pos.y = p0.y;
      platforms[0].classList.add('is-mascot-landed');
    }

    const landOnCurrentPlatform = (withSpin) => {
      if (!platforms.length) return;
      platforms.forEach(p => p.classList.remove('is-mascot-landed'));
      const activeEl = platforms[currentTargetIdx] || platforms[0];
      activeEl.classList.add('is-mascot-landed');
      const target = getPlatformScreenTarget(activeEl);

      setState('LAND');
      spawnLandingRipple(target.x, target.y);

      if (typeof gsap !== 'undefined' && !reducedMotion) {
        gsap.killTweensOf(pos);
        gsap.to(pos, {
          x: target.x,
          y: target.y,
          arcOffset: 0,
          leanZ: 0,
          duration: 0.28,
          ease: 'power2.out'
        });
        gsap.fromTo(pos, { scaleX: 1.14, scaleY: 0.84 }, {
          scaleX: 1,
          scaleY: 1,
          duration: 0.42,
          ease: 'elastic.out(1.2, 0.45)',
          onComplete: () => {
            if (currentTargetIdx === platforms.length - 1) {
              setState('CELEBRATE');
            } else if (withSpin) {
              setState('STICK_SPIN');
            } else {
              setState('IDLE');
            }
          }
        });
      } else {
        pos.x = target.x;
        pos.y = target.y;
        pos.arcOffset = 0;
        setState(currentTargetIdx === platforms.length - 1 ? 'CELEBRATE' : (withSpin ? 'STICK_SPIN' : 'IDLE'));
      }
    };

    const onScrollHandler = () => {
      if (isPaused || !platforms.length) return;
      const nowY = window.scrollY;
      scrollVelocity = nowY - lastScrollY;
      lastScrollY = nowY;

      const nextIdx = pickNearestPlatformIndex();
      const targetEl = platforms[nextIdx] || platforms[0];
      const target = getPlatformScreenTarget(targetEl);

      if (nextIdx !== currentTargetIdx) {
        platforms.forEach(p => p.classList.remove('is-mascot-landed'));
        currentTargetIdx = nextIdx;
      }

      // Immediately stop stick spinning when scrolling resumes and jump along arc
      if (currentState === 'STICK_SPIN' || currentState === 'IDLE' || currentState === 'CELEBRATE') {
        setState('JUMP');
      } else if (pos.arcOffset < -30 && scrollVelocity > 0) {
        setState('FALL');
      } else {
        setState('JUMP');
      }

      const jumpApex = reducedMotion ? 0 : -Math.min(72, 26 + Math.abs(scrollVelocity) * 0.45);
      const dx = target.x - pos.x;
      const targetLean = Math.max(-0.18, Math.min(0.18, -dx * 0.0012));

      if (typeof gsap !== 'undefined' && !reducedMotion) {
        gsap.to(pos, {
          x: target.x,
          y: target.y,
          arcOffset: jumpApex,
          leanZ: targetLean,
          scaleX: 0.94,
          scaleY: 1.07,
          duration: 0.24,
          ease: 'power2.out',
          overwrite: 'auto'
        });
      } else {
        pos.x = target.x;
        pos.y = target.y;
        pos.arcOffset = 0;
      }

      // Scroll-stop detection debounce -> finish jump, land & start continuous STICK_SPIN!
      if (scrollStopTimer) clearTimeout(scrollStopTimer);
      scrollStopTimer = setTimeout(() => {
        if (!isPaused) landOnCurrentPlatform(true);
      }, 175);
    };

    window.addEventListener('scroll', onScrollHandler, { passive: true });
    window.addEventListener('resize', () => {
      refreshPlatforms();
      if (!isPaused && platforms[currentTargetIdx]) {
        const t = getPlatformScreenTarget(platforms[currentTargetIdx]);
        pos.x = t.x;
        pos.y = t.y;
      }
    });

    // Main 60FPS Scroll-Jump Positioning & Cartoon Video Sync Loop
    function animateLoop() {
      if (!isPaused) {
        const stageW = stage.offsetWidth || 132;
        const stageH = stage.offsetHeight || 224;
        const tx = Math.round(pos.x - stageW / 2);
        const ty = Math.max(72, Math.round(pos.y - stageH + pos.arcOffset - 4));
        const tiltDeg = Math.round((pos.leanZ || 0) * 57.3 * 10) / 10;
        stage.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${pos.scaleX}, ${pos.scaleY}) rotate(${tiltDeg}deg)`;

        if (mascotVideo) {
          mascotVideo.playbackRate = (currentState === 'STICK_SPIN' || currentState === 'CELEBRATE') ? 1.12 : 1.0;
          if (mascotVideo.paused) ensureVideoPlay();
        }
      }
      requestAnimationFrame(animateLoop);
    }
    requestAnimationFrame(animateLoop);

    // Start initial gentle stick spin right after hero entrance!
    setTimeout(() => {
      if (!isPaused && window.scrollY < 40) {
        setState('STICK_SPIN');
      }
    }, 1100);

    return {
      setPaused: (val) => {
        isPaused = Boolean(val);
        stage.style.display = isPaused ? 'none' : 'block';
        if (mascotVideo) {
          if (isPaused && typeof mascotVideo.pause === 'function') mascotVideo.pause();
          else ensureVideoPlay();
        }
      },
      refreshPlatforms
    };
  }

  // =========================================================================
  // 6. INITIALIZE PUBLIC WEBSITE & GSAP SCROLL REVEALS
  // =========================================================================
  function initPublicWebsite() {
    if (publicState.initialized) return;
    publicState.initialized = true;

    renderPrograms();
    renderPublicStudents();
    renderInstaReels();
    renderPublicSchools();
    renderGallery();
    renderPublicEvents();
    renderVerifiedStats();
    initHeroParticles();
    setupCounterObservers();

    // GSAP ScrollTrigger card reveals
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      try {
        gsap.registerPlugin(ScrollTrigger);
        const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!reduced) {
          gsap.from('.pub-hero-enter', {
            y: 28,
            opacity: 0,
            duration: 0.85,
            stagger: 0.1,
            ease: 'power3.out'
          });
        }
      } catch (e) {}
    }

    mascotEngine = createYodhaMascotEngine();
    syncPublicDataWithCloud();

    // Lightbox Escape key support
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        window.closeGalleryLightbox();
        window.closePublicDetailModal();
        window.togglePublicSidebar(false);
      }
    });

    if (window.lucide) window.lucide.createIcons();
  }

  // Expose public initializer safely
  window.initPublicWebsite = initPublicWebsite;
})();
