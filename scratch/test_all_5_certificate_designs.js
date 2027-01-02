const assert = require('assert');
const fs = require('fs');
const vm = require('vm');
const { execSync } = require('child_process');

const html = fs.readFileSync('index.html', 'utf8');

// 1. Check 0 Devanagari & syntax check all script blocks
for (let i = 0; i < html.length; i++) {
  const c = html.charCodeAt(i);
  if (c >= 0x0900 && c <= 0x097F) throw new Error(`Devanagari char found in index.html at index ${i}`);
}
const scriptRegex = /<script(?:\s+[^>]*)?>([\s\S]*?)<\/script>/g;
const scripts = [];
let m, idx = 0;
while ((m = scriptRegex.exec(html)) !== null) {
  const code = m[1];
  const tmp = `scratch/tmp_all5_${idx}.js`;
  fs.writeFileSync(tmp, code);
  execSync(`node --check "${tmp}"`);
  fs.unlinkSync(tmp);
  scripts.push(code);
  idx++;
}

// 2. Verify Google Fonts & CSS classes & HTML Preview Templates
assert(html.includes('family=Cinzel:') && html.includes('family=Great+Vibes') && html.includes('family=Montserrat:'), 'Missing certificate Google Fonts in <head>');
assert(html.includes('.font-cinzel') && html.includes('.font-great-vibes') && html.includes('.font-montserrat'), 'Missing certificate typography utility classes');
assert(fs.existsSync('assets/hq-signature.png'), 'Missing clean transparent assets/hq-signature.png signature image');
assert(html.includes('assets/hq-signature.png'), 'index.html must reference assets/hq-signature.png');
assert(!html.includes('#0b4f32'), 'Old Emerald Green (#0b4f32) must be replaced with Logo Maroon (#89110f)');
assert(html.includes('id="trainer-affiliation-cert-paper"') && html.includes('id="trainer-cert-preview-img"'), 'Trainer preview must use exact 2100x1485 landscape preview image');
assert(html.includes('id="printable-certificate"') && html.includes('id="stu-cert-preview-img"'), 'Level preview must use exact 2100x1485 landscape preview image');

// 3. Extract main script block certificate functions & test runtime generation of ALL 5 certificates
const mainScript = scripts.reduce((a, b) => (b.length > a.length ? b : a), '');
const s0 = mainScript.indexOf('function formatStandardDate(');
const e0 = mainScript.indexOf('function formatStandardDateTime(');
const s1 = mainScript.indexOf('function getAcademyLogoImage(');
const e1 = mainScript.indexOf('// 14C. Share Student Promotion Certificate on WhatsApp');
const s2 = mainScript.indexOf('let activeTournamentCertCtx = null;');
const e2 = mainScript.indexOf('function openLevelUpFormModal');
const s3 = mainScript.indexOf('function resolveTrainerRegistrationDateStr(');
const e3 = mainScript.indexOf('let uploadedTrainerRegSigData = null;');
assert(s0 !== -1 && e0 !== -1 && s1 !== -1 && e1 !== -1 && s2 !== -1 && e2 !== -1 && s3 !== -1 && e3 !== -1, 'Could not extract certificate functions');

const bundle = [
  mainScript.slice(s0, e0),
  mainScript.slice(s1, e1),
  mainScript.slice(s2, e2),
  mainScript.slice(s3, e3)
].join('\n\n');

const captures = [];
function createTrackingCtx() {
  const rec = { width: 0, height: 0, fonts: new Set(), texts: [], fills: new Set(), drawnImages: [] };
  captures.push(rec);
  let currentFill = '';
  const ctx = {
    strokeStyle: '', lineWidth: 1, font: '', textAlign: '', textBaseline: '',
    get fillStyle() { return currentFill; },
    set fillStyle(v) { currentFill = v; if (typeof v === 'string') rec.fills.add(v.toLowerCase()); },
    createLinearGradient: () => ({ addColorStop() {} }),
    fillRect() {}, strokeRect() {}, beginPath() {}, moveTo() {}, lineTo() {}, quadraticCurveTo() {},
    closePath() {}, arc() {}, fill() {}, stroke() {}, setLineDash() {},
    save() {}, restore() {}, translate() {}, scale() {}, clip() {},
    drawImage(img) { rec.drawnImages.push(img && img.src ? img.src : 'img'); },
    measureText: (t) => ({ width: String(t || '').length * 16 }),
    fillText(txt) {
      rec.fonts.add(ctx.font);
      rec.texts.push(String(txt));
    }
  };
  return { ctx, rec };
}

let downloadedFiles = [];
const sandbox = {
  adminState: {
    currentUser: { role: 'Trainer', id: 'YAI-TR-MH-KOP-001', name: 'Ustad Onkar Hupare' },
    trainers: [{ id: 'YAI-TR-MH-KOP-001', fullName: 'USTAD ONKAR HUPARE', position: 'Chief Trainer', branch: 'Kolhapur Branch', district: 'Kolhapur', state: 'Maharashtra' }],
    students: [{ studentId: 'YAI-STU-26-MH-SAT-000001', studentName: 'PRATIK VILAS MORE', city: 'Satara', state: 'Maharashtra', parentMobile: '9876543210' }]
  },
  lastGeneratedCertStudent: {
    studentId: 'YAI-STU-26-MH-SAT-000001',
    studentName: 'PRATIK VILAS MORE',
    city: 'Satara',
    state: 'Maharashtra',
    lastExam: { levelNum: 3, levelName: 'Level 3: Iron Stick', aiScore: 37, trainerScore: 46, totalScore: 83, examDate: '31 Dec 2026' }
  },
  getStudentLevelNum: () => 3,
  getLevelNameByNum: () => 'Level 3: Iron Stick',
  drawCanvasRoundRect: () => {},
  openModal: () => {},
  document: {
    images: [
      { src: 'logo.png', complete: true, naturalWidth: 512, naturalHeight: 512, width: 512, height: 512 },
      { src: 'assets/hq-signature.png', complete: true, naturalWidth: 640, naturalHeight: 486, width: 640, height: 486 }
    ],
    getElementById: (id) => ({
      disabled: false, innerHTML: '', src: 'data:image/png;base64,ok',
      classList: { contains: () => id === 'stu-cert-signature-img' },
      complete: true
    }),
    createElement: (tag) => {
      if (tag === 'canvas') {
        const { ctx, rec } = createTrackingCtx();
        return {
          set width(v) { rec.width = v; }, get width() { return rec.width; },
          set height(v) { rec.height = v; }, get height() { return rec.height; },
          getContext: () => ctx,
          toBlob: (cb) => cb({ size: 2048 }),
          toDataURL: () => 'data:image/png;base64,ok'
        };
      }
      return { href: '', download: '', click() { downloadedFiles.push(this.download); } };
    },
    body: { appendChild() {}, removeChild() {} }
  },
  window: { lucide: { createIcons() {} } },
  lucide: { createIcons() {} },
  Image: class { set src(v) { this.naturalWidth = 500; this.width = 500; if (this.onload) this.onload(); } },
  URL: { createObjectURL: () => 'blob:cert', revokeObjectURL() {} },
  Math, Date, String, Number, Array, Object, Promise, setTimeout, alert: () => {}
};

vm.runInNewContext(bundle, sandbox);

// Test 1: Level Certificate
sandbox.downloadStudentPromotionCertificatePng();
// Test 2: Trainer Affiliation Certificate
sandbox.downloadTrainerAffiliationCertificate();
// Test 3, 4, 5: District, State, National Tournament Certificates
const stu = sandbox.adminState.students[0];
const sigMock = { src: 'assets/hq-signature.png', complete: true, naturalWidth: 640, naturalHeight: 486, width: 640, height: 486 };
const dis = sandbox.renderTournamentCertificateCanvas(stu, { title: 'Kolhapur District Meet', scope: 'District', category: 'Single Lathi', achievement: 'Gold Medal', date: '2026' }, null, sigMock);
const sta = sandbox.renderTournamentCertificateCanvas(stu, { title: 'Maharashtra State Cup', category: 'Double Lathi', achievement: 'Silver Medal', date: '2026' }, null, sigMock);
const nat = sandbox.renderTournamentCertificateCanvas(stu, { title: 'All India National Championship', category: 'Lathi Sparring', achievement: 'Gold Medal', date: '2026' }, null, sigMock);

assert.strictEqual(captures.length, 5, 'Expected all 5 certificates rendered');
captures.forEach((c, i) => {
  assert.strictEqual(c.width, 2100, `Cert ${i} width must be 2100`);
  assert.strictEqual(c.height, 1485, `Cert ${i} height must be 1485`);
  assert(Array.from(c.fonts).some(f => f.includes('Great Vibes')), `Cert ${i} missing Great Vibes script font`);
  assert(Array.from(c.fonts).some(f => f.includes('Montserrat')), `Cert ${i} missing Montserrat font`);
  assert(c.drawnImages.includes('assets/hq-signature.png'), `Cert ${i} missing assets/hq-signature.png signature`);
  assert(c.drawnImages.filter(x => x === 'logo.png').length <= 1, `Cert ${i} must draw at most 1 logo (no double logos!)`);
  assert(!c.texts.includes('OFFICIAL SEAL') && !c.texts.includes('MERIT'), `Cert ${i} must NOT draw rosette seals`);
  assert(c.texts.includes('VERIFIED') && c.fills.has('#b91c1c'), `Cert ${i} must draw Red VERIFIED ink stamp`);
});

// Verify each of the 5 designs uses its distinct signature palette & Title Case script name
assert(captures[0].fills.has('#4c1d95') && captures[0].fills.has('#151b26'), 'Level cert missing Royal Purple+Charcoal curves');
assert(captures[0].texts.includes('Pratik Vilas More'), 'Level cert missing Title Case script name');

assert(captures[1].fills.has('#89110f') && !captures[1].fills.has('#0b4f32'), 'Trainer cert must use Logo Maroon (#89110f) geometry instead of Emerald Green');
assert(captures[1].texts.includes('Ustad Onkar Hupare'), 'Trainer cert missing Title Case script name');

assert(captures[2].fills.has('#c2410c') && captures[2].fills.has('#ea580c'), 'District cert missing Saffron Orange & Amber chevrons');
assert(captures[2].texts.includes('DISTRICT CHAMPIONSHIP CERTIFICATE OF EXCELLENCE'));

assert(captures[3].fills.has('#0f2954') && Array.from(captures[3].fonts).some(f => f.includes('Cinzel')), 'State cert missing Sapphire & Cinzel serif');
assert(captures[3].texts.includes('STATE LEVEL CHAMPIONSHIP HONOR CERTIFICATE'));

assert(captures[4].fills.has('#111317') && Array.from(captures[4].fonts).some(f => f.includes('Cinzel')), 'National cert missing Obsidian Black & Cinzel serif');
assert(captures[4].texts.includes('NATIONAL LEVEL CERTIFICATE OF TRIUMPH & HONOR'));

// Verify Certificate Date Rules:
// 1. Trainer certificate uses Trainer's registration date (registeredAt), NOT today
const trRegDate = sandbox.resolveTrainerRegistrationDateStr({ registeredAt: '2025-08-15' });
assert(trRegDate.includes('2025') && trRegDate.includes('15'), `Trainer reg date must resolve to 15 Aug 2025, got: ${trRegDate}`);

// 2. District/State/National certificates use creation date (createdAt / date)
const todayIso = new Date().toISOString().slice(0, 10);
assert(html.includes('const createdDateStr = formatStandardDate(new Date());'), 'Tournament records must stamp exact creation date');
const natCustom = sandbox.renderTournamentCertificateCanvas(stu, { title: 'Test', scope: 'National', category: 'Lathi', achievement: 'Gold Medal', createdAt: todayIso + 'T10:00:00Z', date: todayIso }, null, sigMock);
assert(captures[captures.length - 1].texts.includes(todayIso), 'Tournament cert must display creation date');

// 3. Student Level Certificate 72h date rule uses expiresAt (submittedAt + 72h)
assert(html.includes('const resultDateObj = new Date(expiresAt);'), 'Level exam submission must compute exact 72-hour result release date');

console.log('✓ ALL 5 CERTIFICATE DESIGNS (Trainer, Level, District, State, National) + DATES VERIFIED!');
