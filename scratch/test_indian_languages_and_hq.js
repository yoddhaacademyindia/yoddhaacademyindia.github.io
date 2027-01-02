const assert = require('assert');
const fs = require('fs');
const vm = require('vm');
const { execSync } = require('child_process');

const html = fs.readFileSync('index.html', 'utf8');
const langJs = fs.readFileSync('indian-languages.js', 'utf8');

// 1. Verify syntax & 0 Devanagari in index.html + clean JS syntax in indian-languages.js
for (let i = 0; i < html.length; i++) {
  const c = html.charCodeAt(i);
  if (c >= 0x0900 && c <= 0x097F) {
    throw new Error(`Unexpected Devanagari character in index.html at index ${i}`);
  }
}
execSync('node --check indian-languages.js');

// 2. Verify all visible UI Google Sheet strings are replaced with Headquarter
assert(html.includes('id="btn-header-google-sheet"') && html.includes('<span class="hidden sm:inline">Headquarter</span>'), 'Header button must say Headquarter');
assert(!html.includes('<span class="hidden sm:inline">Google Sheet</span>'), 'Header button must not display Google Sheet');
assert(!html.includes('<span>Open Google Sheet</span>'), 'Modal button must not say Open Google Sheet');
assert(!html.includes('Pull Fresh Records from Sheet'), 'Sync modal must say Pull Fresh Records from Headquarter');
assert(html.includes("'Saving to Headquarter...'") && html.includes("'Saved successfully in Headquarter!'"), 'Toast messages must use Headquarter');
assert(!html.includes("'Saving to Google Sheet...'") && !html.includes("'Saved successfully in Google Sheet!'"), 'Toast messages must not mention Google Sheet');

// 3. Verify Header Language Dropdown, Professional Indian Google Fonts & Script reference
assert(html.includes('id="portal-language-select"') && html.includes('setYoddhaLanguage(this.value)'), 'Missing top header language dropdown');
assert(html.includes('src="indian-languages.js'), 'index.html must load indian-languages.js');
assert(html.includes('Yatra+One') && html.includes('Rozha+One') && html.includes('Tiro+Devanagari+Marathi'), 'index.html must load professional Indian display/serif fonts');
assert(html.includes('id="today-poster-photo-step"'), 'index.html must gate Poster Photo upload step on Motivation');

// 4. Execute indian-languages.js in VM & verify ALL 23 Indian languages + Canvas/UI/Form rules
const ls = {};
const listeners = {};
let alerts = [];
const selectEl = { value: 'en', innerHTML: '' };
const portalEl = { id: 'admin-portal-screen' };

const sandbox = {
  window: {},
  localStorage: {
    getItem: (k) => ls[k] || null,
    setItem: (k, v) => { ls[k] = String(v); }
  },
  document: {
    readyState: 'complete',
    getElementById: (id) => {
      if (id === 'portal-language-select') return selectEl;
      if (id === 'admin-portal-screen') return portalEl;
      return null;
    },
    addEventListener: (ev, cb) => { listeners[ev] = cb; }
  },
  alert: (msg) => alerts.push(String(msg)),
  setTimeout,
  clearTimeout
};
sandbox.window = sandbox;

vm.createContext(sandbox);
vm.runInContext(langJs, sandbox);

// Check all 23 Indian languages present (English + 22 Scheduled Languages)
const expectedCodes = ['en', 'mr', 'hi', 'bn', 'te', 'ta', 'gu', 'kn', 'ml', 'or', 'pa', 'as', 'ur', 'sa', 'kok', 'mai', 'doi', 'mni', 'ne', 'brx', 'sat', 'ks', 'sd'];
assert.strictEqual(sandbox.YODDHA_INDIAN_LANGUAGES.length, 23, 'Must include English + all 22 Eighth Schedule Indian languages (23 total)');
expectedCodes.forEach(code => {
  assert(sandbox.YODDHA_INDIAN_LANGUAGES.some(l => l.code === code), `Missing Indian language code: ${code}`);
  assert(selectEl.innerHTML.includes(`value="${code}"`), `Dropdown option missing for language: ${code}`);
});

// Check translations & strict preservation of YODDHA ACADEMY brand name
sandbox.setYoddhaLanguage('mr');
assert.strictEqual(sandbox.getYoddhaActiveLanguage(), 'mr');
assert.strictEqual(sandbox.translateYoddhaText('Students'), 'विद्यार्थी');
assert.strictEqual(sandbox.translateYoddhaText('Headquarter'), 'मुख्यालय');
assert.strictEqual(sandbox.translateYoddhaText('HEARTIEST CONGRATULATIONS!'), 'हार्दिक अभिनंदन!');
assert.strictEqual(sandbox.translateYoddhaText('YODDHA ACADEMY INDIA'), 'YODDHA ACADEMY INDIA', 'Brand logo text must stay English');
assert.strictEqual(sandbox.translateYoddhaText('YODDHA ACADEMY MUMBAI'), 'YODDHA ACADEMY MUMBAI', 'District brand text must stay English');

// Check other major regional scripts work too
['hi', 'gu', 'bn', 'ta', 'te', 'kn', 'ml', 'pa', 'or', 'as', 'ur', 'sa', 'mni', 'sat'].forEach(code => {
  sandbox.setYoddhaLanguage(code);
  const tr = sandbox.translateYoddhaText('Students');
  assert(tr && tr !== 'Students', `Expected localized translation for Students in ${code}`);
  assert.strictEqual(sandbox.translateYoddhaText('YODDHA ACADEMY MUMBAI'), 'YODDHA ACADEMY MUMBAI');
});

// Reset to English
sandbox.setYoddhaLanguage('en');
assert.strictEqual(sandbox.translateYoddhaText('Students'), 'Students');

// Verify English-Only Form Submission Guard blocks regional scripts on official forms & allows English
assert.strictEqual(typeof listeners.submit, 'function', 'Form submit guard must be installed');
let prevented = false;
let focused = false;
const nonEnglishEvent = {
  target: {
    id: 'full-student-form',
    closest: () => null,
    querySelectorAll: () => [{ value: 'प्रथमेश पाटील', focus() { focused = true; } }]
  },
  preventDefault() { prevented = true; },
  stopImmediatePropagation() {}
};
listeners.submit(nonEnglishEvent);
assert(prevented, 'Student form must block Marathi/Devanagari submission to Headquarter');
assert(focused, 'Blocked non-English input should receive focus');
assert(alerts.some(a => a.includes('English Only Required')), 'User must be alerted to fill forms strictly in English');

let englishPrevented = false;
listeners.submit({
  target: {
    id: 'full-student-form',
    closest: () => null,
    querySelectorAll: () => [{ value: 'Prathamesh Patil' }]
  },
  preventDefault() { englishPrevented = true; },
  stopImmediatePropagation() {}
});
assert(!englishPrevented, 'Valid English form input must be allowed cleanly');

console.log('ALL 23 INDIAN LANGUAGES, ENGLISH-ONLY FORMS & HEADQUARTER LABEL CHECKS PASSED!');
