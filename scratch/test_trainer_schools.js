const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execSync } = require('child_process');

const rootDir = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
const gasJs = fs.readFileSync(path.join(rootDir, 'GoogleAppsScript_Code.js'), 'utf8');

// 1. Check 0 Devanagari in index.html & JS syntax of GoogleAppsScript_Code.js + all inline <script> blocks
for (let i = 0; i < html.length; i++) {
  const c = html.charCodeAt(i);
  if (c >= 0x0900 && c <= 0x097F) {
    throw new Error(`Unexpected Devanagari character in index.html at index ${i}`);
  }
}
execSync(`node --check "${path.join(rootDir, 'GoogleAppsScript_Code.js')}"`);

const scriptRe = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi;
let m;
let scriptCount = 0;
while ((m = scriptRe.exec(html)) !== null) {
  const code = m[1];
  if (!code.trim()) continue;
  scriptCount++;
  new vm.Script(code, { filename: `inline-script-${scriptCount}.js` });
}
assert(scriptCount >= 1, 'Expected at least one inline script in index.html');

// 2. Verify HTML anchors & STRICT ID UNIQUENESS for Admin Assigned Schools, Read-Only Trainer Profile & Poster Studio Selector
assert.strictEqual((html.match(/id="adm-trn-schools-list"/g) || []).length, 1, 'id="adm-trn-schools-list" must appear exactly ONCE (only in #modal-form-trainer)');
assert.strictEqual((html.match(/id="edit-trn-schools-list"/g) || []).length, 1, 'id="edit-trn-schools-list" must appear exactly ONCE (only in #modal-edit-trainer)');
assert.strictEqual((html.match(/id="tr-prof-schools-card"/g) || []).length, 1, 'id="tr-prof-schools-card" must appear exactly ONCE');
assert.strictEqual((html.match(/id="tr-prof-schools-list"/g) || []).length, 1, 'id="tr-prof-schools-list" must appear exactly ONCE');
const stuModalStart = html.indexOf('id="modal-form-student"');
const trnModalStart = html.indexOf('id="modal-form-trainer"');
const stuModalHtml = html.slice(stuModalStart, trnModalStart);
assert(!stuModalHtml.includes('adm-trn-schools-list') && !stuModalHtml.includes('addTrainerSchoolRow'), 'Student form must NOT contain Trainer Assigned Schools block');
assert(html.includes('id="adm-trn-schools-list"') && html.includes("addTrainerSchoolRow('adm')"), 'Admin Registration form must include Assigned Schools repeater');
assert(html.includes('id="edit-trn-schools-list"') && html.includes("addTrainerSchoolRow('edit')"), 'Admin Edit Trainer form must include Assigned Schools repeater');
assert(html.includes('id="tr-prof-schools-card"') && html.includes('id="tr-prof-schools-list"'), 'Trainer Profile modal must include Read-Only Assigned Schools card');
assert(html.includes('id="today-footer-address-box"') && html.includes('id="today-footer-address-select"'), 'Poster Studio must include Branch / School Footer Address selector');

// Ensure Trainer Profile schools card itself does NOT render editable inputs or add/delete buttons
const profCardStart = html.indexOf('id="tr-prof-schools-card"');
const profCardEnd = html.indexOf('id="tr-prof-section-cert"');
const profCardHtml = html.slice(profCardStart, profCardEnd);
assert(!profCardHtml.includes('<input'), 'Trainer Profile Assigned Schools must be strictly read-only');
assert(!profCardHtml.includes('addTrainerSchoolRow') && !profCardHtml.includes('removeTrainerSchoolRow'), 'Trainer Profile must NOT allow adding or removing schools');

// 3. Extract & test Assigned Schools + Poster Footer Address helpers directly from index.html
function extractFunctionSource(src, fnName) {
  const sig = `function ${fnName}(`;
  const start = src.indexOf(sig);
  assert(start !== -1, `Function ${fnName} not found`);
  let depth = 0;
  let inBrace = false;
  for (let i = start; i < src.length; i++) {
    const ch = src[i];
    if (ch === '{') {
      depth++;
      inBrace = true;
    } else if (ch === '}') {
      depth--;
      if (inBrace && depth === 0) {
        return src.slice(start, i + 1);
      }
    }
  }
  throw new Error(`Could not find end of function ${fnName}`);
}

const helperSrc = [
  extractFunctionSource(html, 'escapeHtmlAttr'),
  extractFunctionSource(html, 'normalizeTrainerSchools'),
  extractFunctionSource(html, 'renderTrainerProfileSchoolsReadOnly'),
  extractFunctionSource(html, 'getCurrentTodayPosterTrainer'),
  extractFunctionSource(html, 'populateTodayPosterAddressOptions'),
  extractFunctionSource(html, 'setTodayPosterAddressSelection'),
  extractFunctionSource(html, 'resolveTodayBranchFooterInfo')
].join('\n\n');

const mockDom = {
  'tr-prof-schools-list': { innerHTML: '' },
  'tr-prof-schools-badge': { textContent: '' },
  'today-footer-address-select': { innerHTML: '', value: 'main', disabled: false },
  'today-footer-school-count-pill': { textContent: '', classList: { _hidden: true, add() { this._hidden = true; }, remove() { this._hidden = false; } } },
  'today-footer-address-hint': { classList: { _hidden: true, add() { this._hidden = true; }, remove() { this._hidden = false; } } }
};

let posterRenderCount = 0;
const appSandbox = {
  adminState: {
    currentUser: {
      role: 'Trainer',
      trainerId: 'YAI-TR-MH-KOP-001',
      name: 'Ustad Rahul Shinde',
      district: 'Kolhapur',
      state: 'Maharashtra',
      mobile: '9876543210',
      address: 'Rajarampuri 4th Lane, Kolhapur - 416008',
      schools: [
        { schoolName: 'New Model High School', schoolAddress: 'Kasaba Bawada, Kolhapur' },
        { schoolName: 'Shivaji Vidyalaya', schoolAddress: 'Shahupuri, Kolhapur' }
      ]
    },
    trainers: []
  },
  todayStudioState: { selectedAddressKey: 'main' },
  document: {
    getElementById: (id) => mockDom[id] || null
  },
  renderTodayPosterCanvas: () => { posterRenderCount++; }
};
appSandbox.adminState.trainers.push({ ...appSandbox.adminState.currentUser });

vm.createContext(appSandbox);
vm.runInContext(helperSrc, appSandbox);

// Test normalizeTrainerSchools
assert.deepStrictEqual(JSON.parse(JSON.stringify(appSandbox.normalizeTrainerSchools('[{"schoolName":" ABC School ","schoolAddress":" Main Rd "},{"schoolName":"","schoolAddress":""}]'))), [
  { schoolName: 'ABC School', schoolAddress: 'Main Rd' }
]);
assert.deepStrictEqual(JSON.parse(JSON.stringify(appSandbox.normalizeTrainerSchools('bad-json'))), []);

// Test Read-Only Trainer Profile rendering
appSandbox.renderTrainerProfileSchoolsReadOnly(appSandbox.adminState.trainers[0].schools);
assert(mockDom['tr-prof-schools-badge'].textContent.includes('2 Schools'), 'Profile badge should show 2 Schools');
assert(mockDom['tr-prof-schools-list'].innerHTML.includes('New Model High School'));
assert(mockDom['tr-prof-schools-list'].innerHTML.includes('Shivaji Vidyalaya'));
assert(!mockDom['tr-prof-schools-list'].innerHTML.includes('<input'), 'Read-only profile list must contain zero inputs');
assert(!mockDom['tr-prof-schools-list'].innerHTML.includes('Delete'), 'Read-only profile list must contain zero delete controls');

// Test Poster Studio Main Branch vs School Selection
appSandbox.populateTodayPosterAddressOptions();
assert.strictEqual(mockDom['today-footer-address-select'].disabled, false);
assert(mockDom['today-footer-address-select'].innerHTML.includes('value="main"'));
assert(mockDom['today-footer-address-select'].innerHTML.includes('value="school:0"'));
assert(mockDom['today-footer-address-select'].innerHTML.includes('value="school:1"'));
assert.strictEqual(mockDom['today-footer-school-count-pill'].textContent, 'Main + 2 Schools');

let footer = appSandbox.resolveTodayBranchFooterInfo();
assert.strictEqual(footer.branchHeading, 'YODDHA ACADEMY KOLHAPUR');
assert.strictEqual(footer.fullAddress, 'Rajarampuri 4th Lane, Kolhapur - 416008');

appSandbox.setTodayPosterAddressSelection('school:1');
footer = appSandbox.resolveTodayBranchFooterInfo();
assert.strictEqual(footer.branchHeading, 'YODDHA ACADEMY KOLHAPUR', 'District heading must always stay above selected school address');
assert.strictEqual(footer.fullAddress, 'Shivaji Vidyalaya, Shahupuri, Kolhapur');
assert(posterRenderCount >= 1, 'Changing school address option must re-render poster canvas');

// 4. Verify GoogleAppsScript_Code.js Column 19 Assigned Schools save + read + merge + verifyLogin
const rowsStore = {
  Trainers: [
    ['Timestamp', 'Trainer ID', 'Full Name', 'Position', 'Status', 'Calling Mobile', 'WhatsApp Mobile', 'Official Email', 'State', 'District', 'Branch', 'Full Address', 'Login PIN / Password', 'Trainer Photo', 'Aadhaar Photo', 'Taluka', 'Trainer Signature', 'Agreement Signed Date', 'Assigned Schools']
  ]
};

function makeMockSheet(name) {
  const data = rowsStore[name];
  return {
    getName: () => name,
    getDataRange: () => ({ getValues: () => data }),
    getLastColumn: () => (data[0] ? data[0].length : 0),
    getMaxColumns: () => (data[0] ? data[0].length : 0),
    getLastRow: () => data.length,
    insertColumnsAfter: () => {},
    appendRow: (r) => data.push(r.slice()),
    setFrozenRows: () => {},
    getRange: (r, c, nr, nc) => {
      const numRows = nr || 1;
      const numCols = nc || 1;
      return {
        getValue: () => (data[r - 1] && data[r - 1][c - 1] !== undefined ? data[r - 1][c - 1] : ''),
        setValue: (v) => {
          while (data.length < r) data.push([]);
          data[r - 1][c - 1] = v;
        },
        setValues: (vals) => {
          for (let ri = 0; ri < numRows; ri++) {
            data[r - 1 + ri] = vals[ri].slice();
          }
        },
        setFontWeight: () => ({ setBackground: () => ({ setFontColor: () => {} }) })
      };
    }
  };
}

const gasSandbox = {
  SpreadsheetApp: {
    getActiveSpreadsheet: () => ({
      getSheetByName: (n) => (rowsStore[n] ? makeMockSheet(n) : null),
      insertSheet: (n) => { rowsStore[n] = []; return makeMockSheet(n); }
    })
  },
  ContentService: {
    MimeType: { JSON: 'application/json' },
    createTextOutput: (txt) => ({
      setMimeType: () => ({ getContent: () => txt }),
      getContent: () => txt
    })
  },
  MailApp: { sendEmail: () => {} },
  LockService: { getScriptLock: () => ({ tryLock: () => true, waitLock: () => {}, releaseLock: () => {} }) },
  PropertiesService: { getScriptProperties: () => ({ getProperty: () => null, setProperty: () => {} }) },
  Utilities: { formatDate: (dt) => new Date(dt).toISOString().slice(0, 19).replace('T', ' ') },
  Session: { getScriptTimeZone: () => 'Asia/Kolkata' },
  JSON,
  Date
};

vm.createContext(gasSandbox);
vm.runInContext(gasJs, gasSandbox);

// Insert new trainer with 2 assigned schools via doPost
let postRes = gasSandbox.doPost({
  postData: {
    contents: JSON.stringify({
      type: 'TRAINER_REGISTRATION_13_POINTS',
      trainerId: 'YAI-TR-MH-KOP-099',
      fullName: 'Coach Test',
      mobile: '9988776655',
      password: 'pass',
      district: 'Kolhapur',
      state: 'Maharashtra',
      address: 'Main Akhada Rd',
      sendWelcomeEmail: false,
      schools: [
        { schoolName: 'School Alpha', schoolAddress: 'Lane 1' },
        { schoolName: 'School Beta', schoolAddress: 'Lane 2' }
      ]
    })
  }
});
const parsedPostRes = JSON.parse(postRes.getContent());
assert.strictEqual(parsedPostRes.status, 'success', postRes.getContent());
assert.strictEqual(rowsStore.Trainers.length, 2);
assert.strictEqual(rowsStore.Trainers[1][18], JSON.stringify([
  { schoolName: 'School Alpha', schoolAddress: 'Lane 1' },
  { schoolName: 'School Beta', schoolAddress: 'Lane 2' }
]));

// Partial update WITHOUT schools should preserve col 19
gasSandbox.doPost({
  postData: {
    contents: JSON.stringify({
      type: 'TRAINER_UPDATE_IN_PLACE',
      trainerId: 'YAI-TR-MH-KOP-099',
      fullName: 'Coach Test Updated',
      status: 'Inactive'
    })
  }
});
assert.strictEqual(rowsStore.Trainers[1][4], 'Inactive');
assert.strictEqual(JSON.parse(rowsStore.Trainers[1][18]).length, 2, 'Partial update without schools must preserve Assigned Schools column');

// doGet should return parsed schools array
let getAllRes = JSON.parse(gasSandbox.doGet({ parameter: { action: 'readAll' } }).getContent());
assert.strictEqual(getAllRes.trainers.length, 1);
assert.strictEqual(getAllRes.trainers[0].schools.length, 2);
assert.strictEqual(getAllRes.trainers[0].schools[1].schoolName, 'School Beta');

// Reactivate and verify verifyLogin returns schools array too
gasSandbox.doPost({
  postData: {
    contents: JSON.stringify({
      type: 'TRAINER_UPDATE_IN_PLACE',
      trainerId: 'YAI-TR-MH-KOP-099',
      status: 'Active',
      password: 'pass'
    })
  }
});
let loginRes = JSON.parse(gasSandbox.doGet({
  parameter: { action: 'verifyLogin', id: 'YAI-TR-MH-KOP-099', pass: 'pass' }
}).getContent());
assert.strictEqual(loginRes.authenticated, true, JSON.stringify(loginRes));
assert.strictEqual(loginRes.schools.length, 2);

// Explicit empty array update should clear schools
gasSandbox.doPost({
  postData: {
    contents: JSON.stringify({
      type: 'TRAINER_UPDATE_IN_PLACE',
      trainerId: 'YAI-TR-MH-KOP-099',
      schools: []
    })
  }
});
assert.strictEqual(rowsStore.Trainers[1][18], '[]');

console.log('ALL_TRAINER_SCHOOLS_TESTS_PASSED');
