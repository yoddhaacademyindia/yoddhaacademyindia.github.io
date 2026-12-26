/* ============================================================================
   YODDHA ACADEMY INDIA - PUBLIC-FACING ONE-PAGE ANIMATED WEBSITE CONTROLLER
   Includes:
   1. 4-State Partner Schools (2 Maharashtra, 2 Goa, 1 Tamil Nadu, 1 Karnataka)
   2. Live Competitions & Verified Milestones (5400+ Students, 568+ Trainers, 245+ Schools, 5 States)
   3. 20 Animated Community Feedback Cards (Students, Trainers & Parents)
   4. Logo Maroon Crimson (#89110f) & Pure White Particle Canvas
   5. Official @yoddhaacademy.india Top 5 Viral Instagram Reel Embeds + See More
   ============================================================================ */

(function () {
  'use strict';

  const VERIFIED_CONTACT = {
    address: 'National Headquarters, Block B-14, Connaught Place, New Delhi - 110001, India',
    email: 'yoddhaacademy5@gmail.com',
    portalUrl: 'https://yoddhaacademyindia.github.io/',
    instagramUrl: 'https://www.instagram.com/yoddhaacademy.india/'
  };

  // Showcase students wearing official Yoddha Academy kit (Boys group, Girls group + unique distinct faces)
  const SHOWCASE_STUDENTS = [
    {
      name: 'Boys Lathi Squad',
      level: 'Boys Division',
      state: 'Maharashtra',
      city: 'Pune • Kolhapur',
      img: 'assets/boys-squad.jpg',
      specialty: 'All Boys Squad in Official Yoddha Academy Kit'
    },
    {
      name: 'Girls Lathi Squad',
      level: 'Girls Division',
      state: 'Maharashtra',
      city: 'Satara • Washim',
      img: 'assets/girls-squad.jpg',
      specialty: 'All Girls Squad in Official Yoddha Academy Kit'
    },
    {
      name: 'Aarav Deshmukh',
      level: 'Level 4 Warrior',
      state: 'Maharashtra',
      city: 'Pune',
      img: 'assets/student-1.jpg',
      specialty: 'Single Stick Guard & Speed Stances'
    },
    {
      name: 'Ananya Kulkarni',
      level: 'Level 5 Warrior',
      state: 'Maharashtra',
      city: 'Kolhapur',
      img: 'assets/student-2.jpg',
      specialty: 'Traditional Lathi Discipline & Salute'
    },
    {
      name: 'Rohan Patil',
      level: 'Senior Level 1',
      state: 'Maharashtra',
      city: 'Satara',
      img: 'assets/student-3.jpg',
      specialty: 'Shoulder Staff Form & Youth Mentorship'
    },
    {
      name: 'Sai Joshi',
      level: 'Level 6 Champion',
      state: 'Maharashtra',
      city: 'Nashik',
      img: 'assets/stu-girl-2.jpg',
      specialty: 'Ceremonial Stick Salute & Balance'
    },
    {
      name: 'Vihan Pawar',
      level: 'Level 3 Warrior',
      state: 'Maharashtra',
      city: 'Washim',
      img: 'assets/stu-boy-3.jpg',
      specialty: 'Two-Hand Block & Agility Conditioning'
    },
    {
      name: 'Tanvi Shinde',
      level: 'Level 5 Warrior',
      state: 'Maharashtra',
      city: 'Sangli',
      img: 'assets/stu-girl-3.jpg',
      specialty: 'High-Speed Lathi Spin & Footwork'
    }
  ];

  // Top 5 Confirmed Yoddha Academy Kit Lathi-Kathi Reels directly from @yoddhaacademy.india
  const INSTAGRAM_REELS = [
    {
      code: 'DRcHOmTkbkg',
      title: 'Yoddha Kit Lathi-Kathi Showcase',
      tag: '42.4K Views',
      embedUrl: 'https://www.instagram.com/reel/DRcHOmTkbkg/embed/',
      url: 'https://www.instagram.com/yoddhaacademy.india/reel/DRcHOmTkbkg/'
    },
    {
      code: 'DXmDuYsAe8g',
      title: 'Courtyard Lathi-Kathi Practice',
      tag: '4,906 Views',
      embedUrl: 'https://www.instagram.com/reel/DXmDuYsAe8g/embed/',
      url: 'https://www.instagram.com/yoddhaacademy.india/reel/DXmDuYsAe8g/'
    },
    {
      code: 'DJLWbfMvOZG',
      title: 'Live Evening Crowd Demonstration',
      tag: '3,140 Views',
      embedUrl: 'https://www.instagram.com/reel/DJLWbfMvOZG/embed/',
      url: 'https://www.instagram.com/yoddhaacademy.india/reel/DJLWbfMvOZG/'
    },
    {
      code: 'DZ400-ihvWg',
      title: 'Synchronized Team Lathi Drills',
      tag: '2,195 Views',
      embedUrl: 'https://www.instagram.com/reel/DZ400-ihvWg/embed/',
      url: 'https://www.instagram.com/yoddhaacademy.india/reel/DZ400-ihvWg/'
    },
    {
      code: 'DRHctQIAQmg',
      title: 'Outdoor Lathi-Kathi Stance',
      tag: '2,004 Views',
      embedUrl: 'https://www.instagram.com/reel/DRHctQIAQmg/embed/',
      url: 'https://www.instagram.com/yoddhaacademy.india/reel/DRHctQIAQmg/'
    }
  ];

  const SCHOOL_CAMPUS_PHOTOS = [
    'assets/school-campus.jpg',
    'assets/about-heritage.jpg',
    'assets/program-fitness.jpg',
    'assets/boys-squad.jpg',
    'assets/girls-squad.jpg',
    'assets/stu-girl-3.jpg'
  ];

  // Exact 6 Partner Schools: 2 Maharashtra, 2 Goa, 1 Tamil Nadu, 1 Karnataka (each with dedicated school details)
  const PARTNER_SCHOOLS_SHOWCASE = [
    {
      name: 'Shri Shivaji Vidyalaya',
      city: 'Kolhapur',
      district: 'Kolhapur',
      state: 'Maharashtra',
      summary: 'Conducting daily Lathi-Kathi foundation & self-defense batches for Classes 3 to 10 with 10-Level practical belt exams.'
    },
    {
      name: 'New English High School',
      city: 'Pune',
      district: 'Pune',
      state: 'Maharashtra',
      summary: 'Partner Pune campus running structured morning warrior drills, flexibility training, and District Championship teams.'
    },
    {
      name: "St. Xavier's High School",
      city: 'Panaji',
      district: 'North Goa',
      state: 'Goa',
      summary: 'Goa regional training campus empowering boys and girls with traditional stick skills, agility, and stage performance.'
    },
    {
      name: 'Vidya Vikas Academy',
      city: 'Margao',
      district: 'South Goa',
      state: 'Goa',
      summary: 'Integrated campus physical education wing conducting certified Yoddha Academy Levels 1-6 martial arts batches.'
    },
    {
      name: 'Bharathi Vidya Bhavan Senior Secondary',
      city: 'Chennai',
      district: 'Chennai',
      state: 'Tamil Nadu',
      summary: 'Southern zone affiliated school promoting traditional Indian stick fighting, stamina drills, and discipline mentorship.'
    },
    {
      name: 'Rashtriya Vidyalaya Public School',
      city: 'Bengaluru',
      district: 'Bengaluru',
      state: 'Karnataka',
      summary: 'Karnataka flagship school center running co-ed Lathi-Kathi squads, coordination circuits, and National event readiness.'
    }
  ];

  // 20 Animated Community Feedback Entries (Students, Trainers, and Parents with Full Name & State)
  const FEEDBACK_REVIEWS = [
    { role: 'Student', fullName: 'Aarav Rajesh Kulkarni', state: 'Maharashtra', quote: 'Learning Lathi-Kathi at Yoddha Academy boosted my focus in school and gave me the confidence to win my District medal.' },
    { role: 'Parent', fullName: 'Sunita Mahesh Deshmukh', state: 'Maharashtra', quote: 'My son is far more disciplined, active, and off mobile screens since joining the Yoddha Academy school batch.' },
    { role: 'Trainer', fullName: 'Vikramaditya Ashokrao Shinde', state: 'Maharashtra', quote: 'The structured 10-Level syllabus and digital E-Pramanpatra system make coaching transparent and motivating for every student.' },
    { role: 'Student', fullName: 'Sanika Prabhakar Sawant', state: 'Goa', quote: 'Our Panaji school batch feels like a family. Spinning the bamboo Lathi in our official Yoddha kit fills me with pride.' },
    { role: 'Parent', fullName: 'Ramesh Narayan Kamat', state: 'Goa', quote: 'Yoddha Academy trainers teach girls self-defense with such care and safety. We are very happy with the progress.' },
    { role: 'Trainer', fullName: 'Prakash Dattaram Naik', state: 'Goa', quote: 'Students in Goa love the 4-month exam cycles and the instant recognition they receive through official certificates.' },
    { role: 'Student', fullName: 'Karthikeyan Muthu Sundaram', state: 'Tamil Nadu', quote: 'Traditional Lathi training improved my wrist strength, posture, and reflexes. The AI evaluation makes exams exciting.' },
    { role: 'Parent', fullName: 'Lakshmi Narayanan Iyer', state: 'Tamil Nadu', quote: 'Best traditional martial arts program in Chennai—it builds real inner strength alongside cultural values.' },
    { role: 'Trainer', fullName: 'Senthil Kumar Natarajan', state: 'Tamil Nadu', quote: 'Proud to lead Yoddha Academy batches in Tamil Nadu. Both boys and girls perform with remarkable coordination.' },
    { role: 'Student', fullName: 'Ananya Basavaraj Gowda', state: 'Karnataka', quote: 'Representing Bengaluru at State competitions was unforgettable. Yoddha Academy taught me fearless stage confidence.' },
    { role: 'Parent', fullName: 'Deepak Venkatesh Rao', state: 'Karnataka', quote: 'Every class balances traditional Indian heritage with structured fitness. Our daughter looks forward to practice daily.' },
    { role: 'Trainer', fullName: 'Manjunath Siddappa Patil', state: 'Karnataka', quote: 'From Level 1 grips to Senior ranks, the academy curriculum transforms students step by step with genuine merit.' },
    { role: 'Student', fullName: 'Rohan Sanjay Jadhav', state: 'Maharashtra', quote: 'Clearing Senior Level 1 and receiving my official medal certificate inspired younger students across our school.' },
    { role: 'Parent', fullName: 'Kavita Nitin Joshi', state: 'Maharashtra', quote: 'The digital portal lets us track our child marks, stars, and competition records anytime without confusion.' },
    { role: 'Student', fullName: 'Divya Krishnan Menon', state: 'Tamil Nadu', quote: 'Lathi-Kathi training gave me tremendous stamina and team spirit during our annual school festival demonstration.' },
    { role: 'Parent', fullName: 'Sandeep Raghunath Chavan', state: 'Delhi', quote: 'We deeply appreciate Yoddha Academy New Delhi HQ for maintaining national discipline and fair grading standards.' },
    { role: 'Trainer', fullName: 'Harshvardhan Virendra Sharma', state: 'Delhi', quote: 'Connecting 245+ partner schools under one disciplined Lathi-Kathi council is a proud movement for Indian sports.' },
    { role: 'Student', fullName: 'Omkar Ganpat Bhosale', state: 'Maharashtra', quote: 'Practical exams keep us disciplined every single week. Our trainer always guides us toward clean technique.' },
    { role: 'Parent', fullName: 'Meera Govind Prabhu', state: 'Goa', quote: 'Seeing children train happily together in smart uniforms instead of sitting indoors is every parent’s dream.' },
    { role: 'Trainer', fullName: 'Raghuveer Narayan Hegde', state: 'Karnataka', quote: 'The unity, respect, and passion among 5400+ students across 5 states make Yoddha Academy truly world-class.' }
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
      img: 'assets/stu-girl-3.jpg',
      shortDesc: 'Advanced senior-level training in double lathi combos, shield coordination, and heritage forms.',
      fullDesc: 'For students advancing into Levels 5–6 and Senior Warrior Ranks, this track introduces velocity strikes, aerial transitions, and classical shield-and-weapon choreography.',
      highlights: ['Dual-Weapon Coordination', 'Speed Drills & Jump Spins', 'Senior Dan Rank Readiness']
    },
    {
      id: 'martial-arts-performance',
      title: 'Martial Arts Performance',
      badge: 'Stage & Arena',
      img: 'assets/boys-squad.jpg',
      shortDesc: 'Stage demonstrations, district & state championships, and synchronized cultural showcases.',
      fullDesc: 'Athletes represent their schools and districts in Single Event and General Event championships, cultural festivals, and live demonstration showcases.',
      highlights: ['Single & General Event Formats', 'District, State & National Scope', 'Official Medals & Track Records']
    }
  ];

  const GALLERY_ITEMS = [
    { title: 'Boys Squad Training', category: 'Boys Division', img: 'assets/boys-squad.jpg', desc: 'Boys squad practicing foundational grips, strikes, and stances in official Yoddha Academy kit.' },
    { title: 'Girls Squad Training', category: 'Girls Division', img: 'assets/girls-squad.jpg', desc: 'Girls squad demonstrating synchronized Lathi-Kathi formations in official Yoddha Academy kit.' },
    { title: 'Group Fitness Drills', category: 'Team Spirit', img: 'assets/program-fitness.jpg', desc: 'Synchronized multi-student agility ladders and endurance conditioning.' },
    { title: 'School Campus Batches', category: 'Campus Programs', img: 'assets/school-campus.jpg', desc: 'On-campus Lathi-Kathi workshops and annual school martial arts rows.' },
    { title: 'Courtyard Heritage', category: 'Cultural Heritage', img: 'assets/about-heritage.jpg', desc: 'Traditional Indian akhada Lathi-Kathi practice celebrating India’s living martial heritage.' },
    { title: 'High-Speed Stick Spin', category: 'Skill Mastery', img: 'assets/stu-girl-3.jpg', desc: 'Students demonstrating rapid wrist spins and kinetic staff control.' },
    { title: 'Guard & Block Practice', category: '10-Level Syllabus', img: 'assets/stu-boy-3.jpg', desc: 'Young warriors mastering two-hand defense blocks for practical exams.' }
  ];

  let publicState = {
    initialized: false,
    students: SHOWCASE_STUDENTS.slice(),
    schools: PARTNER_SCHOOLS_SHOWCASE.slice(),
    competitions: [],
    stats: {
      students: 5400,
      trainers: 568,
      schools: 245,
      states: 5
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
  function escapeHtml(val) {
    return String(val ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  async function syncPublicDataWithCloud() {
    try {
      // Sync live published competitions only; preserve fixed 4-state partner schools and national milestone counters
      if (typeof adminState !== 'undefined' && Array.isArray(adminState.competitions)) {
        publicState.competitions = adminState.competitions;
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
        if (data && data.status === 'success' && Array.isArray(data.competitions)) {
          publicState.competitions = data.competitions;
        }
      }
    } catch (err) {
      console.warn('Public website cloud sync notice (using verified cached/default data):', err);
    }

    renderPublicStudents();
    renderInstaReels();
    renderPublicSchools();
    renderPublicEvents();
    renderFeedbackMarquee();
    renderVerifiedStats();
  }

  // =========================================================================
  // 3. DYNAMIC SECTION RENDERERS
  // =========================================================================
  function renderPrograms() {
    const grid = document.getElementById('pub-programs-grid');
    if (!grid) return;
    grid.innerHTML = TRAINING_PROGRAMS.map((p, idx) => `
      <article data-jump-target="program-${idx}" class="pub-reveal yai-glass-card rounded-3xl overflow-hidden flex flex-col justify-between group">
        <div class="relative aspect-[16/10] overflow-hidden bg-red-50">
          <img src="${p.img}" alt="${escapeHtml(p.title)}" loading="lazy" class="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105">
          <span class="absolute top-3 left-3 bg-white/95 backdrop-blur-md text-[#89110f] border border-red-200 shadow-sm text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full">
            ${escapeHtml(p.badge)}
          </span>
        </div>
        <div class="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
          <div>
            <h3 class="text-xl font-black text-slate-900 font-rajdhani uppercase tracking-wide group-hover:text-[#89110f] transition">${escapeHtml(p.title)}</h3>
            <p class="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">${escapeHtml(p.shortDesc)}</p>
          </div>
          <button type="button" onclick="openPublicProgramModal('${p.id}')" class="w-fit inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#89110f] hover:text-red-700 transition cursor-pointer group/btn">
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
      <div class="rounded-2xl overflow-hidden aspect-[16/9] border border-red-200 mb-4">
        <img src="${p.img}" alt="${escapeHtml(p.title)}" class="w-full h-full object-cover object-top">
      </div>
      <span class="inline-block text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-red-50 text-[#89110f] border border-red-200">${escapeHtml(p.badge)}</span>
      <h3 class="text-2xl font-black text-slate-900 font-rajdhani uppercase mt-2">${escapeHtml(p.title)}</h3>
      <p class="text-sm text-slate-700 mt-2 leading-relaxed">${escapeHtml(p.fullDesc)}</p>
      <div class="mt-4 space-y-2 bg-red-50/70 border border-red-200 rounded-2xl p-4">
        <h4 class="text-xs font-black uppercase text-[#89110f] tracking-wider">Key Curriculum Highlights</h4>
        ${p.highlights.map(h => `
          <div class="flex items-center gap-2 text-xs text-slate-800 font-semibold">
            <i data-lucide="check-circle-2" class="w-4 h-4 text-[#89110f] flex-shrink-0"></i>
            <span>${escapeHtml(h)}</span>
          </div>
        `).join('')}
      </div>
      <div class="mt-5 flex flex-wrap gap-3 justify-end">
        <a href="mailto:${VERIFIED_CONTACT.email}?subject=${encodeURIComponent('Program Inquiry: ' + p.title)}" class="px-5 py-2.5 yai-gold-gradient text-white text-xs font-black rounded-xl shadow-lg flex items-center gap-2">
          <i data-lucide="mail" class="w-4 h-4"></i>
          <span>Email for Details</span>
        </a>
        <button type="button" onclick="closePublicDetailModal()" class="px-4 py-2.5 bg-red-50 hover:bg-red-100 text-[#89110f] text-xs font-bold rounded-xl">Close</button>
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
      <div class="rounded-2xl overflow-hidden aspect-[16/9] border border-red-200 mb-4">
        <img src="${schoolImg}" alt="${escapeHtml(sch.name)}" class="w-full h-full object-cover">
      </div>
      <span class="inline-block text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-red-50 text-[#89110f] border border-red-200">Official Partner School</span>
      <h3 class="text-2xl font-black text-slate-900 font-rajdhani uppercase mt-2">${escapeHtml(sch.name)}</h3>
      <div class="grid grid-cols-2 gap-3 mt-4 text-xs">
        <div class="bg-red-50/70 border border-red-200 p-3 rounded-xl">
          <span class="text-slate-600 block">Location</span>
          <strong class="text-slate-900">${escapeHtml(sch.city || sch.district)}, ${escapeHtml(sch.state)}</strong>
        </div>
        <div class="bg-red-50/70 border border-red-200 p-3 rounded-xl">
          <span class="text-slate-600 block">Training System</span>
          <strong class="text-[#89110f]">10-Level Lathi-Kathi Syllabus</strong>
        </div>
      </div>
      <p class="text-xs text-slate-700 mt-4 leading-relaxed">${escapeHtml(sch.summary || '')}</p>
      <div class="mt-5 flex flex-wrap gap-3 justify-end">
        <a href="mailto:${VERIFIED_CONTACT.email}?subject=${encodeURIComponent('School Training Inquiry: ' + sch.name)}" class="px-5 py-2.5 yai-gold-gradient text-white text-xs font-black rounded-xl shadow-lg flex items-center gap-2">
          <i data-lucide="mail" class="w-4 h-4"></i>
          <span>Email School Desk</span>
        </a>
        <button type="button" onclick="closePublicDetailModal()" class="px-4 py-2.5 bg-red-50 hover:bg-red-100 text-[#89110f] text-xs font-bold rounded-xl">Close</button>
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
        <div class="relative aspect-[16/10] overflow-hidden bg-red-50">
          <img src="${stu.img}" alt="${escapeHtml(stu.name)}" loading="lazy" class="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105">
          <span class="absolute top-3 left-3 bg-white/95 backdrop-blur-md text-[#89110f] border border-red-200 shadow-sm text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full">
            ${escapeHtml(stu.level)}
          </span>
        </div>
        <div class="p-5 space-y-3 flex-1 flex flex-col justify-between">
          <div>
            <span class="inline-block text-[10px] font-black uppercase tracking-wider text-[#89110f]">${escapeHtml(stu.city)}, ${escapeHtml(stu.state)}</span>
            <h3 class="text-lg font-black text-slate-900 font-rajdhani uppercase mt-0.5 truncate">${escapeHtml(stu.name)}</h3>
            <p class="text-xs text-slate-600 mt-1.5 leading-relaxed">${escapeHtml(stu.specialty)}</p>
          </div>
          <div class="pt-2.5 border-t border-red-200 flex items-center justify-between text-[11px] font-bold text-[#89110f]">
            <span class="flex items-center gap-1.5"><i data-lucide="shield-check" class="w-3.5 h-3.5 text-[#89110f]"></i> Yoddha Student</span>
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
    const reelsHtml = INSTAGRAM_REELS.map((reel) => `
      <div class="yai-glass-card rounded-3xl overflow-hidden flex flex-col justify-between shadow-md border border-red-200 bg-white">
        <div class="flex items-center justify-between px-3.5 py-2.5 bg-red-50/70 border-b border-red-200">
          <span class="px-2.5 py-0.5 rounded-full bg-white text-[#89110f] border border-red-200 text-[10px] font-black uppercase tracking-wider flex items-center gap-1 shadow-sm">
            <i data-lucide="flame" class="w-3 h-3 text-[#89110f]"></i> ${escapeHtml(reel.tag)}
          </span>
          <a href="${reel.url}" target="_blank" rel="noopener noreferrer" class="text-[11px] font-black text-[#89110f] hover:text-red-800 flex items-center gap-1">
            <span>Open Reel</span>
            <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
          </a>
        </div>
        <div class="w-full h-[460px] bg-white overflow-hidden">
          <iframe src="${reel.embedUrl}" title="${escapeHtml(reel.title)}" class="w-full h-full border-0" loading="lazy" allowtransparency="true" allowfullscreen="true" scrolling="no"></iframe>
        </div>
        <a href="${reel.url}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2.5 bg-white hover:bg-red-50 border-t border-red-200 flex items-center justify-between text-xs font-bold text-slate-900 transition">
          <span class="truncate">${escapeHtml(reel.title)}</span>
          <span class="text-[#89110f] font-black flex items-center gap-1 flex-shrink-0">Instagram <i data-lucide="external-link" class="w-3.5 h-3.5"></i></span>
        </a>
      </div>
    `).join('');

    const seeMoreCard = `
      <a href="${VERIFIED_CONTACT.instagramUrl}" target="_blank" rel="noopener noreferrer" data-insta-link="see-more" class="rounded-3xl overflow-hidden min-h-[460px] yai-gold-gradient text-white border-2 border-red-300 shadow-xl hover:scale-[1.02] transition flex flex-col items-center justify-center p-6 text-center cursor-pointer group">
        <span class="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform">
          <i data-lucide="instagram" class="w-8 h-8 text-white"></i>
        </span>
        <span class="text-2xl font-black font-rajdhani uppercase tracking-wider leading-tight">See More</span>
        <span class="text-xs text-red-100 font-semibold mt-1.5">@yoddhaacademy.india</span>
        <p class="text-[11px] text-white/90 mt-2 max-w-[200px]">Watch all official Lathi-Kathi training videos &amp; competitions on Instagram</p>
        <span class="mt-5 px-5 py-2.5 rounded-full bg-white text-[#89110f] text-xs font-black uppercase tracking-wider flex items-center gap-2 shadow-md group-hover:translate-x-1 transition-transform">
          <span>Visit Page</span>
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
        <div class="relative aspect-[16/9] overflow-hidden bg-red-50">
          <img src="${SCHOOL_CAMPUS_PHOTOS[idx % SCHOOL_CAMPUS_PHOTOS.length]}" alt="${escapeHtml(sch.name)}" loading="lazy" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105">
          <span class="absolute top-3 right-3 bg-white/95 text-[#89110f] border border-red-200 shadow-sm text-[10px] font-black px-2.5 py-1 rounded-full">
            ${escapeHtml(sch.city)}, ${escapeHtml(sch.state)}
          </span>
        </div>
        <div class="p-5 flex-1 flex flex-col justify-between space-y-3">
          <div>
            <h3 class="text-lg font-black text-slate-900 font-rajdhani uppercase leading-snug">${escapeHtml(sch.name)}</h3>
            <p class="text-xs text-[#89110f] font-semibold mt-1 flex items-center gap-1.5">
              <i data-lucide="map-pin" class="w-3.5 h-3.5 text-[#89110f]"></i>
              <span>${escapeHtml(sch.district || sch.city)}, ${escapeHtml(sch.state)}</span>
            </p>
            <p class="text-xs text-slate-600 mt-2 leading-relaxed">${escapeHtml(sch.summary || '')}</p>
          </div>
          <button type="button" onclick="openPublicSchoolModal(${idx})" class="w-full py-2 px-3 bg-red-50 hover:bg-red-100 border border-red-200 text-[#89110f] rounded-xl text-xs font-black uppercase tracking-wider transition cursor-pointer flex items-center justify-center gap-1.5">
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
        <div class="relative aspect-[16/10] overflow-hidden bg-red-50">
          <img src="${g.img}" alt="${escapeHtml(g.title)}" loading="lazy" class="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-108">
          <div class="absolute inset-0 bg-gradient-to-t from-[#450a0a]/85 via-transparent to-transparent flex items-end p-4">
            <div>
              <span class="text-[10px] font-black uppercase tracking-widest text-red-200">${escapeHtml(g.category)}</span>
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
            <span class="text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full bg-red-50 text-[#89110f] border border-red-200">${escapeHtml(ev.badge)}</span>
            <i data-lucide="${ev.icon}" class="w-5 h-5 text-[#89110f]"></i>
          </div>
          <h3 class="text-xl font-black text-slate-900 font-rajdhani uppercase">${escapeHtml(ev.title)}</h3>
          <p class="text-xs text-[#89110f] font-bold mt-1">${escapeHtml(ev.date)}</p>
          <p class="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed">${escapeHtml(ev.desc)}</p>
        </div>
        <button type="button" onclick="openPublicLoginScreen()" class="w-fit text-xs font-black uppercase tracking-wider text-[#89110f] hover:text-red-800 flex items-center gap-1.5 cursor-pointer">
          <span>Trainer / Admin Portal</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </button>
      </article>
    `).join('');
    if (window.lucide) window.lucide.createIcons();
  }

  function renderFeedbackMarquee() {
    const track = document.getElementById('pub-feedback-marquee');
    if (!track) return;
    const renderCards = (items) => items.map((fb) => {
      const roleClass = fb.role === 'Trainer'
        ? 'bg-[#89110f] text-white border-[#89110f]'
        : (fb.role === 'Parent'
          ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
          : 'bg-red-50 text-[#89110f] border-red-200');
      return `
        <article class="yai-glass-card rounded-3xl p-5 w-[290px] sm:w-[330px] flex-shrink-0 flex flex-col justify-between space-y-4">
          <div class="space-y-3">
            <div class="flex items-center justify-between gap-2">
              <span class="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider border ${roleClass}">${escapeHtml(fb.role)}</span>
              <span class="flex items-center gap-0.5 text-amber-500 text-xs font-black">★★★★★</span>
            </div>
            <p class="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">"${escapeHtml(fb.quote)}"</p>
          </div>
          <div class="pt-3 border-t border-red-200 flex items-center justify-between gap-2">
            <div>
              <strong class="text-sm font-black text-slate-900 font-rajdhani uppercase block leading-tight">${escapeHtml(fb.fullName)}</strong>
              <span class="text-[11px] font-bold text-[#89110f] flex items-center gap-1 mt-0.5">
                <i data-lucide="map-pin" class="w-3 h-3"></i> ${escapeHtml(fb.state)}
              </span>
            </div>
            <span class="w-8 h-8 rounded-full bg-red-50 border border-red-200 flex items-center justify-center text-[#89110f] flex-shrink-0">
              <i data-lucide="quote" class="w-3.5 h-3.5"></i>
            </span>
          </div>
        </article>
      `;
    }).join('');
    // Render 20 entries duplicated seamlessly for continuous loop marquee
    track.innerHTML = renderCards(FEEDBACK_REVIEWS) + renderCards(FEEDBACK_REVIEWS);
    if (window.lucide) window.lucide.createIcons();
  }

  function renderVerifiedStats() {
    const map = {
      'pub-stat-students': { val: publicState.stats.students, suffix: '+' },
      'pub-stat-trainers': { val: publicState.stats.trainers, suffix: '+' },
      'pub-stat-schools': { val: publicState.stats.schools, suffix: '+' },
      'pub-stat-states': { val: publicState.stats.states, suffix: '' }
    };
    Object.entries(map).forEach(([id, cfg]) => {
      const el = document.getElementById(id);
      if (el) {
        el.dataset.target = String(cfg.val);
        el.dataset.suffix = cfg.suffix;
        if (el.dataset.animated === '1') el.textContent = String(cfg.val) + cfg.suffix;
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
      const suffix = el.dataset.suffix || '';
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced || typeof gsap === 'undefined') {
        el.textContent = String(target) + suffix;
        return;
      }
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 1.4,
        ease: 'power2.out',
        onUpdate: () => { el.textContent = String(Math.round(obj.val)) + suffix; }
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
  // 4. HERO BACKGROUND LOGO-MAROON PARTICLES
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
      crimson: Math.random() > 0.45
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
          ctx.fillStyle = p.crimson ? `rgba(137, 17, 15, ${Math.min(0.75, p.alpha)})` : `rgba(185, 28, 28, ${Math.min(0.65, p.alpha)})`;
          ctx.fill();
        }
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // =========================================================================
  // 5. STATIC HERO SHOWCASE
  // =========================================================================
  function createYodhaMascotEngine() {
    return null;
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
    renderFeedbackMarquee();
    renderVerifiedStats();
    initHeroParticles();
    setupCounterObservers();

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

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        window.closeGalleryLightbox();
        window.closePublicDetailModal();
        window.togglePublicSidebar(false);
      }
    });

    if (window.lucide) window.lucide.createIcons();
  }

  window.initPublicWebsite = initPublicWebsite;
})();
