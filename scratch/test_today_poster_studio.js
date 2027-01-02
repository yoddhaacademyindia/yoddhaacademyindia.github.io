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

// 2. Verify Canva-style UI elements & Navigation wiring for BOTH Admin and Trainer
assert(html.includes('id="nav-section-today"') && html.includes('<span class="truncate">Poster</span>'), 'Missing Poster nav button on dashboard');
assert(html.includes('id="yoddha-nav-distinct-borders"'), 'Missing distinct border styles for nav buttons');
const navBorderIds = ['nav-section-students', 'nav-section-profile', 'nav-section-verify', 'nav-section-trainers', 'nav-section-notices', 'nav-section-attendance', 'nav-section-today', 'nav-section-courses', 'nav-section-growth', 'nav-section-competition'];
const navColors = navBorderIds.map(id => {
  const mCol = html.match(new RegExp(`#nav-sections-grid #${id} \\{[^}]*border: 2px solid (#[0-9a-fA-F]{6})`));
  return mCol ? mCol[1].toLowerCase() : null;
});
assert(navColors.every(Boolean), 'Every nav button must define a distinct border color');
assert(new Set(navColors).size === navBorderIds.length, 'Every nav button border color must be unique');
assert(html.includes('id="page-today"') && html.includes('<span>Poster Studio</span>'), 'Missing #page-today Poster Studio section');
assert(html.includes('1. Yoddha Honour') && html.includes('4 Award Posters') && html.includes('2. Admission') && html.includes('3. Congrats'), 'Missing 3 clean tabs (1. Yoddha Honour, 2. Admission, 3. Congrats)');
assert(html.includes('id="today-poster-photo-input"') && html.includes('id="today-edit-badge"') && html.includes('id="today-edit-headline"') && html.includes('id="today-edit-sub"'), 'Missing Canva Photo & Word controls');
assert(html.includes('id="today-congrats-multi-controls"') && html.includes('id="today-congrats-main-headline"') && html.includes('id="today-congrats-competition"') && html.includes('id="btn-add-congrats-winner"'), 'Missing 1-to-6 Congrats multi-winner controls');
assert(html.includes('id="btn-today-share-poster"') && html.includes('onclick="shareTodayPoster()"'), 'Missing Share button below poster');
assert(html.includes('id="btn-today-download-poster"') && html.includes('onclick="downloadTodayPosterPng()"'), 'Missing Download HD PNG button below poster');
assert(/const allPages = \[[^\]]*'today'[^\]]*\]/.test(html), "'today' must be registered in navigateToPage allPages");
assert(!html.includes('id="today-admin-branch-bar"') && !html.includes('id="today-admin-trainer-select"'), 'Master Admin Preview branch switcher box must be removed');
assert(!/Special Day Poster|Diwali Special Poster/i.test(html), 'Special Day / festival posters must not exist');
assert(fs.existsSync('assets/boys-squad.jpg') && fs.existsSync('assets/girls-squad.jpg') && fs.existsSync('assets/stu-boy-3.jpg') && fs.existsSync('assets/about-heritage.jpg') && fs.existsSync('assets/student-1.jpg'), 'Missing academy gallery images');

// 3. Extract Poster Studio engine & verify Canva runtime behavior
const mainScript = scripts.reduce((a, b) => (b.length > a.length ? b : a), '');
const startIdx = mainScript.indexOf('// ==================== TODAY POSTER STUDIO');
assert(startIdx !== -1, 'Could not find TODAY POSTER STUDIO module');
const todayCode = mainScript.slice(startIdx);

function makeElement(id) {
  return {
    id,
    value: id === 'today-admin-trainer-select' ? 'HQ' : '',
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
  fillTextCalls: [],
  reset() {
    this.width = 0;
    this.height = 0;
    this.texts = [];
    this.imageDraws = [];
    this.fillTextCalls = [];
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
  drawImage(img, ...args) {
    const x = args.length >= 8 ? args[4] : (args.length >= 2 ? args[0] : 0);
    const y = args.length >= 8 ? args[5] : (args.length >= 2 ? args[1] : 0);
    const w = args.length >= 8 ? args[6] : (args.length >= 4 ? args[2] : 0);
    drawLog.imageDraws.push({ src: img && img.src ? img.src : 'unknown', alpha: currentAlpha, x, y, w, cropped: args.length >= 8 });
  },
  measureText: (txt) => ({ width: String(txt || '').length * 14 }),
  fillText(txt, x, y) {
    drawLog.texts.push(String(txt));
    drawLog.fillTextCalls.push({ txt: String(txt), x, y, font: canvasCtx.font });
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
  // 1. Dynamic Mumbai footer formatting
  const footer = sandbox.resolveTodayBranchFooterInfo();
  assert.strictEqual(footer.branchHeading, 'YODDHA ACADEMY MUMBAI');
  assert.strictEqual(footer.trainerName, 'Rahul Patil');
  assert.strictEqual(footer.contactNumber, '9822011223');
  assert.strictEqual(footer.fullAddress, 'Shivaji Park Ground, Dadar West, Mumbai - 400028');

  // 2. Yoddha Honour (4 distinct award posters + center photo upload + word edits)
  const honours = sandbox.getTodayYoddhaHonourPosters();
  assert.strictEqual(honours.length, 4);
  assert(honours[0].awardTitle.includes('100% Attendance Award'));
  assert(honours[1].awardTitle.includes('Student of the Month Award'));
  assert(honours[2].awardTitle.includes('Most Improved Student Award'));
  assert(honours[3].awardTitle.includes('Discipline Warrior Award'));

  sandbox.initTodayPosterStudio();
  drawLog.reset();
  await sandbox.renderTodayPosterCanvas();
  assert.strictEqual(drawLog.width, 1080);
  assert.strictEqual(drawLog.height, 1350);
  assert(drawLog.texts.includes('🏆 YODDHA HONOUR 🏆'), 'YODDHA HONOUR must have trophies on both sides');
  assert(drawLog.texts.includes('🌸 CONGRATULATIONS! 🌸'), 'CONGRATULATIONS must have flowers on both sides');
  assert(drawLog.texts.includes('100% ATTENDANCE AWARD'), 'Missing 100% Attendance Award pill');
  assert(drawLog.texts.includes('YODDHA ACADEMY MUMBAI'), 'Missing branch district footer');

  // Verify footer line order: Branch -> Address -> Trainer/Mobile (with equal font size smaller than heading)
  const fHeadCall = drawLog.fillTextCalls.find(c => c.txt === 'YODDHA ACADEMY MUMBAI');
  const fAddrCall = drawLog.fillTextCalls.find(c => c.txt.includes('Shivaji Park Ground'));
  const fTrnCall = drawLog.fillTextCalls.find(c => c.txt.includes('Rahul Patil') && c.txt.includes('9822011223'));
  assert(fHeadCall && fAddrCall && fTrnCall, 'Missing footer heading, address, or trainer line');
  assert(fHeadCall.y < fAddrCall.y && fAddrCall.y < fTrnCall.y, 'Footer order must be Branch -> Address -> Trainer & Phone');
  assert(fAddrCall.font.includes('19px') && fTrnCall.font.includes('19px'), 'Address and Trainer/Phone must share matching 19px size smaller than heading');

  // Verify indian-languages.js exports all 4 exact Marathi award citations
  const langSrc = fs.readFileSync('indian-languages.js', 'utf8');
  assert(langSrc.includes('आपण Yoddha Academy मधील संपूर्ण प्रशिक्षण कालावधीत 100% उपस्थिती नोंदवून'), 'Missing exact Marathi citation 1');
  assert(langSrc.includes('आपण आपल्या उत्कृष्ट कामगिरीने, मेहनतीने, प्रशिक्षणातील सक्रिय सहभागाने'), 'Missing exact Marathi citation 2');
  assert(langSrc.includes('आपण आपल्या सातत्यपूर्ण मेहनतीने, जिद्दीने आणि नियमित सरावाने'), 'Missing exact Marathi citation 3');
  assert(langSrc.includes('आपल्या उत्कृष्ट शिस्तप्रिय स्वभावामुळे, प्रशिक्षकांप्रती असलेल्या आदरभावनेमुळे'), 'Missing exact Marathi citation 4');
  const wmDraws = drawLog.imageDraws.filter(d => d.src === 'logo.png' && d.alpha < 0.2);
  assert.strictEqual(wmDraws.length, 2, 'Must draw 2 symmetric logo watermarks on left & right of center photo');
  assert(wmDraws[0].x < 250 && wmDraws[1].x > 700, 'Left & right watermarks must flank the center student photo');
  assert(drawLog.imageDraws.filter(d => d.src === 'logo.png').some(l => l.alpha === 1 && l.w >= 104 && l.w <= 125 && l.y >= 36 && l.cropped), 'Corner official logo should be lowered cleanly (y>=36) with tight crest crop');

  // Verify all 10 themes are clean white-based geometric pastels and swatch grid has zero dark maroon classes
  const themesObj = vm.runInContext('TODAY_COLOR_THEMES', sandbox);
  Object.keys(themesObj).forEach(k => {
    assert.strictEqual(themesObj[k].bg1, '#ffffff', `Theme ${k} must have bright #ffffff base`);
    assert.strictEqual(themesObj[k].style, 'geometric', `Theme ${k} must use crisp geometric style`);
  });
  const swatchBlock = html.slice(html.indexOf('id="today-color-swatches"'), html.indexOf('id="today-single-poster-controls"'));
  assert(!swatchBlock.includes('border-orange-') && !swatchBlock.includes('border-amber-'), 'Swatches must not use overridden orange/amber border classes');

  // Fresh color theme switching check (all 10 themes)
  const all10 = ['freshAqua', 'freshMint', 'freshRainbow', 'freshPeach', 'freshRose', 'freshSky', 'freshGold', 'freshLilac', 'freshPistachio', 'freshCoral'];
  assert(all10.every(k => html.includes(`setPosterColorTheme('${k}')`)), 'Expected all 10 fresh pastel color theme buttons in HTML');
  sandbox.setPosterColorTheme('freshCoral');
  await sandbox.renderTodayPosterCanvas();

  // Yoddha Honour supports uploading/picking 1 centered student photo + editing student name
  vm.runInContext("todayStudioState.customPhotoData = 'data:image/png;base64,HONOUR_STU_PHOTO';", sandbox);
  getEl('today-edit-headline').value = 'VIRAJ DESHMUKH';
  getEl('today-edit-sub').value = 'Honoured for 100% punctuality in Morning Batch';
  drawLog.reset();
  await sandbox.onPosterTextEdited();
  await sandbox.renderTodayPosterCanvas();
  assert(drawLog.texts.includes('VIRAJ DESHMUKH'), 'Edited student name did not render on Yoddha Honour poster');
  assert(drawLog.imageDraws.some(d => d.src === 'data:image/png;base64,HONOUR_STU_PHOTO'), 'Yoddha Honour poster must render centered uploaded photo');

  // Reset restores default award student text & verify all 4 award slots render cleanly
  sandbox.resetPosterTextToDefault();
  assert.notStrictEqual(getEl('today-edit-headline').value, 'VIRAJ DESHMUKH');
  for (let slot = 0; slot < 4; slot++) {
    drawLog.reset();
    sandbox.selectPosterSlot(slot);
    await sandbox.renderTodayPosterCanvas();
    assert(drawLog.texts.includes(honours[slot].badge), `Award badge missing for slot ${slot}`);
  }
  sandbox.selectPosterSlot(0);
  sandbox.clearPosterCustomPhoto();

  // 3. Weekly Admission Open (3 ads, clean chips + custom hero photo + square toggle)
  sandbox.setTodayPosterFormat('square');
  sandbox.switchTodayCategory('admission');
  vm.runInContext("pickPresetPosterPhoto('assets/girls-squad.jpg');", sandbox);
  sandbox.setPosterPhotoZoom(130);
  const adm = sandbox.getTodayWeeklyAdmissionPosters();
  assert.strictEqual(adm.posters.length, 3);
  for (let slot = 0; slot < 3; slot++) {
    drawLog.reset();
    sandbox.selectPosterSlot(slot);
    await sandbox.renderTodayPosterCanvas();
    assert.strictEqual(drawLog.width, 1080);
    assert.strictEqual(drawLog.height, 1080);
    assert(drawLog.texts.includes('YODDHA ACADEMY MUMBAI'), `Admission ad ${slot} missing branch footer`);
    assert(drawLog.imageDraws.some(d => d.src === 'assets/girls-squad.jpg'), 'Selected photo should render on Admission poster');
  }

  // 4. Multi-Winner (1 to 6) Congratulations poster checks
  sandbox.setTodayPosterFormat('portrait');
  sandbox.switchTodayCategory('congrats');
  getEl('today-congrats-main-headline').value = 'HEARTIEST CONGRATULATIONS!';
  getEl('today-congrats-competition').value = 'Maharashtra State Lathi-Kathi Championship 2026';

  // Single winner -> centered (x === 540)
  sandbox.updateCongratsWinnerField(0, 'name', 'AARAV DESHMUKH');
  sandbox.updateCongratsWinnerField(0, 'school', 'New English School, Mumbai');
  sandbox.updateCongratsWinnerField(0, 'rank', 'STATE GOLD MEDALIST');
  vm.runInContext("todayStudioState.congratsWinners[0].photo = 'data:image/png;base64,WINNER_1';", sandbox);
  drawLog.reset();
  await sandbox.renderTodayPosterCanvas();
  assert(drawLog.texts.includes('HEARTIEST CONGRATULATIONS!'), 'Congrats headline missing');
  assert(drawLog.texts.includes('Maharashtra State Lathi-Kathi Championship 2026'), 'Competition subtitle missing');
  assert(drawLog.texts.includes('STATE GOLD MEDALIST'), 'Winner 1 rank missing');
  const w1Call = drawLog.fillTextCalls.find(c => c.txt === 'AARAV DESHMUKH');
  assert(w1Call && w1Call.x === 540, 'Single winner must be centered horizontally at x=540');
  assert(drawLog.texts.includes('New English School, Mumbai'), 'Winner 1 school name missing');
  assert(drawLog.imageDraws.some(d => d.src === 'data:image/png;base64,WINNER_1'), 'Winner 1 uploaded photo missing');

  // 2 winners -> side-by-side (left x=300, right x=780)
  sandbox.addCongratsWinner();
  sandbox.updateCongratsWinnerField(1, 'name', 'RIYA SHINDE');
  sandbox.updateCongratsWinnerField(1, 'school', 'Podar International School');
  drawLog.reset();
  await sandbox.renderTodayPosterCanvas();
  const c2Left = drawLog.fillTextCalls.find(c => c.txt === 'AARAV DESHMUKH');
  const c2Right = drawLog.fillTextCalls.find(c => c.txt === 'RIYA SHINDE');
  assert(c2Left && c2Right && c2Left.x === 300 && c2Right.x === 780, '2 winners must render side-by-side');

  // 3 winners -> 1 top center (x=540) + 2 bottom side-by-side (x=305, x=775)
  sandbox.addCongratsWinner();
  sandbox.updateCongratsWinnerField(2, 'name', 'SOHAM JOSHI');
  sandbox.updateCongratsWinnerField(2, 'school', 'Fergusson School');
  drawLog.reset();
  await sandbox.renderTodayPosterCanvas();
  const c3Top = drawLog.fillTextCalls.find(c => c.txt === 'AARAV DESHMUKH');
  const c3BotL = drawLog.fillTextCalls.find(c => c.txt === 'RIYA SHINDE');
  const c3BotR = drawLog.fillTextCalls.find(c => c.txt === 'SOHAM JOSHI');
  assert(c3Top && c3BotL && c3BotR && c3Top.x === 540 && c3BotL.x === 305 && c3BotR.x === 775 && c3Top.y < c3BotL.y, '3 winners must render 1 top center + 2 bottom side-by-side');

  // Add up to 6 winners (7th add is capped cleanly at 6)
  sandbox.addCongratsWinner();
  sandbox.addCongratsWinner();
  sandbox.addCongratsWinner();
  sandbox.addCongratsWinner(); // should not exceed 6
  const wCount = vm.runInContext('todayStudioState.congratsWinners.length', sandbox);
  assert.strictEqual(wCount, 6, 'Maximum winners must be capped at 6');
  sandbox.updateCongratsWinnerField(5, 'name', 'KABIR PATEL');
  sandbox.updateCongratsWinnerField(5, 'school', 'St. Xavier High School');
  drawLog.reset();
  await sandbox.renderTodayPosterCanvas();
  assert(drawLog.texts.includes('KABIR PATEL'), '6th winner student name missing on grid');
  assert(drawLog.texts.some(t => t.includes('St. Xavier High')), '6th winner school name missing on grid');

  await sandbox.shareTodayPoster();
  assert.strictEqual(sharedPayloads.length, 1);
  assert.strictEqual(sharedPayloads[0].files[0].name, 'Yoddha_Poster_Congrats_6Winners.png');

  canShareFiles = false;
  await sandbox.shareTodayPoster();
  assert(downloaded.includes('Yoddha_Poster_Congrats_6Winners.png'));
  assert(openedUrls.some(u => u.startsWith('https://wa.me/?text=')));

  console.log('ALL CANVA-STYLE POSTER STUDIO CHECKS PASSED!');
})().catch(err => {
  console.error(err);
  process.exit(1);
});
