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
    email: 'support.yoddhaacademyindia@gmail.com',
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

  // Exact 6 Partner Schools: 2 Maharashtra, 2 Goa, 1 Tamil Nadu, 1 Karnataka (each with dedicated school details + unique Lion pose)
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

      const defaultWebhookUrl = 'https://script.google.com/macros/s/AKfycbyMNYzlv4MPAr62C9pNmjVpafJgXA4R-fYOmDJHW4MdJx0z93_nRPSnEdzVeR07nekU/exec';
      const legacyMarker = 'AKfycbwcc_' + 'lq887ZFL8E5TxdKWqQDZcrEvSrApYLG3ex4Z0gNEECF0IYi18--yAwQjcqI1vd';
      let savedWebhook = localStorage.getItem('yoddha_webhook_url');
      if (savedWebhook && savedWebhook.indexOf(legacyMarker) !== -1) {
        try { localStorage.setItem('yoddha_webhook_url', defaultWebhookUrl); } catch (e) {}
        savedWebhook = defaultWebhookUrl;
      }
      const webhookUrl = (typeof adminState !== 'undefined' && adminState.webhookUrl) ||
        savedWebhook ||
        defaultWebhookUrl;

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
    if (typeof ScrollTrigger !== 'undefined') {
      try { ScrollTrigger.refresh(); } catch (e) {}
    }
  }

  // =========================================================================
  // 3. DYNAMIC SECTION RENDERERS
  // =========================================================================
  // Clean list of 6 Unique School Lions paired 1-to-1 with Partner Schools
  const SCHOOL_BOX_LIONS = [
    'assets/lion/lion-step-01-crossed-leg-thumbs-up.png',
    'assets/lion/lion-step-14-pointing-forward.png',
    'assets/lion/lion-step-15-pointing-up.png',
    'assets/lion/lion-step-12-sitting-on-box.png',
    'assets/lion/lion-step-07-defence-block.png',
    'assets/lion/lion-step-08-jumping.png'
  ];

  const PROGRAM_BOX_LIONS = {
    'lathi-kathi': 'assets/lion/lion-step-03-lathi-spinning.png',
    'traditional-martial-arts': 'assets/lion/lion-step-04-ready-stance.png',
    'physical-fitness': 'assets/lion/lion-step-10-running-with-lathi.png',
    'self-discipline': 'assets/lion/lion-step-02-standing-lathi-vertical.png',
    'traditional-weapon-arts': 'assets/lion/lion-step-05-side-strike.png',
    'martial-arts-performance': 'assets/lion/lion-step-06-overhead-strike.png'
  };

  function renderPrograms() {
    const grid = document.getElementById('pub-programs-grid');
    if (!grid) return;
    grid.innerHTML = TRAINING_PROGRAMS.map((p, idx) => `
      <div class="yai-lion-box-wrap relative">
        <img src="${PROGRAM_BOX_LIONS[p.id]}" alt="Yoddha Lion - ${escapeHtml(p.title)}" loading="lazy" class="yai-box-lion right-5">
        <article data-jump-target="program-${idx}" class="pub-reveal yai-glass-card rounded-3xl overflow-hidden flex flex-col justify-between group h-full">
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
      </div>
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
      <div class="yai-glass-card rounded-3xl overflow-hidden flex flex-col justify-between shadow-md border border-red-200 bg-white flex-shrink-0 w-[265px] sm:w-[290px] md:w-auto snap-start">
        <div class="flex items-center justify-between px-3.5 py-2.5 bg-red-50/70 border-b border-red-200">
          <span class="px-2.5 py-0.5 rounded-full bg-white text-[#89110f] border border-red-200 text-[10px] font-black uppercase tracking-wider flex items-center gap-1 shadow-sm">
            <i data-lucide="flame" class="w-3 h-3 text-[#89110f]"></i> ${escapeHtml(reel.tag)}
          </span>
          <a href="${reel.url}" target="_blank" rel="noopener noreferrer" class="text-[11px] font-black text-[#89110f] hover:text-red-800 flex items-center gap-1">
            <span>Open Reel</span>
            <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
          </a>
        </div>
        <div class="relative w-full h-[460px] bg-white overflow-hidden">
          <iframe src="${reel.embedUrl}" title="${escapeHtml(reel.title)}" class="w-full h-full border-0" loading="lazy" allowtransparency="true" allowfullscreen="true" scrolling="no"></iframe>
          <div onclick="this.style.display='none'" title="Tap to play Reel (swipe anywhere to scroll)" class="absolute inset-0 z-10 cursor-pointer flex items-end justify-center pb-3 bg-transparent" style="touch-action: pan-x pan-y;">
            <span class="px-2.5 py-1 rounded-full bg-black/65 text-white text-[10px] font-bold backdrop-blur-xs pointer-events-none">Tap to interact • Swipe to scroll</span>
          </div>
        </div>
        <a href="${reel.url}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2.5 bg-white hover:bg-red-50 border-t border-red-200 flex items-center justify-between text-xs font-bold text-slate-900 transition">
          <span class="truncate">${escapeHtml(reel.title)}</span>
          <span class="text-[#89110f] font-black flex items-center gap-1 flex-shrink-0">Instagram <i data-lucide="external-link" class="w-3.5 h-3.5"></i></span>
        </a>
      </div>
    `).join('');

    const seeMoreCard = `
      <a href="${VERIFIED_CONTACT.instagramUrl}" target="_blank" rel="noopener noreferrer" data-insta-link="see-more" class="rounded-3xl overflow-hidden min-h-[460px] yai-gold-gradient text-white border-2 border-red-300 shadow-xl hover:scale-[1.02] transition flex flex-col items-center justify-center p-6 text-center cursor-pointer group flex-shrink-0 w-[240px] sm:w-[265px] md:w-auto snap-start">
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
      <div class="yai-lion-box-wrap relative">
        <img src="${SCHOOL_BOX_LIONS[idx]}" alt="Yoddha Lion - ${escapeHtml(sch.name)}" loading="lazy" class="yai-box-lion left-5">
        <article data-jump-target="school-${idx}" class="pub-reveal yai-glass-card rounded-3xl overflow-hidden flex flex-col justify-between group h-full">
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
      </div>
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
  // 6. VARIED SECTION-BY-SECTION GSAP & SCROLLTRIGGER ANIMATIONS (A TO Z)
  // =========================================================================
  let sectionAnimationsBound = false;
  function initScrollProgressBar() {
    const bar = document.getElementById('pub-scroll-progress');
    if (!bar) return;
    const updateBar = () => {
      const pub = document.getElementById('yoddha-public-website');
      if (!pub || pub.classList.contains('hidden')) return;
      const docEl = document.documentElement;
      const maxScroll = Math.max(1, docEl.scrollHeight - window.innerHeight);
      const pct = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      bar.style.transform = `scaleX(${pct.toFixed(4)})`;
    };
    window.addEventListener('scroll', updateBar, { passive: true });
    updateBar();
  }

  function setupVariedSectionAnimations() {
    if (sectionAnimationsBound) return;
    sectionAnimationsBound = true;
    initScrollProgressBar();
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    try {
      gsap.registerPlugin(ScrollTrigger);
      if (typeof ScrollTrigger.config === 'function') {
        ScrollTrigger.config({ ignoreMobileResize: true });
      }

      const st = (triggerEl, startPct = 'top 92%') => ({ trigger: triggerEl, start: startPct, once: true });

      // Animate every section heading uniquely as user scrolls down A -> Z
      document.querySelectorAll('#yoddha-public-website section h2.yai-title-gradient').forEach((h2, idx) => {
        const mode = idx % 3;
        const cfg = mode === 0
          ? { y: 30, scale: 0.94, opacity: 0, duration: 0.75, ease: 'power3.out' }
          : (mode === 1
            ? { x: -38, opacity: 0, duration: 0.75, ease: 'power2.out' }
            : { x: 38, opacity: 0, duration: 0.75, ease: 'power2.out' });
        gsap.from(h2, { ...cfg, clearProps: 'transform,opacity', scrollTrigger: st(h2, 'top 94%') });
      });

      // 1. Hero (#sec-home): Staggered upward reveal + Rectangular Card Scale-Rise (Lion stays static)
      gsap.from('.pub-hero-enter', { y: 32, opacity: 0, duration: 0.85, stagger: 0.1, ease: 'power3.out', clearProps: 'transform,opacity' });
      const heroCard = document.querySelector('#sec-home .yai-glass-card');
      if (heroCard) {
        gsap.from(heroCard, { scale: 0.88, y: 32, opacity: 0, duration: 0.95, delay: 0.25, ease: 'back.out(1.4)', clearProps: 'transform,opacity' });
      }

      // 2. About (#sec-about): Left Photo Box glides from Left, Right 4 Rectangular Boxes cascade diagonally
      const aboutSec = document.getElementById('sec-about');
      if (aboutSec) {
        const aboutPhotoCard = aboutSec.querySelector('.lg\\:col-span-5 .yai-glass-card');
        const aboutCards = aboutSec.querySelectorAll('.lg\\:col-span-7 .yai-glass-card');
        if (aboutPhotoCard) {
          gsap.from(aboutPhotoCard, { x: -56, rotate: -1.5, opacity: 0, duration: 0.85, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: st(aboutSec) });
          if (window.innerWidth >= 768) {
            gsap.to(aboutPhotoCard.querySelector('img'), {
              scale: 1.06,
              ease: 'none',
              scrollTrigger: { trigger: aboutSec, start: 'top bottom', end: 'bottom top', scrub: 1.2 }
            });
          }
        }
        if (aboutCards.length) gsap.from(aboutCards, { x: 42, y: 24, opacity: 0, duration: 0.7, stagger: 0.12, ease: 'power2.out', clearProps: 'transform,opacity', scrollTrigger: st(aboutSec) });
      }

      // 3. Training Programs (#sec-programs): Pop-Scale 3D Rise ONLY on rectangular program boxes (Lions stay static)
      const progGrid = document.getElementById('pub-programs-grid');
      if (progGrid) {
        const progCards = progGrid.querySelectorAll('article.yai-glass-card');
        if (progCards.length) gsap.from(progCards, { scale: 0.86, y: 40, opacity: 0, duration: 0.75, stagger: 0.1, ease: 'back.out(1.35)', clearProps: 'transform,opacity', scrollTrigger: st(progGrid) });
      }

      // 4. Our Students & Reels (#sec-students): Horizontal Slide-In Cascade + Zoom Reels
      const stuSlider = document.getElementById('pub-students-slider');
      if (stuSlider && stuSlider.children.length) {
        gsap.from(stuSlider.children, { x: 64, opacity: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: st(stuSlider) });
      }
      const reelsGrid = document.getElementById('pub-insta-reels-grid');
      if (reelsGrid && reelsGrid.children.length) {
        gsap.from(reelsGrid.children, { scale: 0.9, y: 36, opacity: 0, duration: 0.75, stagger: 0.09, ease: 'power2.out', clearProps: 'transform,opacity', scrollTrigger: st(reelsGrid) });
      }

      // 5. Our Schools (#sec-schools): Alternating Left/Center/Right Convergence ONLY on school boxes (Lions stay static)
      const schoolsGrid = document.getElementById('pub-schools-grid');
      if (schoolsGrid) {
        const schoolCards = schoolsGrid.querySelectorAll('article.yai-glass-card');
        schoolCards.forEach((card, i) => {
          const mod = i % 3;
          const xStart = mod === 0 ? -42 : (mod === 2 ? 42 : 0);
          const yStart = mod === 1 ? 44 : 18;
          gsap.from(card, { x: xStart, y: yStart, opacity: 0, duration: 0.8, delay: i * 0.07, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: st(schoolsGrid) });
        });
      }

      // 6. Why Choose Us (#sec-why): Crisp Scale-Rotate Icon Pop & Card Lift
      const whySec = document.getElementById('sec-why');
      if (whySec) {
        const whyCards = whySec.querySelectorAll('.yai-glass-card');
        if (whyCards.length) gsap.from(whyCards, { y: 34, scale: 0.92, rotate: -1.5, opacity: 0, duration: 0.65, stagger: 0.09, ease: 'back.out(1.4)', clearProps: 'transform,opacity', scrollTrigger: st(whySec) });
      }

      // 7. Gallery (#sec-gallery): Skew-Slide Entrance
      const galSlider = document.getElementById('pub-gallery-slider');
      if (galSlider && galSlider.children.length) {
        gsap.from(galSlider.children, { x: 48, skewX: -4, opacity: 0, duration: 0.75, stagger: 0.08, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: st(galSlider) });
      }

      // 8. Achievements (#sec-achievements): Elastic Trophy Spring Bounce
      const achSec = document.getElementById('sec-achievements');
      if (achSec) {
        const statCards = achSec.querySelectorAll('.yai-glass-card');
        if (statCards.length) gsap.from(statCards, { scale: 0.75, y: 28, opacity: 0, duration: 0.9, stagger: 0.12, ease: 'elastic.out(1, 0.72)', clearProps: 'transform,opacity', scrollTrigger: st(achSec) });
      }

      // 9. Events (#sec-events): Step-Stair Upward Sweep
      const eventsGrid = document.getElementById('pub-events-grid');
      if (eventsGrid && eventsGrid.children.length) {
        gsap.from(eventsGrid.children, { y: 48, opacity: 0, duration: 0.75, stagger: 0.14, ease: 'power4.out', clearProps: 'transform,opacity', scrollTrigger: st(eventsGrid) });
      }

      // 10. Feedback (#sec-feedback): Smooth Zoom-Fade Reveal (Continuous marquee inside)
      const fbSec = document.getElementById('sec-feedback');
      if (fbSec) {
        gsap.from(fbSec.querySelector('.yai-marquee-viewport') || fbSec, { scale: 0.95, y: 24, opacity: 0, duration: 0.85, ease: 'power2.out', clearProps: 'transform,opacity', scrollTrigger: st(fbSec) });
      }

      // 11. Contact (#sec-contact): Split Curtain Rectangular Address Card (Left) + Map Card (Right)
      const contactSec = document.getElementById('sec-contact');
      if (contactSec) {
        const leftCard = contactSec.querySelector('.lg\\:col-span-5 .yai-glass-card');
        const rightMap = contactSec.querySelector('.lg\\:col-span-7');
        if (leftCard) gsap.from(leftCard, { x: -50, opacity: 0, duration: 0.85, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: st(contactSec) });
        if (rightMap) gsap.from(rightMap, { x: 50, opacity: 0, duration: 0.85, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: st(contactSec) });
      }

      // 12. Final Join CTA (#sec-join) & Footer: Grand Center Scale-Bloom + Footer Upward Glide
      const joinSec = document.getElementById('sec-join');
      if (joinSec) {
        const joinCard = joinSec.querySelector('.yai-glass-card');
        if (joinCard) gsap.from(joinCard, { scale: 0.88, y: 36, opacity: 0, duration: 0.9, ease: 'back.out(1.4)', clearProps: 'transform,opacity', scrollTrigger: st(joinSec) });
      }
      const footerEl = document.querySelector('#yoddha-public-website footer');
      if (footerEl) {
        gsap.from(footerEl, { y: 24, opacity: 0, duration: 0.7, ease: 'power2.out', clearProps: 'transform,opacity', scrollTrigger: st(footerEl, 'top 98%') });
      }
    } catch (e) {}
  }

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
    setupVariedSectionAnimations();

    mascotEngine = createYodhaMascotEngine();
    syncPublicDataWithCloud();

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        window.closeGalleryLightbox();
        window.closePublicDetailModal();
        window.togglePublicSidebar(false);
        window.togglePubMascotMenu(false);
        window.closePubHqChatbot();
      }
    });

    document.addEventListener('click', (e) => {
      const dock = document.getElementById('pub-fab-dock');
      const opts = document.getElementById('pub-fab-options');
      if (dock && opts && !opts.classList.contains('hidden') && !dock.contains(e.target)) {
        opts.classList.add('hidden');
      }
    });

    if (window.lucide) window.lucide.createIcons();
  }

  // =========================================================================
  // 7. CORNER MASCOT 2-OPTION MENU (WHATSAPP + HEADQUARTERS CHATBOT)
  // =========================================================================
  let pubChatbotSeeded = false;

  window.togglePubMascotMenu = function (forceState) {
    const opts = document.getElementById('pub-fab-options');
    if (!opts) return;
    const willOpen = typeof forceState === 'boolean' ? forceState : opts.classList.contains('hidden');
    if (willOpen) {
      opts.classList.remove('hidden');
    } else {
      opts.classList.add('hidden');
    }
    if (window.lucide) window.lucide.createIcons();
  };

  function getPubWhatsAppHref(customMsg) {
    const waLink = document.getElementById('pub-fab-whatsapp-opt');
    const baseHref = (waLink && waLink.getAttribute('href')) || 'https://wa.me/';
    if (!customMsg) return baseHref;
    const qIdx = baseHref.indexOf('?');
    const baseUrl = qIdx !== -1 ? baseHref.slice(0, qIdx) : baseHref;
    return `${baseUrl}?text=${encodeURIComponent(customMsg)}`;
  }

  function appendChatbotBubble(sender, htmlBody) {
    const box = document.getElementById('pub-chatbot-messages');
    if (!box) return;
    const wrap = document.createElement('div');
    const isUser = sender === 'user';
    wrap.className = isUser ? 'flex justify-end' : 'flex justify-start';
    wrap.innerHTML = isUser
      ? `<div class="max-w-[85%] px-3.5 py-2.5 rounded-2xl rounded-br-sm yai-gold-gradient text-white font-semibold shadow-sm leading-relaxed">${htmlBody}</div>`
      : `<div class="max-w-[90%] px-3.5 py-2.5 rounded-2xl rounded-bl-sm bg-white border border-red-200 text-slate-800 font-medium shadow-sm leading-relaxed space-y-1.5">${htmlBody}</div>`;
    box.appendChild(wrap);
    box.scrollTop = box.scrollHeight;
  }

  function buildHeadquartersReply(questionText) {
    const q = String(questionText || '').toLowerCase();
    const waHref = getPubWhatsAppHref(`Hello Yoddha Academy Headquarters, I have a question: ${questionText}`);

    if (q.includes('admission') || q.includes('join') || q.includes('fee') || q.includes('enroll') || q.includes('register') || q.includes('form')) {
      return `<strong>Admissions &amp; Joining (Central HQ):</strong><br>Students can join Yoddha Academy India through any of our <strong>245+ partner schools</strong> or regional certified branches across <strong>5 states</strong> (Maharashtra, Goa, Karnataka, Tamil Nadu &amp; New Delhi). Training follows our 10-Level Lathi-Kathi &amp; Martial Arts curriculum with official Yoddha kit and digital Student ID.<br><a href="${waHref}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 mt-1 px-2.5 py-1 rounded-lg bg-[#25D366] text-white font-black text-[10px]">Message HQ on WhatsApp</a>`;
    }
    if (q.includes('program') || q.includes('course') || q.includes('lathi') || q.includes('weapon') || q.includes('fitness') || q.includes('training')) {
      return `<strong>Our Official Training Programs:</strong><br>• Lathi Kathi Training (grips, rotations, blocks)<br>• Traditional Indian Martial Arts<br>• Physical Fitness &amp; Agility Conditioning<br>• Self-Discipline (10-Star Milestone System)<br>• Traditional Weapon Arts (Senior Levels)<br>• Martial Arts Stage &amp; Championship Performances`;
    }
    if (q.includes('school') || q.includes('branch') || q.includes('state') || q.includes('maharashtra') || q.includes('goa') || q.includes('karnataka') || q.includes('tamil')) {
      return `<strong>Pan-India Network:</strong><br>Yoddha Academy India currently serves <strong>5,400+ students</strong> with <strong>568+ certified trainers</strong> across <strong>245+ schools</strong> in <strong>5 states</strong> (including Maharashtra, Goa, Karnataka, Tamil Nadu, and New Delhi HQ).`;
    }
    if (q.includes('exam') || q.includes('level') || q.includes('cert') || q.includes('mark') || q.includes('medal') || q.includes('tournament') || q.includes('match')) {
      return `<strong>10-Level Exam &amp; E-Pramanpatra:</strong><br>Students progress through Levels 1–6 and Senior Levels 1–4. Practical video exams are reviewed by <strong>Central Headquarters (50 marks, declared after 72 hours)</strong> and Certified Trainers (50 marks), issuing verified E-Pramanpatra certificates plus District, State &amp; National tournament medal certificates.`;
    }
    if (q.includes('address') || q.includes('contact') || q.includes('hq') || q.includes('headquarter') || q.includes('delhi') || q.includes('email') || q.includes('location') || q.includes('whatsapp')) {
      return `<strong>Yoddha Academy Central Headquarters:</strong><br>📍 Block B-14, Connaught Place, New Delhi - 110001, India<br>✉️ Email: <strong>support.yoddhaacademyindia@gmail.com</strong><br><a href="${waHref}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 mt-1 px-2.5 py-1 rounded-lg bg-[#25D366] text-white font-black text-[10px]">Chat Directly on WhatsApp</a>`;
    }
    if (q.includes('trainer') || q.includes('login') || q.includes('portal') || q.includes('id')) {
      return `<strong>Portal Access &amp; Trainers:</strong><br>Certified Trainers &amp; Master Admin can sign in anytime using the <strong>Menu -> Portal Login</strong> option. New trainers complete registration with official digital signature agreement via Central HQ.`;
    }
    return `<strong>Central Headquarters Support:</strong><br>Thank you for contacting Yoddha Academy India Headquarters! For branch-specific batch timings, admissions, or direct assistance with <em>"${escapeHtml(questionText)}"</em>, please tap below to send your message directly to our HQ desk or email <strong>support.yoddhaacademyindia@gmail.com</strong>.<br><a href="${waHref}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 mt-1 px-2.5 py-1 rounded-lg bg-[#25D366] text-white font-black text-[10px]">Send Query to HQ on WhatsApp</a>`;
  }

  window.openPubHqChatbot = function () {
    window.togglePubMascotMenu(false);
    const panel = document.getElementById('pub-hq-chatbot-panel');
    const dock = document.getElementById('pub-fab-dock');
    if (dock) dock.classList.add('hidden');
    if (panel) panel.classList.remove('hidden');

    if (!pubChatbotSeeded) {
      pubChatbotSeeded = true;
      appendChatbotBubble('bot', 'Namaskar! Welcome to <strong>Yoddha Academy India Headquarters (New Delhi)</strong>.<br>Ask any question about Admissions, Training Programs, Schools, 10-Level Exams, or HQ Contact!');
    }
    const input = document.getElementById('pub-chatbot-input');
    if (input) setTimeout(() => input.focus(), 100);
    if (window.lucide) window.lucide.createIcons();
  };

  window.closePubHqChatbot = function () {
    const panel = document.getElementById('pub-hq-chatbot-panel');
    const dock = document.getElementById('pub-fab-dock');
    if (panel) panel.classList.add('hidden');
    if (dock) dock.classList.remove('hidden');
  };

  window.sendPubChatbotQuick = function (topicText) {
    if (!pubChatbotSeeded) window.openPubHqChatbot();
    appendChatbotBubble('user', escapeHtml(topicText));
    setTimeout(() => {
      appendChatbotBubble('bot', buildHeadquartersReply(topicText));
    }, 180);
  };

  window.handlePubChatbotSubmit = function (event) {
    if (event) event.preventDefault();
    const input = document.getElementById('pub-chatbot-input');
    if (!input) return;
    const text = String(input.value || '').trim();
    if (!text) return;
    input.value = '';
    appendChatbotBubble('user', escapeHtml(text));
    setTimeout(() => {
      appendChatbotBubble('bot', buildHeadquartersReply(text));
    }, 220);
  };

  window.initPublicWebsite = initPublicWebsite;
})();
