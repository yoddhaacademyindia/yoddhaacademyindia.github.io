const assert = require('assert');
const fs = require('fs');
const vm = require('vm');
const { execSync } = require('child_process');

const html = fs.readFileSync('index.html', 'utf8');

// 1. Ensure 0 Devanagari & clean JS syntax across all script blocks
for (let i = 0; i < html.length; i++) {
  const c = html.charCodeAt(i);
  if (c >= 0x0900 && c <= 0x097F) {
    throw new Error(`Devanagari character found in index.html at index ${i}`);
  }
}

const scriptRegex = /<script(?:\s+[^>]*)?>([\s\S]*?)<\/script>/g;
const scripts = [];
let m, idx = 0;
while ((m = scriptRegex.exec(html)) !== null) {
  const code = m[1];
  const tmp = `scratch/tmp_today_chk_${idx}.js`;
  fs.writeFileSync(tmp, code);
  execSync(`node --check "${tmp}"`);
  fs.unlinkSync(tmp);
  scripts.push(code);
  idx++;
}

// 2. Verify UI elements & Navigation wiring for BOTH Admin and Trainer
assert(html.includes('id="nav-section-today"') && html.includes('<span class="truncate">Poster</span>'), 'Missing Poster nav button on dashboard');
assert(html.includes('id="page-today"'), 'Missing #page-today section');
assert(html.includes('1. Daily Motivation'), 'Missing Daily Motivation tab');
assert(html.includes('2. Admission Open (7-Day Ads)'), 'Missing Admission Open tab');
assert(html.includes('3. Congratulations Poster'), 'Missing Congratulations Poster tab');
assert(html.includes('id="btn-today-share-poster"') && html.includes('onclick="shareTodayPoster()"'), 'Missing Share button below poster');
assert(html.includes('id="btn-today-download-poster"') && html.includes('onclick="downloadTodayPosterPng()"'), 'Missing Download HD PNG button below poster');
assert(/const allPages = \[[^\]]*'today'[^\]]*\]/.test(html), "'today' must be registered in navigateToPage allPages");
assert(!/Special Day Poster|Diwali Special Poster/i.test(html), 'Special Day / festival posters must not exist');
assert(fs.existsSync('assets/boys-squad.jpg') && fs.existsSync('assets/girls-squad.jpg') && fs.existsSync('assets/stu-boy-3.jpg') && fs.existsSync('assets/about-heritage.jpg') && fs.existsSync('assets/program-fitness.jpg'), 'Missing expected academy images used in Admission Open posters');

// 3. Extract Today Poster Studio engine & verify runtime rendering, rotation, footer & sharing
const mainScript = scripts.reduce((a, b) => (b.length > a.length ? b : a), '');
const startIdx = mainScript.indexOf('// ==================== TODAY POSTER STUDIO');
assert(startIdx !== -1, 'Could not find TODAY POSTER STUDIO module');
const todayCode = mainScript.slice(startIdx);

function makeElement(id) {
  return {
    id,
    value: id === 'today-congrats-name' ? 'Aarav Deshmukh' :
      id === 'today-congrats-title' ? 'STATE LEVEL 1ST RANK' :
      id === 'today-congrats-event' ? 'Maharashtra State Lathi-Kathi Championship 2026' :
      id === 'today-congrats-theme' ? 'gold' :
      id === 'today-admin-trainer-select' ? 'HQ' : '',
    textContent: '',
    innerHTML: '',
    src: '',
    className: '',
    files: [],
    classList: { add() {}, remove() {}, contains: () => false }
  };
}

const elements = {};
function getEl(id) {
  if (!elements[id]) elements[id] = makeElement(id);
  return elements[id];
}

const drawLog = {
  width: 0,
  height: 0,
  texts: [],
  imageDraws: [],
  reset() {
    this.width = 0;
    this.height = 0;
    this.texts = [];
    this.imageDraws = [];
  }
};

let currentAlpha = 1;
const alphaStack = [];
const canvasCtx = {
  strokeStyle: '', fillStyle: '', lineWidth: 1, font: '', textAlign: '', textBaseline: '',
  get globalAlpha() { return currentAlpha; },
  set globalAlpha(v) { currentAlpha = v; },
  createLinearGradient: () => ({ addColorStop() {} }),
  createRadialGradient: () => ({ addColorStop() {} }),
  fillRect() {}, strokeRect() {}, beginPath() {}, moveTo() {}, lineTo() {}, quadraticCurveTo() {},
  closePath() {}, arc() {}, fill() {}, stroke() {},
  save() { alphaStack.push(currentAlpha); },
  restore() { if (alphaStack.length) currentAlpha = alphaStack.pop(); },
  clip() {},
  drawImage(img) {
    drawLog.imageDraws.push({ src: img && img.src ? img.src : 'unknown', alpha: currentAlpha });
  },
  measureText: (txt) => ({ width: String(txt || '').length * 14 }),
  fillText(txt) {
    drawLog.texts.push(String(txt));
  }
};

const canvasEl = {
  set width(v) { drawLog.width = v; }, get width() { return drawLog.width; },
  set height(v) { drawLog.height = v; }, get height() { return drawLog.height; },
  getContext: () => canvasCtx,
  toDataURL: () => 'data:image/png;base64,MOCKPNG',
  toBlob: (cb) => cb(Buffer.from('MOCKPNG'))
};

let downloaded = [];
let openedUrls = [];
let sharedPayloads = [];
let canShareFiles = true;

class MockImage {
  set src(val) {
    this._src = val;
    this.width = 800;
    this.height = 800;
    if (this.onload) setTimeout(() => this.onload(), 0);
  }
  get src() { return this._src; }
}

const sandbox = {
  adminState: {
    currentUser: {
      role: 'Trainer',
      trainerId: 'YAI-TR-MH-MUM-007',
      id: 'YAI-TR-MH-MUM-007',
      name: 'Rahul Patil',
      fullName: 'Rahul Patil',
      district: 'Mumbai',
      state: 'Maharashtra'
    },
    trainers: [{
      trainerId: 'YAI-TR-MH-MUM-007',
      fullName: 'Rahul Patil',
      district: 'Mumbai',
      state: 'Maharashtra',
      mobile: '9822011223',
      address: 'Shivaji Park Ground, Dadar West, Mumbai - 400028'
    }],
    students: [{
      studentId: 'YAI-STU-26-MH-MUM-000010',
      trainerId: 'YAI-TR-MH-MUM-007',
      studentName: 'Aarav Deshmukh',
      district: 'Mumbai',
      photo: 'data:image/png;base64,STUDENTPHOTO'
    }]
  },
  document: {
    getElementById: (id) => id === 'today-poster-canvas' ? canvasEl : getEl(id),
    createElement: (tag) => {
      if (tag === 'a') return { href: '', download: '', click() { downloaded.push(this.download); } };
      return makeElement(tag);
    },
    body: { appendChild() {}, removeChild() {} }
  },
  window: {
    lucide: { createIcons() {} },
    open: (url) => openedUrls.push(url)
  },
  lucide: { createIcons() {} },
  navigator: {
    canShare: () => canShareFiles,
    share: async (payload) => { sharedPayloads.push(payload); }
  },
  File: class MockFile {
    constructor(parts, name, opts) { this.parts = parts; this.name = name; this.type = opts && opts.type; }
  },
  Image: MockImage,
  Date, Math, Promise, Object, Array, String, Number, encodeURIComponent, setTimeout, clearTimeout
};

vm.createContext(sandbox);
vm.runInContext(todayCode, sandbox);

(async () => {
  // Check 1: Footer resolution matches Mumbai example ("YODDHA ACADEMY MUMBAI" + trainer + contact + address)
  const footer = sandbox.resolveTodayBranchFooterInfo();
  assert.strictEqual(footer.branchHeading, 'YODDHA ACADEMY MUMBAI');
  assert.strictEqual(footer.trainerName, 'Rahul Patil');
  assert.strictEqual(footer.contactNumber, '9822011223');
  assert.strictEqual(footer.fullAddress, 'Shivaji Park Ground, Dadar West, Mumbai - 400028');

  // Check 2: Daily Motivation gives 3 distinct quotes
  const mot = sandbox.getTodayDailyMotivationPosters();
  assert.strictEqual(mot.length, 3);
  assert.notStrictEqual(mot[0].quote, mot[1].quote);
  assert.notStrictEqual(mot[1].quote, mot[2].quote);

  // Check 3: Weekly Admission gives 3 distinct ads
  const adm = sandbox.getTodayWeeklyAdmissionPosters();
  assert.strictEqual(adm.posters.length, 3);
  assert.strictEqual(adm.posters[0].kind, 'benefits');
  assert.strictEqual(adm.posters[1].kind, 'whatyouget');
  assert.strictEqual(adm.posters[2].kind, 'cta');

  // Check 4: Render Daily Motivation (Portrait 1080x1350)
  sandbox.initTodayPosterStudio();
  drawLog.reset();
  vm.runInContext("todayStudioState.category = 'motivation'; todayStudioState.format = 'portrait';", sandbox);
  await sandbox.renderTodayPosterCanvas();
  assert.strictEqual(drawLog.width, 1080);
  assert.strictEqual(drawLog.height, 1350);
  assert(drawLog.texts.includes('YODDHA ACADEMY MUMBAI'), 'Motivation poster missing branch district line');
  assert(drawLog.texts.some(t => t.includes('Rahul Patil') && t.includes('9822011223')), 'Motivation poster missing trainer/contact line');
  assert(drawLog.texts.some(t => t.includes('Shivaji Park Ground')), 'Motivation poster missing full address');
  const motLogos = drawLog.imageDraws.filter(d => d.src === 'logo.png');
  assert(motLogos.some(l => l.alpha < 0.2), 'Motivation poster missing background logo watermark');
  assert(motLogos.some(l => l.alpha === 1), 'Motivation poster missing corner official logo');

  // Check 5: Render Admission Open (all 3 weekly ads, Square 1080x1080 on slot 1)
  sandbox.setTodayPosterFormat('square');
  sandbox.switchTodayCategory('admission');
  for (let slot = 0; slot < 3; slot++) {
    drawLog.reset();
    vm.runInContext(`todayStudioState.admissionSlot = ${slot};`, sandbox);
    await sandbox.renderTodayPosterCanvas();
    assert.strictEqual(drawLog.width, 1080);
    assert.strictEqual(drawLog.height, 1080);
    assert(drawLog.texts.includes('YODDHA ACADEMY MUMBAI'), `Admission ad ${slot} missing district footer`);
    assert(drawLog.imageDraws.filter(d => d.src === 'logo.png').length >= 2, `Admission ad ${slot} missing watermark + corner logo`);
    if (slot > 0) {
      assert(drawLog.imageDraws.some(d => d.src.startsWith('assets/')), `Admission ad ${slot} should showcase academy Lathi-Kathi/training photo`);
    }
  }

  // Check 6: Render Congratulations Poster with uploaded photo + rank + name
  sandbox.setTodayPosterFormat('portrait');
  sandbox.switchTodayCategory('congrats');
  vm.runInContext("todayStudioState.congratsPhotoData = 'data:image/png;base64,CUSTOM_WINNER_PHOTO';", sandbox);
  drawLog.reset();
  await sandbox.renderTodayPosterCanvas();
  assert(drawLog.texts.includes('CONGRATULATIONS!'), 'Congrats poster missing headline');
  assert(drawLog.texts.includes('STATE LEVEL 1ST RANK'), 'Congrats poster missing rank badge');
  assert(drawLog.texts.includes('AARAV DESHMUKH'), 'Congrats poster missing student name');
  assert(drawLog.imageDraws.some(d => d.src === 'data:image/png;base64,CUSTOM_WINNER_PHOTO'), 'Congrats poster did not render uploaded achiever photo');
  assert(drawLog.texts.includes('YODDHA ACADEMY MUMBAI'), 'Congrats poster missing Mumbai branch footer');

  // Check 7: Mobile Web Share + Desktop Fallback + PNG Download
  await sandbox.shareTodayPoster();
  assert.strictEqual(sharedPayloads.length, 1, 'Expected Web Share API to be invoked with PNG file on mobile');
  assert.strictEqual(sharedPayloads[0].files[0].name, 'Yoddha_Congratulations_Aarav_Deshmukh.png');

  canShareFiles = false;
  await sandbox.shareTodayPoster();
  assert(downloaded.includes('Yoddha_Congratulations_Aarav_Deshmukh.png'), 'Desktop Share fallback should download PNG');
  assert(openedUrls.some(u => u.startsWith('https://wa.me/?text=')), 'Desktop Share fallback should open WhatsApp Web text share');

  downloaded = [];
  await sandbox.downloadTodayPosterPng();
  assert.deepStrictEqual(downloaded, ['Yoddha_Congratulations_Aarav_Deshmukh.png']);

  // Check 8: Admin HQ default & Admin Trainer selector switch
  sandbox.adminState.currentUser = { role: 'Admin', id: 'HQ-ADMIN', name: 'Master Admin' };
  getEl('today-admin-trainer-select').value = 'HQ';
  const hqFooter = sandbox.resolveTodayBranchFooterInfo();
  assert.strictEqual(hqFooter.branchHeading, 'YODDHA ACADEMY NEW DELHI (HQ)');

  sandbox.initTodayPosterStudio();
  getEl('today-admin-trainer-select').value = 'YAI-TR-MH-MUM-007';
  const pickedFooter = sandbox.resolveTodayBranchFooterInfo();
  assert.strictEqual(pickedFooter.branchHeading, 'YODDHA ACADEMY MUMBAI');

  console.log('ALL TODAY POSTER STUDIO CHECKS PASSED!');
})().catch(err => {
  console.error(err);
  process.exit(1);
});
