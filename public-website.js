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
    portalUrl: 'https://yoddhaacademyindia.github.io/'
  };

  // State-wise representative showcase trainers (one per state; real database trainers kept private)
  const STATE_SHOWCASE_TRAINERS = [
    {
      trainerId: 'MAHARASHTRA',
      fullName: 'Arjun Deshmukh',
      position: 'State Chief Mentor',
      district: 'Pune',
      state: 'Maharashtra',
      branch: 'Pune Regional Center',
      specialization: 'Traditional Lathi-Kathi & 10-Level Syllabus',
      experience: '12+ Years Experience'
    },
    {
      trainerId: 'GUJARAT',
      fullName: 'Devendra Solanki',
      position: 'State Chief Mentor',
      district: 'Ahmedabad',
      state: 'Gujarat',
      branch: 'Ahmedabad Regional Center',
      specialization: 'Bamboo Staff Drills & Youth Conditioning',
      experience: '10+ Years Experience'
    },
    {
      trainerId: 'KARNATAKA',
      fullName: 'Raghavendra Kulkarni',
      position: 'State Chief Mentor',
      district: 'Bengaluru',
      state: 'Karnataka',
      branch: 'Bengaluru Regional Center',
      specialization: 'Traditional Weapon Arts & School Batches',
      experience: '9+ Years Experience'
    },
    {
      trainerId: 'MADHYA PRADESH',
      fullName: 'Vikramaditya Parmar',
      position: 'State Chief Mentor',
      district: 'Indore',
      state: 'Madhya Pradesh',
      branch: 'Indore Regional Center',
      specialization: 'Lathi Spins, Balance & Arena Prep',
      experience: '11+ Years Experience'
    },
    {
      trainerId: 'RAJASTHAN',
      fullName: 'Mahendra Rathore',
      position: 'State Chief Mentor',
      district: 'Jaipur',
      state: 'Rajasthan',
      branch: 'Jaipur Regional Center',
      specialization: 'Heritage Martial Forms & Discipline',
      experience: '10+ Years Experience'
    },
    {
      trainerId: 'UTTAR PRADESH',
      fullName: 'Suryapratap Singh',
      position: 'State Chief Mentor',
      district: 'Lucknow',
      state: 'Uttar Pradesh',
      branch: 'Lucknow Regional Center',
      specialization: 'Traditional Staff Training & Fitness',
      experience: '9+ Years Experience'
    },
    {
      trainerId: 'DELHI',
      fullName: 'Siddharth Verma',
      position: 'Regional Head Coach',
      district: 'New Delhi',
      state: 'Delhi',
      branch: 'New Delhi Center',
      specialization: 'Dual-Stick Combos & Self-Discipline',
      experience: '8+ Years Experience'
    },
    {
      trainerId: 'PUNJAB',
      fullName: 'Harpreet Gill',
      position: 'State Chief Mentor',
      district: 'Chandigarh',
      state: 'Punjab',
      branch: 'Chandigarh Regional Center',
      specialization: 'Agile Footwork & Stamina Conditioning',
      experience: '10+ Years Experience'
    },
    {
      trainerId: 'HARYANA',
      fullName: 'Sandeep Hooda',
      position: 'State Chief Mentor',
      district: 'Gurugram',
      state: 'Haryana',
      branch: 'Gurugram Regional Center',
      specialization: 'Combat Reflexes & Athletic Strength',
      experience: '9+ Years Experience'
    },
    {
      trainerId: 'TELANGANA',
      fullName: 'Karthik Reddy',
      position: 'State Chief Mentor',
      district: 'Hyderabad',
      state: 'Telangana',
      branch: 'Hyderabad Regional Center',
      specialization: '10-Level Lathi Curriculum & Competitions',
      experience: '8+ Years Experience'
    },
    {
      trainerId: 'TAMIL NADU',
      fullName: 'Aravind Subramanian',
      position: 'State Chief Mentor',
      district: 'Chennai',
      state: 'Tamil Nadu',
      branch: 'Chennai Regional Center',
      specialization: 'South-West Heritage Stick Coordination',
      experience: '11+ Years Experience'
    },
    {
      trainerId: 'KERALA',
      fullName: 'Vineeth Nair',
      position: 'State Chief Mentor',
      district: 'Kochi',
      state: 'Kerala',
      branch: 'Kochi Regional Center',
      specialization: 'Flexibility, Stances & Traditional Arts',
      experience: '10+ Years Experience'
    },
    {
      trainerId: 'WEST BENGAL',
      fullName: 'Subhajit Chatterjee',
      position: 'State Chief Mentor',
      district: 'Kolkata',
      state: 'West Bengal',
      branch: 'Kolkata Regional Center',
      specialization: 'Lathi Choreography & Cultural Showcases',
      experience: '9+ Years Experience'
    },
    {
      trainerId: 'ODISHA',
      fullName: 'Biswajit Mohanty',
      position: 'State Chief Mentor',
      district: 'Bhubaneswar',
      state: 'Odisha',
      branch: 'Bhubaneswar Regional Center',
      specialization: 'Traditional Martial Drills & Youth Mentorship',
      experience: '8+ Years Experience'
    },
    {
      trainerId: 'BIHAR',
      fullName: 'Abhishek Sinha',
      position: 'State Chief Mentor',
      district: 'Patna',
      state: 'Bihar',
      branch: 'Patna Regional Center',
      specialization: 'School Fitness & Foundation Belt Prep',
      experience: '8+ Years Experience'
    }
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
      img: 'assets/program-lathi.svg',
      shortDesc: 'Authentic Indian bamboo-staff spinning, defensive blocks, footwork & rhythmic combat combinations.',
      fullDesc: 'Structured across Yoddha Academy India’s official 10-Level curriculum, students master basic grips, wrist twirls (chakkari), directional strikes, defensive parries, and synchronized dual-stick forms.',
      highlights: ['Levels 1 to 6 & Senior 1 to 4', '4-Month Guided Training Cycles', 'AI Camera + Certified Trainer Assessment']
    },
    {
      id: 'traditional-martial-arts',
      title: 'Traditional Martial Arts',
      badge: 'Cultural Heritage',
      img: 'assets/program-martial.svg',
      shortDesc: 'Preserving timeless Maratha and Indian warrior arts with structured belt grades & certification.',
      fullDesc: 'Rooted in centuries-old traditional akhada discipline, our curriculum blends classic stances, agility drills, and ceremonial kata demonstrations for today’s youth.',
      highlights: ['White to Black Belt Progression', 'QR-Verified Promotion Certificates', 'Respect, Courtesy & Honor Code']
    },
    {
      id: 'physical-fitness',
      title: 'Physical Fitness',
      badge: 'Strength & Stamina',
      img: 'assets/program-fitness.svg',
      shortDesc: 'Full-body conditioning designed to boost core power, cardiovascular endurance, balance, and reflexes.',
      fullDesc: 'Every session begins with traditional warm-ups, flexibility sequences, stance holds, and coordination drills that transform posture, reaction speed, and athletic stamina.',
      highlights: ['Dynamic Warmups & Agility', 'Hand-Eye & Stick Coordination', 'Screen-Free Active Lifestyle']
    },
    {
      id: 'self-discipline',
      title: 'Self-Discipline',
      badge: 'Character Building',
      img: 'assets/program-discipline.svg',
      shortDesc: 'Cultivating sharp focus, confidence, punctuality, respect for teachers, and calm decision-making.',
      fullDesc: 'Martial arts at Yoddha Academy goes beyond physical skill—students practice mindful breathing, goal setting across 10 achievement stars, and leadership inside school teams.',
      highlights: ['10-Star Milestone Tracking', 'Leadership & Confidence', 'Structured Akhada Etiquette']
    },
    {
      id: 'traditional-weapon-arts',
      title: 'Traditional Weapon Arts',
      badge: 'Advanced Mastery',
      img: 'assets/program-weapons.svg',
      shortDesc: 'Advanced senior-level training in double lathi combos, shield coordination, and heritage forms.',
      fullDesc: 'For students advancing into Levels 5–6 and Senior Warrior Ranks, this track introduces velocity strikes, aerial transitions, and classical shield-and-weapon choreography.',
      highlights: ['Dual-Weapon Coordination', 'Speed Drills & Jump Spins', 'Senior Dan Rank Readiness']
    },
    {
      id: 'martial-arts-performance',
      title: 'Martial Arts Performance',
      badge: 'Stage & Arena',
      img: 'assets/program-performance.svg',
      shortDesc: 'Stage demonstrations, district & state championships, and synchronized cultural showcases.',
      fullDesc: 'Athletes represent their schools and districts in Single Event and General Event championships, cultural festivals, and live demonstration showcases.',
      highlights: ['Single & General Event Formats', 'District, State & National Scope', 'Official Medals & Track Records']
    }
  ];

  const GALLERY_ITEMS = [
    { title: 'Lathi Kathi Practice', category: 'Daily Drills', img: 'assets/gallery-lathi-practice.svg', desc: 'Students practicing foundational grips, forward strikes, and high-speed wrist spins.' },
    { title: 'Students Training', category: 'Youth Warriors', img: 'assets/gallery-students-training.svg', desc: 'Disciplined group stance formations building balance, poise, and focus.' },
    { title: 'Group Activities', category: 'Team Spirit', img: 'assets/gallery-group-activities.svg', desc: 'Synchronized multi-student fitness circuits and traditional warm-up routines.' },
    { title: 'School Events', category: 'Campus Programs', img: 'assets/gallery-school-events.svg', desc: 'On-campus Lathi-Kathi workshops and annual school martial arts showcases.' },
    { title: 'Traditional Performances', category: 'Cultural Heritage', img: 'assets/gallery-traditional-performances.svg', desc: 'Ceremonial cultural programs celebrating India’s living martial heritage.' },
    { title: 'Trainer Demonstrations', category: 'Master Ustads', img: 'assets/gallery-trainer-demonstrations.svg', desc: 'Certified branch trainers demonstrating advanced spinning combos and form precision.' },
    { title: 'Academy Programs', category: '10-Level Exams', img: 'assets/gallery-academy-programs.svg', desc: 'Practical examinations, AI vision scoring, and official belt promotion ceremonies.' }
  ];

  let publicState = {
    initialized: false,
    trainers: STATE_SHOWCASE_TRAINERS.slice(),
    schools: VERIFIED_SCHOOLS_FALLBACK.slice(),
    competitions: [],
    stats: {
      students: 19,
      trainers: STATE_SHOWCASE_TRAINERS.length,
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

    renderPublicTrainers();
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

    body.innerHTML = `
      <div class="rounded-2xl overflow-hidden aspect-[16/9] border border-orange-300 mb-4">
        <img src="assets/school-campus.svg" alt="${escapeHtml(sch.name)}" class="w-full h-full object-cover">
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

  function renderPublicTrainers() {
    const track = document.getElementById('pub-trainers-slider');
    if (!track) return;
    // Always render 1 representative showcase trainer per state (never real database trainer details)
    const seenStates = new Set();
    const list = STATE_SHOWCASE_TRAINERS.filter(t => {
      const stKey = String(t.state || '').trim().toLowerCase();
      if (!stKey || seenStates.has(stKey)) return false;
      seenStates.add(stKey);
      return true;
    });
    track.innerHTML = list.map((trn, idx) => {
      const name = trn.fullName || 'State Representative Trainer';
      const desig = trn.position || 'State Chief Mentor';
      const branch = trn.branch || `${trn.district || trn.state} Center`;
      const spec = trn.specialization || 'Lathi-Kathi & Traditional Martial Arts';
      const exp = trn.experience || 'Certified 10-Level Instructor';
      return `
        <article ${idx === 0 ? 'data-jump-target="trainers-showcase"' : ''} class="yai-h-slide w-[280px] sm:w-[320px] yai-glass-card rounded-3xl p-5 flex flex-col justify-between space-y-4">
          <div class="flex items-center gap-3.5">
            <div class="w-16 h-16 rounded-2xl p-0.5 yai-gold-gradient flex-shrink-0 shadow-lg overflow-hidden">
              <div class="w-full h-full rounded-[14px] bg-orange-50 overflow-hidden flex items-center justify-center">
                <span class="text-lg font-black text-orange-700 font-rajdhani">${escapeHtml(getInitials(name))}</span>
              </div>
            </div>
            <div class="min-w-0">
              <span class="inline-block text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-orange-100 text-orange-800 border border-orange-300 mb-1">${escapeHtml(trn.state)}</span>
              <h3 class="text-lg font-black text-slate-900 font-rajdhani uppercase truncate">${escapeHtml(name)}</h3>
              <span class="text-[11px] font-bold text-orange-700 block truncate">${escapeHtml(desig)}</span>
            </div>
          </div>
          <div class="space-y-2 text-xs text-slate-700 border-t border-orange-200 pt-3">
            <div class="flex items-center gap-2"><i data-lucide="map-pin" class="w-3.5 h-3.5 text-orange-600 flex-shrink-0"></i><span>${escapeHtml(branch)}, ${escapeHtml(trn.state)}</span></div>
            <div class="flex items-center gap-2"><i data-lucide="award" class="w-3.5 h-3.5 text-amber-600 flex-shrink-0"></i><span>${escapeHtml(exp)}</span></div>
            <div class="flex items-center gap-2"><i data-lucide="swords" class="w-3.5 h-3.5 text-orange-600 flex-shrink-0"></i><span>${escapeHtml(spec)}</span></div>
          </div>
          <p class="text-[11px] text-slate-600 leading-relaxed">
            Representing ${escapeHtml(trn.state)} under Yoddha Academy India’s traditional Lathi-Kathi training standards.
          </p>
        </article>
      `;
    }).join('');
    if (window.lucide) window.lucide.createIcons();
  }

  function renderPublicSchools() {
    const grid = document.getElementById('pub-schools-grid');
    if (!grid) return;
    const list = publicState.schools.slice(0, 6);
    grid.innerHTML = list.map((sch, idx) => `
      <article data-jump-target="school-${idx}" class="pub-reveal yai-glass-card rounded-3xl overflow-hidden flex flex-col justify-between group">
        <div class="relative aspect-[16/9] overflow-hidden bg-orange-50">
          <img src="assets/school-campus.svg" alt="${escapeHtml(sch.name)}" loading="lazy" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105">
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

    // Build Three.js 3D Cartoon Indian Martial Arts Boy (or crisp 2D fallback)
    let useThree = (typeof THREE !== 'undefined');
    let renderer = null, scene = null, camera = null;
    let boyGroup = null, headGroup = null, torsoGroup = null;
    let leftArm = null, rightArm = null, leftLeg = null, rightLeg = null;
    let stickPivot = null, stickMesh = null, spinHalo = null, ribbonGroup = null;
    let fallbackCanvas = null, fallbackCtx = null;

    const initThreeScene = () => {
      try {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(stage.clientWidth || 190, stage.clientHeight || 230);
        stage.insertBefore(renderer.domElement, stage.firstChild);

        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(34, (stage.clientWidth || 190) / (stage.clientHeight || 230), 0.1, 100);
        camera.position.set(0, 1.55, 5.4);
        camera.lookAt(0, 1.15, 0);

        // Cinematic Lighting (Warm Saffron Key + Golden Rim + Cool Fill)
        scene.add(new THREE.AmbientLight(0xffffff, 0.85));
        const keyLight = new THREE.DirectionalLight(0xfff4e0, 1.35);
        keyLight.position.set(3, 6, 4);
        scene.add(keyLight);
        const rimLight = new THREE.PointLight(0xf97316, 2.2, 12);
        rimLight.position.set(-2.6, 2.8, 1.5);
        scene.add(rimLight);
        const goldFill = new THREE.PointLight(0xfbbf24, 1.3, 10);
        goldFill.position.set(2.4, 1.2, 2.2);
        scene.add(goldFill);

        // Materials
        const skinMat = new THREE.MeshStandardMaterial({ color: 0xe3a87c, roughness: 0.55 });
        const saffronMat = new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.42, metalness: 0.08 });
        const whiteKitMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.45 });
        const goldMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.3, metalness: 0.45 });
        const navyPantsMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.6 });
        const hairMat = new THREE.MeshStandardMaterial({ color: 0x171717, roughness: 0.7 });
        const eyeWhiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
        const eyePupilMat = new THREE.MeshBasicMaterial({ color: 0x0f172a });
        const bambooMat = new THREE.MeshStandardMaterial({ color: 0xd99b43, roughness: 0.42, metalness: 0.12 });

        boyGroup = new THREE.Group();
        scene.add(boyGroup);

        // Feet & Legs
        const makeLeg = (xOffset) => {
          const legPivot = new THREE.Group();
          legPivot.position.set(xOffset, 0.76, 0);
          const legMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.11, 0.66, 16), navyPantsMat);
          legMesh.position.y = -0.33;
          legPivot.add(legMesh);
          // Saffron Stripe
          const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.56, 0.18), saffronMat);
          stripe.position.set(xOffset > 0 ? 0.12 : -0.12, -0.32, 0);
          legPivot.add(stripe);
          // Training Shoe
          const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.36), whiteKitMat);
          shoe.position.set(0, -0.68, 0.06);
          legPivot.add(shoe);
          const sole = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.05, 0.37), saffronMat);
          sole.position.set(0, -0.74, 0.06);
          legPivot.add(sole);
          return legPivot;
        };
        leftLeg = makeLeg(-0.2);
        rightLeg = makeLeg(0.2);
        boyGroup.add(leftLeg, rightLeg);

        // Torso (Yodha Academy Kids Training Tunic)
        torsoGroup = new THREE.Group();
        torsoGroup.position.set(0, 1.15, 0);
        boyGroup.add(torsoGroup);

        const tunic = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.78, 20), saffronMat);
        torsoGroup.add(tunic);

        // Crisp White V-Collar & Chest Panel
        const chestPanel = new THREE.Mesh(new THREE.CylinderGeometry(0.325, 0.34, 0.44, 18, 1, false, -0.75, 1.5), whiteKitMat);
        chestPanel.position.y = 0.14;
        torsoGroup.add(chestPanel);

        // Official Yodha Academy Crest Logo on Uniform Chest!
        const badgeGeom = new THREE.CircleGeometry(0.145, 24);
        let badgeMat = new THREE.MeshBasicMaterial({ color: 0xfef3c7 });
        try {
          const texLoader = new THREE.TextureLoader();
          const logoTex = texLoader.load('logo.png');
          badgeMat = new THREE.MeshBasicMaterial({ map: logoTex, transparent: true });
        } catch (e) {}
        const chestBadge = new THREE.Mesh(badgeGeom, badgeMat);
        chestBadge.position.set(0, 0.16, 0.335);
        torsoGroup.add(chestBadge);
        const badgeRing = new THREE.Mesh(new THREE.RingGeometry(0.145, 0.165, 24), goldMat);
        badgeRing.position.set(0, 0.16, 0.338);
        torsoGroup.add(badgeRing);

        // Golden Belt Sash
        const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.355, 0.355, 0.11, 20), goldMat);
        belt.position.y = -0.18;
        torsoGroup.add(belt);
        const sashTie = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.28, 0.04), saffronMat);
        sashTie.position.set(0.12, -0.32, 0.33);
        sashTie.rotation.z = -0.25;
        torsoGroup.add(sashTie);

        // Head (Friendly Indian Cartoon Boy + Saffron Headband)
        headGroup = new THREE.Group();
        headGroup.position.set(0, 0.68, 0);
        torsoGroup.add(headGroup);

        const headMesh = new THREE.Mesh(new THREE.SphereGeometry(0.36, 24, 24), skinMat);
        headGroup.add(headMesh);

        // Hair Dome + Front Spikes
        const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.375, 22, 18, 0, Math.PI * 2, 0, Math.PI * 0.56), hairMat);
        hairCap.rotation.x = -0.18;
        headGroup.add(hairCap);
        const topTuft = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.24, 8), hairMat);
        topTuft.position.set(0, 0.42, 0.05);
        topTuft.rotation.x = 0.25;
        headGroup.add(topTuft);

        // Saffron Martial Arts Headband + Trailing Ribbons
        const headband = new THREE.Mesh(new THREE.TorusGeometry(0.358, 0.048, 10, 28), saffronMat);
        headband.rotation.x = Math.PI / 2 - 0.15;
        headband.position.y = 0.12;
        headGroup.add(headband);
        ribbonGroup = new THREE.Group();
        ribbonGroup.position.set(-0.34, 0.1, -0.12);
        const rib1 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.34, 0.02), saffronMat);
        rib1.position.set(-0.08, -0.14, 0);
        rib1.rotation.z = -0.45;
        const rib2 = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.26, 0.02), goldMat);
        rib2.position.set(-0.14, -0.06, -0.03);
        rib2.rotation.z = -0.7;
        ribbonGroup.add(rib1, rib2);
        headGroup.add(ribbonGroup);

        // Cartoon Eyes + Brows + Smile
        const makeEye = (x) => {
          const eGroup = new THREE.Group();
          eGroup.position.set(x, 0.02, 0.32);
          const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.068, 12, 12), eyeWhiteMat);
          sclera.scale.set(1, 1.2, 0.5);
          const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.038, 12, 12), eyePupilMat);
          pupil.position.z = 0.024;
          const glint = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 8), eyeWhiteMat);
          glint.position.set(0.014, 0.016, 0.045);
          const brow = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.022, 0.02), hairMat);
          brow.position.set(0, 0.095, 0.01);
          brow.rotation.z = x < 0 ? 0.14 : -0.14;
          eGroup.add(sclera, pupil, glint, brow);
          return eGroup;
        };
        headGroup.add(makeEye(-0.12), makeEye(0.12));

        // Confident Smile
        const smile = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.016, 8, 16, Math.PI), new THREE.MeshBasicMaterial({ color: 0x7c2d12 }));
        smile.position.set(0, -0.12, 0.32);
        smile.rotation.z = Math.PI;
        headGroup.add(smile);

        // Arms & Traditional Lathi-Kathi Stick
        const makeArm = (xOffset) => {
          const armPivot = new THREE.Group();
          armPivot.position.set(xOffset, 0.25, 0);
          const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.1, 0.24, 14), saffronMat);
          sleeve.position.y = -0.11;
          const foreArm = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.075, 0.28, 14), skinMat);
          foreArm.position.y = -0.34;
          const hand = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 12), skinMat);
          hand.position.y = -0.49;
          armPivot.add(sleeve, foreArm, hand);
          return armPivot;
        };
        leftArm = makeArm(-0.41);
        rightArm = makeArm(0.41);
        torsoGroup.add(leftArm, rightArm);

        // Lathi-Kathi Training Stick attached to Right Arm Pivot
        stickPivot = new THREE.Group();
        stickPivot.position.set(0, -0.49, 0.06);
        rightArm.add(stickPivot);

        stickMesh = new THREE.Group();
        stickPivot.add(stickMesh);

        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 2.35, 16), bambooMat);
        pole.rotation.z = Math.PI / 2;
        stickMesh.add(pole);

        // Decorative Saffron Grip & Bamboo Nodes
        [-0.75, -0.25, 0.25, 0.75].forEach(nx => {
          const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.049, 0.049, 0.045, 14), goldMat);
          ring.rotation.z = Math.PI / 2;
          ring.position.x = nx;
          stickMesh.add(ring);
        });
        const centerGrip = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.36, 14), saffronMat);
        centerGrip.rotation.z = Math.PI / 2;
        stickMesh.add(centerGrip);

        // Golden Spin Glow Halo (visible during STICK_SPIN!)
        spinHalo = new THREE.Mesh(
          new THREE.RingGeometry(0.95, 1.15, 36),
          new THREE.MeshBasicMaterial({ color: 0xfbbf24, side: THREE.DoubleSide, transparent: true, opacity: 0.0 })
        );
        stickPivot.add(spinHalo);

        return true;
      } catch (err) {
        console.warn('WebGL Three.js unavailable, activating smooth 2D Canvas mascot:', err);
        return false;
      }
    };

    if (useThree) {
      useThree = initThreeScene();
    }

    if (!useThree) {
      fallbackCanvas = document.createElement('canvas');
      fallbackCanvas.width = 240;
      fallbackCanvas.height = 280;
      stage.insertBefore(fallbackCanvas, stage.firstChild);
      fallbackCtx = fallbackCanvas.getContext('2d');
    }

    // Collect designated jump landing cards in document order
    const refreshPlatforms = () => {
      const nodes = Array.from(document.querySelectorAll('#yoddha-public-website [data-jump-target]'));
      platforms = nodes.filter(el => el.offsetParent !== null);
    };
    refreshPlatforms();

    const getPlatformScreenTarget = (el) => {
      const rect = el.getBoundingClientRect();
      const stageW = stage.offsetWidth || 180;
      const safeMargin = stageW * 0.52;
      // Place feet cleanly on top edge of the card (clamped safely inside viewport)
      let x = rect.left + rect.width * 0.5;
      if (el.dataset.jumpTarget === 'hero-pad') {
        x = window.innerWidth < 768 ? rect.left + rect.width * 0.5 : rect.left + rect.width * 0.52;
      }
      x = Math.max(safeMargin, Math.min(window.innerWidth - safeMargin, x));
      let y = rect.top + 8;
      y = Math.max(175, Math.min(window.innerHeight - 22, y));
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
      if (renderer && stage) {
        const w = stage.clientWidth || 190;
        const h = stage.clientHeight || 230;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
      if (!isPaused && platforms[currentTargetIdx]) {
        const t = getPlatformScreenTarget(platforms[currentTargetIdx]);
        pos.x = t.x;
        pos.y = t.y;
      }
    });

    // Main 60FPS Pose & Stick-Spin Animation Loop
    let clockTime = 0;
    let lastFrameTs = performance.now();
    let spinAngle = 0;

    function animateLoop(now) {
      const dt = Math.min(0.05, (now - lastFrameTs) / 1000);
      lastFrameTs = now;
      clockTime += dt;

      if (!isPaused) {
        // Apply viewport transform to fixed mascot stage (feet align cleanly at pos.y)
        const stageW = stage.offsetWidth || 190;
        const stageH = stage.offsetHeight || 230;
        const tx = Math.round(pos.x - stageW / 2);
        const ty = Math.round(pos.y - stageH + pos.arcOffset + 12);
        stage.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${pos.scaleX}, ${pos.scaleY})`;

        if (useThree && boyGroup) {
          boyGroup.rotation.z = pos.leanZ;
          ribbonGroup.rotation.z = Math.sin(clockTime * 7) * 0.12;

          if (currentState === 'STICK_SPIN') {
            // Smooth continuous multi-axis Lathi-Kathi spinning!
            spinAngle += dt * 13.5;
            boyGroup.position.y = Math.sin(clockTime * 5) * 0.03;
            boyGroup.rotation.y = Math.sin(clockTime * 2.4) * 0.16;
            leftLeg.rotation.x = 0.14;
            rightLeg.rotation.x = -0.14;
            leftArm.rotation.x = -0.45;
            leftArm.rotation.z = -0.35;
            rightArm.rotation.x = -1.25;
            rightArm.rotation.z = 0.25 + Math.sin(clockTime * 4) * 0.15;
            stickPivot.rotation.z = spinAngle;
            stickPivot.rotation.y = Math.sin(spinAngle * 0.5) * 0.35;
            if (spinHalo) {
              spinHalo.material.opacity = 0.42 + Math.sin(clockTime * 8) * 0.15;
              spinHalo.rotation.z = -spinAngle * 0.7;
            }
          } else if (currentState === 'JUMP' || currentState === 'FALL') {
            // Mid-air martial arts leap!
            const tuck = currentState === 'JUMP' ? 0.65 : 0.32;
            boyGroup.position.y = 0;
            boyGroup.rotation.y = Math.sin(clockTime * 6) * 0.22;
            leftLeg.rotation.x = -tuck;
            rightLeg.rotation.x = tuck * 0.7;
            leftArm.rotation.x = -1.45;
            leftArm.rotation.z = -0.55;
            rightArm.rotation.x = -1.1;
            rightArm.rotation.z = 0.65;
            stickPivot.rotation.z = 0.45;
            stickPivot.rotation.y = 0.2;
            if (spinHalo) spinHalo.material.opacity = 0;
          } else if (currentState === 'CELEBRATE') {
            // Victory pose at Final Call to Action!
            boyGroup.position.y = Math.abs(Math.sin(clockTime * 5)) * 0.09;
            boyGroup.rotation.y = Math.sin(clockTime * 2) * 0.25;
            leftLeg.rotation.x = 0.08;
            rightLeg.rotation.x = -0.08;
            leftArm.rotation.x = -2.35;
            leftArm.rotation.z = -0.35;
            rightArm.rotation.x = -2.45;
            rightArm.rotation.z = 0.35;
            spinAngle += dt * 7;
            stickPivot.rotation.z = spinAngle;
            if (spinHalo) spinHalo.material.opacity = 0.55;
          } else {
            // Natural IDLE / LAND stance
            boyGroup.position.y = Math.sin(clockTime * 3.2) * 0.035;
            boyGroup.rotation.y = Math.sin(clockTime * 1.4) * 0.12;
            leftLeg.rotation.x = 0.06;
            rightLeg.rotation.x = -0.06;
            leftArm.rotation.x = -0.22;
            leftArm.rotation.z = -0.18;
            rightArm.rotation.x = -0.78;
            rightArm.rotation.z = 0.15;
            stickPivot.rotation.z = Math.sin(clockTime * 2) * 0.12 - 0.35;
            stickPivot.rotation.y = 0.1;
            if (spinHalo) spinHalo.material.opacity = 0;
          }

          renderer.render(scene, camera);
        } else if (fallbackCtx) {
          // Crisp 2D Canvas fallback mascot
          const c = fallbackCtx;
          c.clearRect(0, 0, 240, 280);
          c.save();
          c.translate(120, 155);
          if (currentState === 'STICK_SPIN' || currentState === 'CELEBRATE') {
            spinAngle += dt * 13;
          }
          // Body (Saffron/White uniform)
          c.fillStyle = '#0f172a';
          c.fillRect(-20, 28, 15, 42);
          c.fillRect(5, 28, 15, 42);
          c.fillStyle = '#ea580c';
          c.fillRect(-24, -18, 48, 50);
          c.fillStyle = '#f59e0b';
          c.fillRect(-24, 18, 48, 8);
          // Head + Headband
          c.fillStyle = '#e3a87c';
          c.beginPath(); c.arc(0, -44, 24, 0, Math.PI * 2); c.fill();
          c.fillStyle = '#171717';
          c.beginPath(); c.arc(0, -50, 25, Math.PI, 0); c.fill();
          c.fillStyle = '#ea580c';
          c.fillRect(-25, -52, 50, 9);
          // Stick
          c.save();
          c.translate(28, -2);
          c.rotate(currentState === 'STICK_SPIN' || currentState === 'CELEBRATE' ? spinAngle : -0.45);
          if (currentState === 'STICK_SPIN' || currentState === 'CELEBRATE') {
            c.strokeStyle = 'rgba(251, 191, 36, 0.55)';
            c.lineWidth = 4;
            c.beginPath(); c.arc(0, 0, 62, 0, Math.PI * 2); c.stroke();
          }
          c.strokeStyle = '#d99b43';
          c.lineWidth = 7;
          c.lineCap = 'round';
          c.beginPath(); c.moveTo(-66, 0); c.lineTo(66, 0); c.stroke();
          c.restore();
          c.restore();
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
    renderPublicTrainers();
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
