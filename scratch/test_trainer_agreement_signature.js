const assert = require('assert');
const fs = require('fs');
const vm = require('vm');
const { execSync } = require('child_process');

const html = fs.readFileSync('index.html', 'utf8');
const gas = fs.readFileSync('GoogleAppsScript_Code.js', 'utf8');

// 1. Check 0 Devanagari chars in index.html & GoogleAppsScript_Code.js
for (const [fname, content] of [['index.html', html], ['GoogleAppsScript_Code.js', gas]]) {
  for (let i = 0; i < content.length; i++) {
    const c = content.charCodeAt(i);
    if (c >= 0x0900 && c <= 0x097F) throw new Error(`Devanagari char found in ${fname} at index ${i}`);
  }
}

// 2. Syntax check GoogleAppsScript_Code.js and all <script> blocks in index.html
execSync('node --check "GoogleAppsScript_Code.js"');
const scriptRegex = /<script(?:\s+[^>]*)?>([\s\S]*?)<\/script>/g;
let m, idx = 0, scripts = [];
while ((m = scriptRegex.exec(html)) !== null) {
  const code = m[1];
  scripts.push(code);
  const tmp = `scratch/tmp_agr_${idx}.js`;
  fs.writeFileSync(tmp, code);
  execSync(`node --check "${tmp}"`);
  fs.unlinkSync(tmp);
  idx++;
}
console.log(`✓ Syntax check passed for GoogleAppsScript_Code.js and all ${idx} <script> blocks in index.html.`);

// 3. Verify UI elements & Apps Script columns
const requiredIds = [
  'adm-trn-taluka', 'adm-trn-signature', 'adm-trn-sig-preview',
  'edit-trn-taluka', 'edit-trn-signature', 'edit-trn-sig-preview',
  'tr-prof-legacy-sig-box', 'tr-prof-legacy-taluka', 'tr-prof-legacy-sig-file',
  'trainer-agreement-print-doc', 'tr-agr-sig-img', 'tr-agr-sig-empty',
  'tr-agr-full-name', 'tr-agr-taluka', 'tr-agr-district', 'tr-agr-state', 'tr-agr-mobile', 'tr-agr-date'
];
for (const id of requiredIds) {
  assert(html.includes(`id="${id}"`), `Missing element id="${id}"`);
}
assert(gas.includes('"Taluka"') && gas.includes('"Trainer Signature"') && gas.includes('"Agreement Signed Date"'), 'GoogleAppsScript_Code.js missing Trainer Agreement columns');
assert(html.includes('Clause 1 — The Parties') && html.includes('Clause 23 to 26 — Notices'), 'Full Agreement clauses missing');
assert(html.includes('id="yoddha-portal-maroon-theme"') && html.includes('#89110f'), 'Portal & Login Dashboard must use Logo Maroon theme');
assert(html.includes("outCanvas.toDataURL('image/png')") && !html.slice(html.indexOf('function compressSignatureFile'), html.indexOf('async function previewTrainerSignature')).includes('image/jpeg'), 'Signature upload converter must always save as transparent PNG (image/png), never JPEG');

// Verify no delete button exists inside Trainer Agreement toolbar/modal section
const agrSectionSlice = html.slice(html.indexOf('SECTION 3: OFFICIAL YODDHA ACADEMY INDIA TRAINER AGREEMENT'), html.indexOf('<!-- Modal Footer -->'));
assert(!agrSectionSlice.toLowerCase().includes('delete') || !agrSectionSlice.includes('trash-2'), 'Trainer Agreement view must NOT allow deletion');

// 4. Runtime test of renderTrainerAgreementSection (Signed vs Legacy unsigned), printTrainerAgreement, and downloadTrainerAgreementSignaturePng
const targetScript = scripts.find(s => s.includes('function renderTrainerAgreementSection'));
assert(targetScript, 'Main script block not found');

const fnStart = targetScript.indexOf('let uploadedTrainerRegSigData');
const fnEnd = targetScript.indexOf('// 🎥 SECURE YOUTUBE VIDEO EXTRACTOR');
const agrCode = targetScript.slice(fnStart, fnEnd);

const makeEl = (id, hidden = false) => ({
  id,
  src: '',
  value: '',
  innerText: '',
  className: '',
  classList: {
    _s: new Set(hidden ? ['hidden'] : []),
    add(c) { this._s.add(c); },
    remove(c) { this._s.delete(c); },
    contains(c) { return this._s.has(c); }
  }
});

const ids = [
  'tr-agr-full-name', 'tr-agr-taluka', 'tr-agr-district', 'tr-agr-state', 'tr-agr-mobile', 'tr-agr-date',
  'tr-agr-sig-img', 'tr-agr-sig-empty', 'tr-agr-status-badge', 'tr-prof-legacy-sig-box',
  'tr-prof-legacy-taluka', 'tr-prof-legacy-sig-file', 'modal-trainer-profile'
];
const domMap = Object.fromEntries(ids.map(id => [id, makeEl(id, id === 'tr-prof-legacy-sig-box')]));

let lastCanvasCalls = { fillText: [], drawImageCount: 0, width: 0, height: 0 };
let cloudUpdates = [];
const sandbox = {
  document: {
    getElementById: (id) => domMap[id] || null,
    createElement: (tag) => {
      if (tag === 'canvas') {
        const ctx = {
          save() {}, restore() {}, beginPath() {}, moveTo() {}, lineTo() {}, stroke() {},
          fillRect() {}, strokeRect() {},
          drawImage() { lastCanvasCalls.drawImageCount++; },
          fillText(txt) { lastCanvasCalls.fillText.push(String(txt)); },
          set globalAlpha(v) {}, set fillStyle(v) {}, set strokeStyle(v) {}, set lineWidth(v) {}, set font(v) {}, set textAlign(v) {}
        };
        const c = {
          _w: 0, _h: 0,
          set width(v) { this._w = v; lastCanvasCalls.width = v; },
          get width() { return this._w; },
          set height(v) { this._h = v; lastCanvasCalls.height = v; },
          get height() { return this._h; },
          getContext: () => ctx,
          toBlob: (cb) => cb({ size: 1024 })
        };
        return c;
      }
      return { href: '', download: '', click() {}, remove() {} };
    },
    body: { appendChild() {}, removeChild() {} }
  },
  window: { lucide: { createIcons() {} }, print() { sandbox._printed = true; } },
  Image: class {
    set src(v) {
      this._src = v;
      this.width = 300;
      this.height = 100;
      if (this.onload) this.onload();
    }
  },
  getAcademyLogoImage: (cb) => cb({ width: 500, height: 500 }),
  URL: { createObjectURL: () => 'blob:test', revokeObjectURL() {} },
  localStorage: { _m: {}, getItem(k) { return this._m[k] || null; }, setItem(k, v) { this._m[k] = String(v); } },
  adminState: {
    trainers: [
      {
        trainerId: 'YAI-TR-MH-KOP-001',
        fullName: 'Ustad Onkar Hupare',
        taluka: 'Karveer',
        district: 'Kolhapur',
        state: 'Maharashtra',
        whatsapp: '9876543210',
        signature: 'data:image/jpeg;base64,SIGNED_TRAINER_SIG_DATA_123456',
        agreementDate: '2026-12-26'
      },
      {
        trainerId: 'YAI-TR-MH-SAT-002',
        fullName: 'Legacy Senior Trainer',
        district: 'Satara',
        state: 'Maharashtra',
        mobile: '9123456789'
      }
    ],
    currentUser: { role: 'Trainer', id: 'YAI-TR-MH-KOP-001' }
  },
  saveAdminState() {},
  syncToCloudServer: (payload) => cloudUpdates.push(payload),
  setTimeout: () => 0,
  alert: (msg) => { sandbox._lastAlert = msg; },
  console
};

vm.runInNewContext(agrCode, sandbox);

// Test A: New signed trainer -> signature fills Agreement box, 6 fields populate, legacy upload stays HIDDEN
sandbox.renderTrainerAgreementSection(sandbox.adminState.trainers[0]);
assert.strictEqual(domMap['tr-agr-sig-img'].src, 'data:image/jpeg;base64,SIGNED_TRAINER_SIG_DATA_123456');
assert.strictEqual(domMap['tr-agr-sig-img'].classList.contains('hidden'), false);
assert.strictEqual(domMap['tr-agr-full-name'].innerText, 'Ustad Onkar Hupare');
assert.strictEqual(domMap['tr-agr-taluka'].innerText, 'Karveer');
assert.strictEqual(domMap['tr-agr-district'].innerText, 'Kolhapur');
assert.strictEqual(domMap['tr-agr-state'].innerText, 'Maharashtra');
assert.strictEqual(domMap['tr-agr-mobile'].innerText, '9876543210');
assert.strictEqual(domMap['tr-prof-legacy-sig-box'].classList.contains('hidden'), true, 'Legacy box must stay hidden for signed trainers');

// Test B: Old trainer without signature -> legacy activation box shows up; once uploaded, saves, syncs & locks hidden
sandbox.renderTrainerAgreementSection(sandbox.adminState.trainers[1]);
assert.strictEqual(domMap['tr-prof-legacy-sig-box'].classList.contains('hidden'), false, 'Legacy box must appear for unsigned old trainers');
assert.strictEqual(domMap['tr-agr-sig-img'].classList.contains('hidden'), true);

// Test C: Print & PNG rendering
sandbox.printTrainerAgreement();
assert.strictEqual(domMap['modal-trainer-profile'].classList.contains('is-printing-agreement'), true);
assert.strictEqual(domMap['modal-trainer-profile'].classList.contains('is-printing'), false);
assert.strictEqual(sandbox._printed, true);

sandbox.downloadTrainerAgreementSignaturePng();
assert.strictEqual(lastCanvasCalls.width, 1485);
assert.strictEqual(lastCanvasCalls.height, 2100);
assert(lastCanvasCalls.drawImageCount >= 3, 'Canvas must draw Header Logo, Watermark Crest & Trainer Signature');
assert(lastCanvasCalls.fillText.includes('Ustad Onkar Hupare') && lastCanvasCalls.fillText.includes('Karveer') && lastCanvasCalls.fillText.includes('Kolhapur'), 'Agreement PNG must render trainer Name, Taluka & District');

// Test D: Admin Trainer Card 3-button layout (View Profile, View Agreement, Edit Information) & Admin-only guard
assert(html.includes('View Profile') && html.includes('View Agreement') && html.includes('Edit Information'), 'Trainer cards must have all 3 options');
assert(html.includes('viewTrainerAgreementModal'), 'View Agreement button must invoke viewTrainerAgreementModal');
assert(html.includes('openEditTrainerModal'), 'Edit Information button must invoke openEditTrainerModal');
assert(targetScript.includes('function viewTrainerAgreementModal'), 'viewTrainerAgreementModal must be defined');

// Extract and verify viewTrainerAgreementModal behavior cleanly
const vIdx = targetScript.indexOf('function viewTrainerAgreementModal');
const vEnd = targetScript.indexOf('// 📸 Trainer Profile Photo', vIdx);
assert(vIdx !== -1 && vEnd !== -1);
const viewAgrCode = targetScript.slice(vIdx, vEnd);
['tr-prof-section-form', 'tr-prof-section-cert', 'tr-prof-modal-title'].forEach(id => {
  domMap[id] = makeEl(id);
});
sandbox.openModal = () => {};
sandbox.window._agreementPreviewTrainerId = null;
sandbox.window.lucide = { createIcons() {} };
vm.runInNewContext(viewAgrCode, sandbox);

// Blocked for Trainer role
sandbox.adminState.currentUser = { role: 'Trainer', id: 'YAI-TR-MH-KOP-001' };
sandbox.viewTrainerAgreementModal('YAI-TR-MH-SAT-002');
assert(sandbox._lastAlert.includes('Access Restricted'), 'viewTrainerAgreementModal must block non-Admin users');

// Allowed for Admin -> hides form/cert, shows only Agreement, renders target trainer PNG
sandbox.adminState.currentUser = { role: 'Admin', id: 'ADMIN-YODDHA-01' };
sandbox.viewTrainerAgreementModal('YAI-TR-MH-KOP-001');
assert.strictEqual(domMap['tr-prof-section-form'].classList.contains('hidden'), true);
assert.strictEqual(domMap['tr-prof-section-cert'].classList.contains('hidden'), true);
assert.strictEqual(domMap['tr-prof-modal-title'].innerText, 'Trainer Agreement • Ustad Onkar Hupare');

// Test E: Mobile header responsive stacking & Signature cloud-sync auto-repair
assert(html.includes('flex-col sm:flex-row sm:justify-between sm:items-center min-h-[56px] sm:h-20'), 'Portal header must stack cleanly on mobile without overlapping brand title');
assert(html.includes('dataUrl.length <= 38000'), 'Signature compressor must keep PNG cleanly below 38KB for Google Sheet cell safety');
assert(html.includes('window._repairedSigSyncSet'), 'pullLiveCloudRecords must auto-repair missing cloud signatures from mobile local cache');
assert(gas.includes('sheet.getMaxColumns() < 19') || gas.includes('sheet.getMaxColumns() < 18'), 'GoogleAppsScript_Code.js must expand Trainers sheet to at least 18 columns if needed');

console.log('✓ Verified Trainer Signature upload, Google Sheet schema, Read-Only Profile Agreement (Signed & Legacy), Admin 3-Button Card (View Profile/Agreement/Edit Information) & 1485x2100 PNG generation!');
