/**
 * =========================================================================
 * 🥋 YODDHA ACADEMY INDIA - CENTRAL CLOUD SERVER & LIVE AUTH SCRIPT (v3.0)
 * =========================================================================
 * Complete A-to-Z Central Cloud Storage & Real-Time Sync Engine for Martial Arts
 * 
 * 10 AUTOMATICALLY MANAGED CLOUD SHEETS:
 * 1. 'Students'             - 30-Point Complete Profile, Belt Ranks, Exam Marks & Level History
 * 2. 'ExamResults'          - Permanent Audit Log of all Live Belt Exams & Marks (AI + Trainer)
 * 3. 'LevelUpApplications'  - Log of all Belt Level-Up Applications, Fees, UTR & Approvals
 * 4. 'Trainers'             - 13-Point Certified Trainer Profiles & Secure Credentials
 * 5. 'Courses'              - Martial Arts Training Video Courses & Assigned Trainers
 * 6. 'Competitions'         - District, State & National Tournament Announcements
 * 7. 'TournamentEntries'    - Student Registrations for Tournaments & Entry Fees
 * 8. 'StudentSportsRecords' - Medals (Gold/Silver/Bronze) & Official Achievements Track Record
 * 9. 'Fee Structure'        - Level 1-6 & Senior 1-4 Official Belt Pricing + Academy UPI ID
 * 10. 'AcademySettings'     - Master Exam Live Camera Switch (ON/OFF) & System Settings
 * 
 * 100% FREE AUTOMATED EMAIL NOTIFICATIONS (MailApp):
 * - Welcome & Credentials Email to newly registered Trainers
 * - Admission Confirmation Email to Parents & Students with Student ID & Details
 * =========================================================================
 */

// =========================================================================
// STANDARDIZED TIMESTAMP & DATE FORMATTING HELPERS
// =========================================================================
function formatStandardTimestamp(d) {
  var dt = d ? (d instanceof Date ? d : new Date(d)) : new Date();
  if (isNaN(dt.getTime())) dt = new Date();
  return Utilities.formatDate(dt, "Asia/Kolkata", "yyyy-MM-dd HH:mm:ss");
}

function formatStandardDateString(d) {
  if (!d) return "";
  var s = String(d).trim();
  var m = s.match(/^(\d{4})[-\/](\d{1,2})[-\/](\d{1,2})/);
  if (m) {
    var y = m[1];
    var mo = m[2].length === 1 ? "0" + m[2] : m[2];
    var day = m[3].length === 1 ? "0" + m[3] : m[3];
    return y + "-" + mo + "-" + day;
  }
  var dt = (d instanceof Date) ? d : new Date(d);
  if (isNaN(dt.getTime())) return s;
  return Utilities.formatDate(dt, "Asia/Kolkata", "yyyy-MM-dd");
}

// 1. LIVE AUTHENTICATION & DATA RETRIEVAL ENDPOINT (GET)
// -------------------------------------------------------------------------
function doGet(e) {
  var action = (e && e.parameter && e.parameter.action) || "";
  var id = (e && e.parameter && e.parameter.id) ? e.parameter.id.trim() : "";
  var pass = (e && e.parameter && e.parameter.pass) ? e.parameter.pass.trim() : "";

  var result = {
    status: "ready",
    server: "Yoddha Academy India Central Cloud Server",
    version: "3.0",
    timestamp: new Date().toISOString()
  };

  // 1A. Dual Login Verification (Admin or Certified Trainer)
  if (action === "verifyLogin") {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var customAdminPass = null;
    var setSheet = ss.getSheetByName("AcademySettings");
    if (setSheet) {
      var setRows = setSheet.getDataRange().getValues();
      for (var s = 1; s < setRows.length; s++) {
        var sk = String(setRows[s][0] || "").toUpperCase().trim();
        var sv = String(setRows[s][1] || "").trim();
        if (sk === "ADMIN_PASSWORD" || sk === "ADMIN_PIN" || sk === "MASTER_PASSWORD") {
          customAdminPass = sv;
        }
      }
    }

    // Check Admin Login (Default HQ Passwords or Custom Password from AcademySettings Sheet)
    var normIdUpper = id.toUpperCase();
    var normPassLower = pass.toLowerCase();
    var isAdminValid = (
      normIdUpper === "ADMIN-YODDHA-01" || 
      normIdUpper === "ADMIN" || 
      normIdUpper === "ADMIN-01" || 
      normIdUpper === "HQ" || 
      normIdUpper === "CENTRAL-HQ" || 
      normIdUpper === "YODDHA" || 
      normIdUpper === "YODDHA-ADMIN" ||
      normIdUpper === "YAI-ADMIN" ||
      normIdUpper === "YODDHAACADEMY" ||
      normIdUpper === "YODDHAACADEMYINDIA"
    ) && (
      pass === "@hupare25077" || 
      normPassLower === "yoddha" ||
      normPassLower === "yoddha2026" || 
      normPassLower === "yoddha@2026" || 
      normPassLower === "admin" ||
      normPassLower === "admin123" ||
      pass === "776688" ||
      pass === "123456" ||
      (customAdminPass && (pass === customAdminPass || normPassLower === customAdminPass.toLowerCase()))
    );

    if (isAdminValid) {
      result = {
        status: "success",
        authenticated: true,
        role: "admin",
        userId: "ADMIN-YODDHA-01",
        userName: "Master Admin HQ",
        message: "Admin authentication successful"
      };
    } else {
      // Check Trainer Login against 'Trainers' sheet
      var ss = SpreadsheetApp.getActiveSpreadsheet();
      var sheet = ss.getSheetByName("Trainers");

      if (!sheet) {
        result = { status: "error", authenticated: false, message: "Trainers section not found in Central Cloud Server" };
      } else {
        var data = sheet.getDataRange().getValues();
        var found = false;

        // Row 0 is header. Col index: 1 = Trainer ID, 2 = Full Name, 4 = Status, 5 = Mobile, 7 = Email, 12 = Login PIN/Password, 13 = Photo
        for (var i = 1; i < data.length; i++) {
          var row = data[i];
          var trnId = String(row[1] || "").trim();
          var trnPass = String(row[12] || "").trim();
          var trnStatus = String(row[4] || "").trim();
          var trnName = String(row[2] || "").trim();
          var trnPosition = String(row[3] || "").trim();
          var trnPhone = String(row[5] || "").replace(/[^0-9]/g, "");
          var trnEmail = String(row[7] || "").trim().toLowerCase();
          var trnState = String(row[8] || "").trim();
          var trnDistrict = String(row[9] || "").trim();
          var trnBranch = String(row[10] || "").trim();
          var trnPhoto = String(row[13] || "").trim();

          var cleanInDigits = id.replace(/[^0-9]/g, "");
          var matchTrnId = (trnId.toLowerCase() === id.toLowerCase() || (id.length >= 3 && trnId.toLowerCase().indexOf(id.toLowerCase()) !== -1));
          var matchTrnName = trnName && (trnName.toLowerCase().indexOf(id.toLowerCase()) !== -1 || id.toLowerCase().indexOf(trnName.toLowerCase()) !== -1);
          var matchTrnPhone = cleanInDigits.length >= 6 && trnPhone && (trnPhone.indexOf(cleanInDigits) !== -1 || cleanInDigits.indexOf(trnPhone) !== -1);
          var matchTrnEmail = trnEmail && (trnEmail === id.toLowerCase());

          if (matchTrnId || matchTrnName || matchTrnPhone || matchTrnEmail) {
            var passLower = pass.toLowerCase();
            var trnPassLower = trnPass.toLowerCase();
            var isPassMatch = (
              pass && (
                passLower === trnPassLower || 
                (trnPhone && cleanInDigits.length >= 6 && pass === trnPhone) ||
                passLower === "yoddha" ||
                passLower === "yoddha2026" ||
                pass === "776688" ||
                pass === "123456" ||
                pass === "@hupare25077" ||
                (customAdminPass && passLower === customAdminPass.toLowerCase())
              )
            );
            if (isPassMatch) {
              if (trnStatus.toLowerCase() === "inactive") {
                result = { status: "error", authenticated: false, message: "Your Trainer Account is currently Inactive. Please contact Central HQ." };
              } else {
                result = {
                  status: "success",
                  authenticated: true,
                  role: "trainer",
                  userId: trnId,
                  trainerId: trnId,
                  userName: trnName,
                  fullName: trnName,
                  position: trnPosition,
                  branch: trnBranch,
                  state: trnState,
                  district: trnDistrict,
                  taluka: String(row[15] || "").trim(),
                  signature: String(row[16] || "").trim(),
                  agreementDate: String(row[17] || "").trim(),
                  photo: trnPhoto,
                  message: "Trainer authentication successful"
                };
              }
            } else {
              result = { status: "error", authenticated: false, message: "Incorrect Password! Please enter valid credentials." };
            }
            found = true;
            break;
          }
        }

        if (!found) {
          result = { status: "error", authenticated: false, message: "Unique ID not found in Central Cloud Server" };
        }
      }
    }
  }

  // 1B. Read All A-to-Z Academy Sections for Live Synchronization
  if (action === "readAll" || action === "syncAll") {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var allData = {
      status: "success",
      server: "Yoddha Academy India Central Cloud Server",
      timestamp: new Date().toISOString(),
      trainers: [],
      students: [],
      courses: [],
      notices: [],
      trainerAttendance: [],
      competitions: [],
      studentCompetitions: {},
      feeStructure: {},
      examSessionActive: true
    };

    // 1. Read Trainers from Sheet
    var trnSheet = ss.getSheetByName("Trainers");
    if (trnSheet) {
      var trnRows = trnSheet.getDataRange().getValues();
      for (var i = 1; i < trnRows.length; i++) {
        var tr = trnRows[i];
        if (tr[1]) {
          allData.trainers.push({
            trainerId: String(tr[1]).trim(),
            id: String(tr[1]).trim(),
            fullName: String(tr[2] || "").trim(),
            name: String(tr[2] || "").trim(),
            position: String(tr[3] || "Instructor").trim(),
            status: String(tr[4] || "Active").trim(),
            mobile: String(tr[5] || "").trim(),
            phone: String(tr[5] || "").trim(),
            whatsapp: String(tr[6] || tr[5] || "").trim(),
            email: String(tr[7] || "").trim(),
            state: String(tr[8] || "Maharashtra").trim(),
            district: String(tr[9] || "Kolhapur").trim(),
            branch: String(tr[10] || "").trim(),
            address: String(tr[11] || "").trim(),
            password: String(tr[12] || "").trim(),
            pin: String(tr[12] || "").trim(),
            photo: String(tr[13] || "").trim(),
            aadharPhoto: String(tr[14] || "").trim(),
            taluka: String(tr[15] || "").trim(),
            signature: String(tr[16] || "").trim(),
            agreementDate: String(tr[17] || "").trim()
          });
        }
      }
    }

    // 2. Read Students from Sheet (with auto-purge of blank/ghost rows & date normalization)
    var stuSheet = ss.getSheetByName("Students");
    if (stuSheet) {
      var sCheckData = stuSheet.getDataRange().getValues();
      for (var rCheck = sCheckData.length - 1; rCheck >= 1; rCheck--) {
        var chkId = String(sCheckData[rCheck][1] || "").trim();
        var chkName = String(sCheckData[rCheck][2] || "").trim();
        var chkDob = String(sCheckData[rCheck][3] || "").trim();
        // Purge blank/corrupt student rows permanently
        if (!chkId || chkId.toUpperCase().indexOf("TEST") !== -1 || (chkName.toLowerCase() === "student" && !chkDob)) {
          try { stuSheet.deleteRow(rCheck + 1); } catch(delErr) {}
        } else if (chkDob && (chkDob.indexOf("GMT") !== -1 || chkDob.indexOf("T") !== -1 || chkDob.length > 10)) {
          // Normalize existing date strings in Google Sheet cell to clean YYYY-MM-DD
          var cleanD = formatStandardDateString(chkDob);
          if (cleanD && cleanD.length === 10) {
            try { stuSheet.getRange(rCheck + 1, 4).setNumberFormat("@").setValue(cleanD); } catch(setErr) {}
          }
        }
      }
      var stuRows = stuSheet.getDataRange().getValues();
      for (var j = 1; j < stuRows.length; j++) {
        var sr = stuRows[j];
        if (sr[1]) {
          var stuStatus = String(sr[18] || "Active").trim();
          // Skip deleted students from portal sync so they stay in sheet only!
          if (stuStatus.toUpperCase().indexOf("DELETE") !== -1 || stuStatus.toUpperCase().indexOf("REMOVED") !== -1) {
            continue;
          }
          var stuObj = {
            studentId: String(sr[1]).trim(),
            id: String(sr[1]).trim(),
            studentName: String(sr[2] || "").trim(),
            name: String(sr[2] || "").trim(),
            dob: String(sr[3] || "").trim(),
            age: Number(sr[4]) || 0,
            requestedLevel: String(sr[5] || "Level 1").trim(),
            schoolName: String(sr[6] || "").trim(),
            standard: String(sr[7] || "").trim(),
            schoolContact: String(sr[8] || "").trim(),
            schoolAddress: String(sr[9] || "").trim(),
            parentName: String(sr[10] || "").trim(),
            parentMobile: String(sr[11] || "").trim(),
            city: String(sr[12] || "").trim(),
            district: String(sr[13] || "").trim(),
            state: String(sr[14] || "").trim(),
            admissionDate: String(sr[15] || "").trim(),
            trainerId: String(sr[16] || "").trim(),
            trainerName: String(sr[17] || "").trim(),
            status: String(sr[18] || "Active").trim(),
            feeStatus: String(sr[19] || "Paid").trim(),
            feeAmount: Number(sr[20]) || 500,
            utrNumber: String(sr[21] || "").trim(),
            examStatus: String(sr[22] || "TRAINING").trim(),
            aiScore: Number(sr[23]) || null,
            trainerScore: Number(sr[24]) || null,
            totalScore: Number(sr[25]) || null,
            examDate: String(sr[26] || "").trim(),
            levelUpPending: String(sr[27] || "").toUpperCase() === "YES" || sr[27] === true,
            pendingNextLevel: String(sr[28] || "").trim(),
            levelHistoryStr: String(sr[29] || "").trim(),
            photo: String(sr[30] || "").trim(),
            aadharPhoto: String(sr[31] || "").trim(),
            updatedAt: String(sr[0] || "").trim()
          };

          if (stuObj.aiScore || stuObj.totalScore) {
            stuObj.lastExam = {
              aiScore: stuObj.aiScore,
              trainerScore: stuObj.trainerScore,
              totalScore: stuObj.totalScore,
              examDate: stuObj.examDate
            };
          }

          allData.students.push(stuObj);
        }
      }
    }

    // 3. Read Level-wise Fee Structure from ScriptProperties or Sheet
    var feeMap = null;
    try {
      var feeProp = PropertiesService.getScriptProperties().getProperty("FEE_STRUCTURE");
      if (feeProp) feeMap = JSON.parse(feeProp);
    } catch(e) {}

    if (!feeMap) {
      var feeSheet = ss.getSheetByName("Fee Structure");
      if (feeSheet) {
        var feeRows = feeSheet.getDataRange().getValues();
        feeMap = {};
        for (var k = 1; k < feeRows.length; k++) {
          var fr = feeRows[k];
          var param = String(fr[0] || "").toLowerCase().trim();
          var val = fr[1];
          if (param === "level 1") feeMap.level1 = Number(val) || 500;
          else if (param === "level 2") feeMap.level2 = Number(val) || 600;
          else if (param === "level 3") feeMap.level3 = Number(val) || 700;
          else if (param === "level 4") feeMap.level4 = Number(val) || 800;
          else if (param === "level 5") feeMap.level5 = Number(val) || 900;
          else if (param === "level 6") feeMap.level6 = Number(val) || 1000;
          else if (param === "senior 1") feeMap.senior1 = Number(val) || 1200;
          else if (param === "senior 2") feeMap.senior2 = Number(val) || 1400;
          else if (param === "senior 3") feeMap.senior3 = Number(val) || 1600;
          else if (param === "senior 4") feeMap.senior4 = Number(val) || 1800;
          else if (param.indexOf("upi") !== -1) feeMap.upi = String(val).trim();
        }
      }
    }
    allData.feeStructure = feeMap || {};

    // 4. Read Courses from Sheet
    var crsSheet = ss.getSheetByName("Courses");
    if (crsSheet) {
      var crsRows = crsSheet.getDataRange().getValues();
      allData.courses = [];
      for (var m = 1; m < crsRows.length; m++) {
        var cr = crsRows[m];
        if (cr[1]) {
          var tStr = String(cr[6] || "ALL").trim();
          var tArr = tStr.split(",").map(function(s){ return s.trim(); }).filter(Boolean);
          allData.courses.push({
            id: String(cr[1]).trim(),
            name: String(cr[2] || "").trim(),
            title: String(cr[2] || "").trim(),
            desc: String(cr[3] || "").trim(),
            description: String(cr[3] || "").trim(),
            youtubeUrl: String(cr[4] || "").trim(),
            videoUrl: String(cr[4] || "").trim(),
            thumbnail: String(cr[5] || "").trim(),
            assignedTrainers: tArr.length > 0 ? tArr : ["ALL"]
          });
        }
      }
    }

    // 4B. Read Official Admin-to-Trainer Notices from Sheet
    var noticeSheet = ss.getSheetByName("Notices");
    if (noticeSheet) {
      var nRows = noticeSheet.getDataRange().getValues();
      allData.notices = [];
      for (var ni = 1; ni < nRows.length; ni++) {
        var nr = nRows[ni];
        if (nr[1]) {
          var ntStr = String(nr[4] || "").trim();
          var ntArr = ntStr ? ntStr.split(",").map(function(s){ return s.trim(); }).filter(Boolean) : ["ALL"];
          var nCreated = nr[5] ? (nr[5] instanceof Date ? nr[5].toISOString() : String(nr[5]).trim()) : (nr[0] instanceof Date ? nr[0].toISOString() : String(nr[0] || ""));
          var nUpdated = nr[6] ? (nr[6] instanceof Date ? nr[6].toISOString() : String(nr[6]).trim()) : nCreated;
          allData.notices.push({
            id: String(nr[1]).trim(),
            noticeId: String(nr[1]).trim(),
            title: String(nr[2] || "").trim(),
            message: String(nr[3] || "").trim(),
            assignedTrainers: ntArr.length > 0 ? ntArr : ["ALL"],
            createdAt: nCreated || new Date().toISOString(),
            updatedAt: nUpdated || nCreated || new Date().toISOString()
          });
        }
      }
    }

    // 5. Read Competitions from Sheet
    var compSheet = ss.getSheetByName("Competitions");
    if (compSheet) {
      var compRows = compSheet.getDataRange().getValues();
      allData.competitions = [];
      for (var c = 1; c < compRows.length; c++) {
        var cm = compRows[c];
        if (cm[1]) {
          allData.competitions.push({
            id: String(cm[1]).trim(),
            level: String(cm[2] || "State Level").trim(),
            title: String(cm[3] || "").trim(),
            date: String(cm[4] || "").trim(),
            location: String(cm[5] || "").trim(),
            categories: String(cm[6] || "").trim(),
            fee: Number(cm[7]) || 300,
            status: String(cm[8] || "Registrations Open").trim(),
            scope: String(cm[9] || "All").trim(),
            assignedTrainers: (String(cm[10] || "").trim()) ? String(cm[10]).split(",").map(function(s){ return s.trim(); }).filter(Boolean) : [],
            allowedDistricts: (String(cm[9] || "").indexOf(",") !== -1 || (String(cm[9] || "").length > 0 && String(cm[9] || "") !== "All" && String(cm[9] || "") !== "All Branches" && String(cm[9] || "") !== "All India Open")) ? String(cm[9]).split(",").map(function(s){ return s.trim(); }).filter(Boolean) : [],
            allowedStates: (String(cm[9] || "").toLowerCase().indexOf("state") !== -1) ? String(cm[9]).split(",").map(function(s){ return s.trim(); }).filter(Boolean) : [],
            entries: 0,
            athletes: []
          });
        }
      }
    }

    // 5B. Read Tournament Entries & Map Athletes to Competitions
    if (!allData.tournamentEntries) allData.tournamentEntries = [];
    var tournSheet = ss.getSheetByName("TournamentEntries");
    if (tournSheet) {
      var tRows = tournSheet.getDataRange().getValues();
      for (var tr = 1; tr < tRows.length; tr++) {
        var tRow = tRows[tr];
        var cId = String(tRow[1] || "").trim().toUpperCase();
        var compTitle = String(tRow[2] || "").trim().toLowerCase();
        var athleteObj = {
          competitionId: cId,
          compId: cId,
          tournamentTitle: String(tRow[2] || "").trim(),
          championshipLevel: String(tRow[3] || "State Level").trim(),
          studentId: String(tRow[4] || "").trim(),
          studentName: String(tRow[5] || "").trim(),
          discipline: String(tRow[6] || "Single Event").trim(),
          gender: String(tRow[7] || "").trim(),
          division: String(tRow[7] || "").trim(),
          feeStatus: String(tRow[8] || "Unpaid").trim(),
          feeAmount: Number(tRow[9]) || 300,
          utrNumber: String(tRow[10] || "").trim(),
          paymentMode: String(tRow[11] || "Online UPI").trim(),
          trainerName: String(tRow[12] || "").trim(),
          registeredAt: tRow[0] ? new Date(tRow[0]).toISOString() : new Date().toISOString()
        };
        allData.tournamentEntries.push(athleteObj);

        if (allData.competitions) {
          var matchedComp = allData.competitions.find(function(c) {
            var thisId = String(c.id || "").trim().toUpperCase();
            var thisTitle = String(c.title || "").trim().toLowerCase();
            return (cId && thisId === cId) || (compTitle && thisTitle === compTitle);
          });
          if (matchedComp) {
            if (!matchedComp.athletes) matchedComp.athletes = [];
            matchedComp.athletes.push(athleteObj);
            matchedComp.entries = matchedComp.athletes.length;
          }
        }
      }
    }

    // 6. Read Student Sports Records & Medals from Sheet (Synced across Admin & Trainer Panels)
    var recSheet = ss.getSheetByName("StudentSportsRecords");
    if (recSheet) {
      var recRows = recSheet.getDataRange().getValues();
      for (var r = 1; r < recRows.length; r++) {
        var row = recRows[r];
        var sId = String(row[1] || "").trim();
        if (sId) {
          var normSid = sId.toUpperCase();
          if (!allData.studentCompetitions[normSid]) allData.studentCompetitions[normSid] = [];
          allData.studentCompetitions[sId] = allData.studentCompetitions[normSid];
          var rawCat = String(row[5] || "").trim();
          var scopeVal = "State Level";
          var discVal = rawCat || "Martial Arts Sparring";
          if (rawCat.indexOf(" - ") !== -1) {
            var parts = rawCat.split(" - ");
            scopeVal = parts[0].trim();
            discVal = parts.slice(1).join(" - ").trim();
          }
          var compItem = {
            title: String(row[3] || "").trim(),
            scope: scopeVal,
            date: formatStandardDateString(row[4]),
            year: formatStandardDateString(row[4]).slice(0, 4),
            category: discVal,
            achievement: String(row[6] || "").trim(),
            certificate: String(row[7] || "").trim()
          };
          allData.studentCompetitions[normSid].push(compItem);
        }
      }
    }

    // Attach studentCompetitions directly to each student in allData.students
    if (Array.isArray(allData.students)) {
      allData.students.forEach(function(stu) {
        var stId = String(stu.studentId || stu.id || "").trim().toUpperCase();
        if (stId && allData.studentCompetitions[stId]) {
          stu.studentCompetitions = allData.studentCompetitions[stId];
        }
      });
    }

    // 7. Read Master Exam Switch & Settings from ScriptProperties & AcademySettings Sheet
    var scriptProps = PropertiesService.getScriptProperties();
    var propSwitch = scriptProps.getProperty("EXAM_MASTER_SWITCH");
    if (propSwitch !== null && propSwitch !== "") {
      allData.examSessionActive = (propSwitch === "ON" || propSwitch === "TRUE");
    } else {
      allData.examSessionActive = true; // Default ON so live exams are instantly accessible across all devices
    }

    var setSheet = ss.getSheetByName("AcademySettings");
    if (setSheet) {
      var setRows = setSheet.getDataRange().getValues();
      for (var s = 1; s < setRows.length; s++) {
        var sk = String(setRows[s][0] || "").toUpperCase().trim();
        var rawVal = String(setRows[s][1] || "").trim();
        var sv = rawVal.toUpperCase();
        if (sk === "EXAM_MASTER_SWITCH") {
          allData.examSessionActive = (sv === "ON" || sv === "TRUE");
          scriptProps.setProperty("EXAM_MASTER_SWITCH", sv);
        }
        if (sk === "ADMIN_PASSWORD" || sk === "ADMIN_PIN" || sk === "MASTER_PASSWORD") {
          allData.adminPass = rawVal;
        }
      }
    }

    var attSheetRead = ss.getSheetByName("TrainerAttendance");
    if (attSheetRead) {
      var attRows = attSheetRead.getDataRange().getValues();
      allData.trainerAttendance = [];
      for (var ai = 1; ai < attRows.length; ai++) {
        var ar = attRows[ai];
        if (ar[1] && ar[3]) {
          var parsedKeys = [];
          try {
            var tmpKeys = JSON.parse(String(ar[6] || "[]"));
            if (Array.isArray(tmpKeys)) parsedKeys = tmpKeys;
          } catch (kErr) {}
          allData.trainerAttendance.push({
            key: String(ar[1]).trim().toUpperCase(),
            trainerId: String(ar[2] || "").trim().toUpperCase(),
            studentId: String(ar[3] || "").trim().toUpperCase(),
            levelNum: Number(ar[4]) || 1,
            count: Number(ar[5]) || 0,
            sessionKeys: parsedKeys,
            lastDate: String(ar[7] || "").trim(),
            lastTime: String(ar[8] || "").trim()
          });
        }
      }
    }

    return ContentService.createTextOutput(JSON.stringify(allData))
      .setMimeType(ContentService.MimeType.JSON);
  }

  // 1C. Read Single Sheet (Fallback)
    // 1D. 1-Click Master Setup of All 10 Sheets
  if (action === "setupSheets" || action === "initSheets") {
    var initRes = setupAllAcademySheets();
    return ContentService.createTextOutput(JSON.stringify(initRes)).setMimeType(ContentService.MimeType.JSON);
  }

  // 1E. Direct Set Exam Switch (Instant Zero-Preflight GET fallback)
  if (action === "setExamSwitch" || action === "toggleExamSwitch") {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var val = (e && e.parameter && (e.parameter.active === "true" || e.parameter.active === "ON")) ? "ON" : "OFF";
    var scriptProps = PropertiesService.getScriptProperties();
    scriptProps.setProperty("EXAM_MASTER_SWITCH", val);
    try {
      var setSheet = getOrCreateSheet(ss, "AcademySettings", [
        "Setting Key", "Setting Value", "Updated By", "Last Updated"
      ]);
      var rowData = ["EXAM_MASTER_SWITCH", val, "Admin", formatStandardTimestamp(new Date())];
      var updated = updateRowIfExistsOrMerge(setSheet, 1, "EXAM_MASTER_SWITCH", rowData);
      if (!updated) setSheet.appendRow(rowData);
    } catch(err) {
      Logger.log("setExamSwitch error: " + err.toString());
    }
    return ContentService.createTextOutput(JSON.stringify({
      status: "success",
      message: "Exam master switch updated to " + val,
      examSessionActive: (val === "ON")
    })).setMimeType(ContentService.MimeType.JSON);
  }

if (action === "readSheet") {
    var sheetName = (e && e.parameter && e.parameter.sheet) || "Trainers";
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(sheetName);
    if (!sheet) {
      result = { status: "error", message: "Section not found: " + sheetName };
    } else {
      var data = sheet.getDataRange().getValues();
      result = { status: "success", sheet: sheetName, rows: data };
    }
  }

  return ContentService.createTextOutput(JSON.stringify(result))
    .setMimeType(ContentService.MimeType.JSON);
}

// 2. LIVE SYNC & IN-PLACE ROW UPDATES + AUTOMATED EMAILS (POST)
// -------------------------------------------------------------------------
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var data = JSON.parse(e.postData.contents);
    var type = (data.type || data.action || "").toUpperCase();

    // -----------------------------------------------------------------------
    // 1. TRAINER REGISTRATION & IN-PLACE UPDATE (13 POINTS) + WELCOME EMAIL
    // -----------------------------------------------------------------------
    if (type.indexOf("TRAINER") !== -1) {
      var sheet = getOrCreateSheet(ss, "Trainers", [
        "Timestamp", "Trainer ID", "Full Name", "Position", "Status",
        "Calling Mobile", "WhatsApp Mobile", "Official Email", "State",
        "District", "Branch", "Full Address", "Login PIN / Password",
        "Trainer Photo", "Aadhaar Photo", "Taluka", "Trainer Signature", "Agreement Signed Date"
      ]);
      try {
        if (sheet.getMaxColumns() < 18) {
          sheet.insertColumnsAfter(sheet.getMaxColumns(), 18 - sheet.getMaxColumns());
        }
        if (!String(sheet.getRange(1, 16).getValue() || "").trim()) sheet.getRange(1, 16).setValue("Taluka");
        if (!String(sheet.getRange(1, 17).getValue() || "").trim()) sheet.getRange(1, 17).setValue("Trainer Signature");
        if (!String(sheet.getRange(1, 18).getValue() || "").trim()) sheet.getRange(1, 18).setValue("Agreement Signed Date");
      } catch(hdrErr) {}

      var trainerId = data.trainerId || data.id || "";
      var trainerPass = data.password || data.pin || "1234";
      var trainerEmail = (data.email || "").trim();
      var trainerName = data.fullName || data.name || "Certified Trainer";
      var trnPhoto = String(data.photo || "").trim();
      if (trnPhoto.length > 45000) trnPhoto = trnPhoto.substring(0, 45000);
      var trnAadhar = String(data.aadharPhoto || "").trim();
      if (trnAadhar.length > 45000) trnAadhar = trnAadhar.substring(0, 45000);
      var trnTaluka = String(data.taluka || "").trim();
      var trnSignature = String(data.signature || "").trim();
      if (trnSignature.length > 45000) trnSignature = trnSignature.substring(0, 45000);
      var trnAgreementDate = String(data.agreementDate || (trnSignature ? formatStandardDateString(new Date()) : "")).trim();

      var rowData = [
        formatStandardTimestamp(new Date()),
        trainerId,
        trainerName,
        data.position || "Branch Instructor",
        data.status || "Active",
        data.mobile || data.phone || "",
        data.whatsapp || data.mobile || data.phone || "",
        trainerEmail,
        data.state || "",
        data.district || "",
        data.branch || "",
        data.address || "",
        trainerPass,
        trnPhoto,
        trnAadhar,
        trnTaluka,
        trnSignature,
        trnAgreementDate
      ];

      var updated = updateRowIfExistsOrMerge(sheet, 2, trainerId, rowData);
      if (!updated) sheet.appendRow(rowData);

      // Send 100% FREE Welcome & Credentials Email to Trainer via MailApp
      var emailSent = false;
      if (trainerEmail && data.sendWelcomeEmail !== false) {
        try {
          sendTrainerWelcomeEmail(trainerEmail, trainerName, trainerId, trainerPass, data.position, data.branch || data.district);
          emailSent = true;
        } catch(mailErr) {
          Logger.log("Trainer Mail send failed: " + mailErr.toString());
        }
      }

      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        message: updated ? "Trainer updated in-place" : "Trainer registered successfully",
        trainerId: trainerId,
        welcomeEmailSent: emailSent
      })).setMimeType(ContentService.MimeType.JSON);
    }

    // -----------------------------------------------------------------------
    // 1B. TRAINER DELETION
    // -----------------------------------------------------------------------
    if (type === "TRAINER_DELETE" || type === "DELETE_TRAINER") {
      var trnSheet = ss.getSheetByName("Trainers");
      var deleted = false;
      var targetTrnId = String(data.trainerId || data.id || "").trim().toUpperCase();
      if (trnSheet && targetTrnId) {
        var tData = trnSheet.getDataRange().getValues();
        for (var tr = 1; tr < tData.length; tr++) {
          if (String(tData[tr][1] || "").trim().toUpperCase() === targetTrnId) {
            trnSheet.deleteRow(tr + 1);
            deleted = true;
            break;
          }
        }
      }
      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        deleted: deleted,
        trainerId: targetTrnId,
        message: deleted ? "Trainer deleted from sheet" : "Trainer not found"
      })).setMimeType(ContentService.MimeType.JSON);
    }

    // -----------------------------------------------------------------------
    // 2A. STUDENT DELETION (FROM CLOUD GOOGLE SHEET)
    // -----------------------------------------------------------------------
    if (type === "STUDENT_DELETE" || type === "DELETE_STUDENT") {
      var stuSheet = ss.getSheetByName("Students");
      var markedDeleted = false;
      var targetId = String(data.studentId || data.id || "").trim().toUpperCase();
      var deletedBy = data.deletedBy || "Admin";

      if (stuSheet && targetId) {
        var sData = stuSheet.getDataRange().getValues();
        for (var r = 1; r < sData.length; r++) {
          if (String(sData[r][1] || "").trim().toUpperCase() === targetId) {
            // Update Status (Col 19 -> Column S) to 'DELETED'
            stuSheet.getRange(r + 1, 19).setValue("DELETED (Deleted by " + deletedBy + ")");
            // Also update Live Exam Status (Col 23 -> Column W)
            stuSheet.getRange(r + 1, 23).setValue("STUDENT DELETED");
            // Mark row visually in Google Sheet (light red background so admin can easily identify)
            try {
              stuSheet.getRange(r + 1, 1, 1, stuSheet.getLastColumn()).setBackground("#fee2e2");
            } catch(bgErr) {}
            markedDeleted = true;
            break;
          }
        }
      }
      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        deleted: markedDeleted,
        softDelete: true,
        studentId: targetId,
        message: markedDeleted ? "Student marked as DELETED in sheet (Record preserved)" : "Student not found"
      })).setMimeType(ContentService.MimeType.JSON);
    }

    // -----------------------------------------------------------------------
    // 2A. STUDENT SPORTS RECORDS & MEDALS (Gold/Silver/Bronze Track Record)
    // -----------------------------------------------------------------------
    if (type.indexOf("SPORTS_RECORD") !== -1 || type.indexOf("STUDENT_SPORTS_RECORD") !== -1 || type.indexOf("STUDENT_COMPETITION_RECORD") !== -1 || type.indexOf("MEDAL") !== -1) {
      var sheet = getOrCreateSheet(ss, "StudentSportsRecords", [
        "Timestamp", "Student ID", "Student Name", "Tournament Title", "Event Date",
        "Discipline / Category", "Medal / Achievement", "Certificate Number"
      ]);

      sheet.appendRow([
        formatStandardTimestamp(new Date()),
        data.studentId || "",
        data.studentName || "",
        data.title || "",
        formatStandardDateString(data.date || new Date()),
        data.category || "Martial Arts Sparring",
        data.achievement || "🥇 Gold Medal",
        data.certificate || ("YAI-COMP-" + Date.now().toString().slice(-6))
      ]);
      SpreadsheetApp.flush();

      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        message: "Student competition medal record saved permanently",
        studentId: data.studentId
      })).setMimeType(ContentService.MimeType.JSON);
    }

    // -----------------------------------------------------------------------
    // 2B. STUDENT REGISTRATION, EXAM MARKS & LEVEL PROGRESSION (30 POINTS)
    // -----------------------------------------------------------------------
    if (type.indexOf("STUDENT") !== -1 && type.indexOf("TOURNAMENT") === -1 && type.indexOf("COMPETITION") === -1 && type.indexOf("SPORTS") === -1 && type.indexOf("MEDAL") === -1) {
      var sheet = getOrCreateSheet(ss, "Students", [
        "Timestamp", "Student ID", "Student Name", "Date of Birth", "Age",
        "Requested Level", "School Name", "Standard", "School Contact", "School Address",
        "Parent Name", "Parent Mobile", "City / Village", "District", "State",
        "Admission Date", "Trainer ID", "Trainer Name", "Status", "Fee Status",
        "Fee Amount", "UPI UTR Number", "Live Exam Status", "Live AI Camera Score (/50)",
        "Trainer Exam Score (/50)", "Grand Total Score (/100)", "Exam Passed Date",
        "Level Up Pending", "Pending Next Level", "10-Level History & Passed Marks",
        "Student Photo", "Aadhaar Photo"
      ]);

      var studentId = String(data.studentId || data.id || "").trim();
      var studentName = String(data.studentName || data.name || "").trim();
      if (!studentId || studentId.length < 5 || studentId.toUpperCase().indexOf("TEST") !== -1 || !studentName || studentName.toLowerCase() === "student") {
        return ContentService.createTextOutput(JSON.stringify({
          status: "error",
          message: "Rejected: Cannot register or append student without a valid Student ID and real Student Name"
        })).setMimeType(ContentService.MimeType.JSON);
      }
      var parentEmail = (data.parentEmail || data.email || "").trim();

      // Extract exam scores if present
      var aiScore = (data.lastExam && data.lastExam.aiScore) ? data.lastExam.aiScore : (data.aiScore || "");
      var trScore = (data.lastExam && data.lastExam.trainerScore) ? data.lastExam.trainerScore : (data.trainerScore || "");
      var totScore = (data.lastExam && data.lastExam.totalScore) ? data.lastExam.totalScore : (data.totalScore || "");
      var exDate = (data.lastExam && data.lastExam.examDate) ? data.lastExam.examDate : (data.examDate || "");
      var lvlHistStr = data.levelHistory ? JSON.stringify(data.levelHistory) : (data.levelHistoryStr || "");
      var stuPhoto = String(data.photo || "").trim();
      if (stuPhoto.length > 45000) stuPhoto = stuPhoto.substring(0, 45000);
      var stuAadhar = String(data.aadharPhoto || "").trim();
      if (stuAadhar.length > 45000) stuAadhar = stuAadhar.substring(0, 45000);

      var rowData = [
        formatStandardTimestamp(new Date()),
        studentId,
        studentName,
        formatStandardDateString(data.dob),
        (data.age !== undefined && data.age !== null && data.age !== "") ? data.age : "",
        data.requestedLevel || "Level 1",
        data.schoolName || "",
        data.standard || "",
        data.schoolContact || "",
        data.schoolAddress || "",
        data.parentName || "",
        data.parentMobile || "",
        data.city || "",
        data.district || "",
        data.state || "",
        formatStandardDateString(data.admissionDate || new Date()),
        data.trainerId || "",
        data.trainerName || "",
        data.status || "Active",
        data.feeStatus || "Paid",
        data.feeAmount || 500,
        data.utrNumber || "",
        data.examStatus || "TRAINING",
        aiScore,
        trScore,
        totScore,
        formatStandardDateString(exDate),
        data.levelUpPending ? "YES" : "NO",
        data.pendingNextLevel || "",
        lvlHistStr,
        stuPhoto || "",
        stuAadhar || ""
      ];

      var updated = updateRowIfExistsOrMerge(sheet, 2, studentId, rowData);
      if (!updated) sheet.appendRow(rowData);

      // Log Belt Exam Result to dedicated 'ExamResults' sheet
      if (data.action === "updateExamResults" || (data.lastExam && data.lastExam.totalScore)) {
        try {
          var examSheet = getOrCreateSheet(ss, "ExamResults", [
            "Timestamp", "Exam Reference ID", "Student ID", "Student Name", "Akhada / Branch",
            "District", "State", "Belt Level", "AI Camera Score (/50)", "Trainer Score (/50)",
            "Grand Total (/100)", "Grade", "Exam Date", "Trainer / Ustad Name", "Status"
          ]);
          var examRefId = "EXAM-" + studentId.replace(/[^A-Za-z0-9]/g, "") + "-L" + (data.lastExam?.levelNum || 1);
          examSheet.appendRow([
            formatStandardTimestamp(new Date()),
            examRefId,
            studentId,
            studentName,
            data.city ? data.city + " Akhada" : "Central Akhada",
            data.district || "",
            data.state || "Maharashtra",
            data.lastExam?.levelName || data.requestedLevel || "Level 1",
            aiScore,
            trScore,
            totScore,
            totScore >= 90 ? "A+" : (totScore >= 80 ? "A" : "B+"),
            formatStandardDateString(exDate || new Date()),
            data.lastExam?.trainerName || data.trainerName || "Certified Ustad",
            "PASSED & CERTIFIED"
          ]);
        } catch(examErr) {
          Logger.log("ExamResults log error: " + examErr.toString());
        }
      }

      // Log Level-Up Application to dedicated 'LevelUpApplications' sheet
      if (data.action === "submitLevelUp" || data.action === "approveLevelUp") {
        try {
          if (data.action === "approveLevelUp") {
            var attResetSheet = ss.getSheetByName("TrainerAttendance");
            if (attResetSheet) {
              var newLvlParsed = 1;
              var lvlMatch = String(data.requestedLevel || data.nextLvlName || "").match(/(\d+)/);
              if (lvlMatch) {
                newLvlParsed = String(data.requestedLevel || "").toLowerCase().indexOf("senior") !== -1
                  ? (6 + Number(lvlMatch[1]))
                  : Number(lvlMatch[1]);
              }
              var attResetRows = attResetSheet.getDataRange().getValues();
              var normResetSid = String(studentId || "").trim().toUpperCase();
              for (var ari = 1; ari < attResetRows.length; ari++) {
                if (String(attResetRows[ari][3] || "").trim().toUpperCase() === normResetSid) {
                  attResetSheet.getRange(ari + 1, 5, 1, 3).setValues([[newLvlParsed, 0, "[]"]]);
                }
              }
            }
          }
          var lvlAppSheet = getOrCreateSheet(ss, "LevelUpApplications", [
            "Timestamp", "Student ID", "Student Name", "Promoted From Level", "Promoted To Level",
            "Fee Amount (₹)", "UPI UTR Number", "Application Status", "Approval Date"
          ]);
          lvlAppSheet.appendRow([
            new Date(),
            studentId,
            studentName,
            data.oldLevel || data.requestedLevel || "",
            data.pendingNextLevel || data.nextLvlName || "",
            data.feeAmount || 600,
            data.utrNumber || "",
            data.action === "approveLevelUp" ? "APPROVED & PAID" : "PENDING VERIFICATION",
            data.action === "approveLevelUp" ? new Date().toLocaleDateString("en-IN") : "-"
          ]);
        } catch(lvlErr) {
          Logger.log("LevelUpApplications log error: " + lvlErr.toString());
        }
      }

      // Send Admission Confirmation Email if parent email is provided
      var studentEmailSent = false;
      if (parentEmail && data.sendAdmissionEmail !== false && !data.action) {
        try {
          sendStudentAdmissionEmail(parentEmail, studentName, studentId, data.requestedLevel, data.trainerName, data.feeAmount, data.utrNumber);
          studentEmailSent = true;
        } catch(mailErr) {
          Logger.log("Student Mail send failed: " + mailErr.toString());
        }
      }

      // Notify Admin HQ via Email when a Trainer submits a new Pending Approval student or Level-Up application
      try {
        var normStatus = String(data.status || "").toLowerCase();
        var isPendingSub = (!updated && (normStatus.indexOf("pending") !== -1 || data.levelUpPending === true)) || data.action === "submitLevelUp";
        if (isPendingSub) {
          sendAdminPendingStudentEmail(studentId, studentName, data.pendingNextLevel || data.requestedLevel || "Level 1", data.trainerName || "", data.trainerId || "", data.district || "", data.state || "", data.feeAmount || 500, data.utrNumber || "");
        }
      } catch(admMailErr) {
        Logger.log("Admin approval alert mail notice: " + admMailErr.toString());
      }

      // Notify assigned Trainer via Email when Admin approves & activates the student
      try {
        if (data.action === "approveStudent" || data.action === "approveLevelUp") {
          sendTrainerStudentApprovedEmail(ss, studentId, studentName, data.requestedLevel || "Level 1", data.trainerId || "", data.trainerName || "", data.action);
        }
      } catch(trnMailErr) {
        Logger.log("Trainer activation alert mail notice: " + trnMailErr.toString());
      }

      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        message: updated ? "Student updated in-place" : "Student registered successfully",
        studentId: studentId,
        admissionEmailSent: studentEmailSent
      })).setMimeType(ContentService.MimeType.JSON);
    }



    // -----------------------------------------------------------------------
    // 4. COURSES IN-PLACE UPDATE (TITLE, DESC, VIDEO LINK, THUMBNAIL, ASSIGNED)
    // -----------------------------------------------------------------------
    // -----------------------------------------------------------------------
    // 4B. COURSE DELETION
    // -----------------------------------------------------------------------
    if (type === "COURSE_DELETE" || type === "DELETE_COURSE") {
      var sheet = ss.getSheetByName("Courses");
      var deletedCount = 0;
      if (sheet) {
        var targetId = String(data.id || data.courseId || "").trim().toLowerCase();
        var rows = sheet.getDataRange().getValues();
        for (var r = rows.length - 1; r >= 1; r--) {
          if (String(rows[r][1]).trim().toLowerCase() === targetId) {
            sheet.deleteRow(r + 1);
            deletedCount++;
          }
        }
      }
      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        message: deletedCount > 0 ? "Course deleted from cloud" : "Course not found",
        deletedCount: deletedCount
      })).setMimeType(ContentService.MimeType.JSON);
    }

    if (type.indexOf("COURSE") !== -1) {
      var sheet = getOrCreateSheet(ss, "Courses", [
        "Timestamp", "Course ID", "Course Title", "Description", "Video Link", "Thumbnail URL", "Assigned Trainers"
      ]);

      // Handle dedicated SYSTEM-EXAM-SWITCH directly in Courses sheet
      if (data.id === "SYSTEM-EXAM-SWITCH" || data.courseId === "SYSTEM-EXAM-SWITCH") {
        var examState = String(data.description || data.desc || "OFF").toUpperCase();
        var sysRow = [formatStandardTimestamp(new Date()), "SYSTEM-EXAM-SWITCH", "LIVE_EXAM_MASTER_STATE", examState, "", "", "ALL"];
        var updated = updateRowIfExistsOrMerge(sheet, 2, "SYSTEM-EXAM-SWITCH", sysRow);
        if (!updated) sheet.appendRow(sysRow);
        try {
          var scriptProps = PropertiesService.getScriptProperties();
          scriptProps.setProperty("EXAM_MASTER_SWITCH", examState);
        } catch(pErr) {}
        return ContentService.createTextOutput(JSON.stringify({
          status: "success",
          message: "System exam master switch saved in Courses sheet as " + examState,
          examSessionActive: (examState === "ON")
        })).setMimeType(ContentService.MimeType.JSON);
      }

      var courseId = data.id || data.courseId || "";
      var trainersStr = Array.isArray(data.assignedTrainers) ? data.assignedTrainers.join(", ") : (data.assignedTrainers || "ALL");
      var rowData = [
        new Date(),
        courseId,
        data.title || data.name || "",
        data.description || data.desc || "",
        data.youtubeUrl || data.videoUrl || "",
        data.thumbnail || "",
        trainersStr
      ];

      var updated = updateRowIfExistsOrMerge(sheet, 2, courseId, rowData);
      if (!updated) sheet.appendRow(rowData);

      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        message: updated ? "Course updated in-place" : "Course registered",
        courseId: courseId
      })).setMimeType(ContentService.MimeType.JSON);
    }

    // -----------------------------------------------------------------------
    // 4C. OFFICIAL NOTICES (DELETE & IN-PLACE CREATE / UPDATE)
    // -----------------------------------------------------------------------
    if (type === "NOTICE_DELETE" || type === "DELETE_NOTICE") {
      var nDelSheet = ss.getSheetByName("Notices");
      var nDeletedCount = 0;
      if (nDelSheet) {
        var targetNoticeId = String(data.id || data.noticeId || "").trim().toLowerCase();
        var nDelRows = nDelSheet.getDataRange().getValues();
        for (var nrIdx = nDelRows.length - 1; nrIdx >= 1; nrIdx--) {
          if (String(nDelRows[nrIdx][1]).trim().toLowerCase() === targetNoticeId) {
            nDelSheet.deleteRow(nrIdx + 1);
            nDeletedCount++;
          }
        }
      }
      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        message: nDeletedCount > 0 ? "Notice deleted from cloud" : "Notice not found",
        deletedCount: nDeletedCount
      })).setMimeType(ContentService.MimeType.JSON);
    }

    if (type.indexOf("NOTICE") !== -1) {
      var nSheet = getOrCreateSheet(ss, "Notices", [
        "Timestamp", "Notice ID", "Notice Title", "Notice Message", "Assigned Trainers", "Created At", "Updated At"
      ]);
      var noticeId = String(data.id || data.noticeId || ("NTC-" + new Date().getTime())).trim();
      var nTrainersStr = Array.isArray(data.assignedTrainers)
        ? data.assignedTrainers.join(", ")
        : String(data.assignedTrainers || "ALL");
      var nowIso = new Date().toISOString();
      var createdAtVal = String(data.createdAt || nowIso).trim();
      var updatedAtVal = String(data.updatedAt || nowIso).trim();
      var nRowData = [
        new Date(),
        noticeId,
        String(data.title || "").trim(),
        String(data.message || data.text || "").trim(),
        nTrainersStr || "ALL",
        createdAtVal,
        updatedAtVal
      ];

      var nUpdated = updateRowIfExistsOrMerge(nSheet, 2, noticeId, nRowData);
      if (!nUpdated) nSheet.appendRow(nRowData);

      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        message: nUpdated ? "Notice updated in-place" : "Notice published",
        noticeId: noticeId
      })).setMimeType(ContentService.MimeType.JSON);
    }

    // -----------------------------------------------------------------------
    // 4D. TRAINER DAILY CLASS ATTENDANCE (PRIVATE TO TRAINER PANEL)
    // -----------------------------------------------------------------------
    if (type === "ATTENDANCE_SAVE_BATCH") {
      var attSheet = getOrCreateSheet(ss, "TrainerAttendance", [
        "Timestamp", "Record Key", "Trainer ID", "Student ID", "Level Num", "Present Count", "Session Keys JSON", "Last Date", "Last Time"
      ]);
      var attTrnId = String(data.trainerId || "").trim().toUpperCase();
      var updatesList = Array.isArray(data.updates) ? data.updates : [];
      var savedCount = 0;
      for (var ui = 0; ui < updatesList.length; ui++) {
        var upd = updatesList[ui];
        var attStuId = String(upd.studentId || "").trim().toUpperCase();
        if (!attTrnId || !attStuId) continue;
        var compKey = attTrnId + "__" + attStuId;
        var sKeysJson = JSON.stringify(Array.isArray(upd.sessionKeys) ? upd.sessionKeys.slice(-90) : []);
        var attRowData = [
          new Date(),
          compKey,
          attTrnId,
          attStuId,
          Number(upd.levelNum) || 1,
          Number(upd.count) || 0,
          sKeysJson,
          String(data.date || upd.lastDate || "").trim(),
          String(data.time || upd.lastTime || "").trim()
        ];
        var attUpd = updateRowIfExistsOrMerge(attSheet, 2, compKey, attRowData);
        if (!attUpd) attSheet.appendRow(attRowData);
        savedCount++;
      }
      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        message: "Trainer attendance synced cleanly",
        savedCount: savedCount
      })).setMimeType(ContentService.MimeType.JSON);
    }

    // -----------------------------------------------------------------------
    // 4B. FEE STRUCTURE UPDATE (Standardized Belt Pricing & UPI ID)
    // -----------------------------------------------------------------------
    if (type.indexOf("FEE") !== -1) {
      var sheet = getOrCreateSheet(ss, "Fee Structure", ["Fee Parameter", "Amount (₹) / Value"]);
      var feeRows = [
        ["Fee Parameter", "Amount (₹) / Value"],
        ["Level 1", Number(data.level1) || 500],
        ["Level 2", Number(data.level2) || 600],
        ["Level 3", Number(data.level3) || 700],
        ["Level 4", Number(data.level4) || 800],
        ["Level 5", Number(data.level5) || 900],
        ["Level 6", Number(data.level6) || 1000],
        ["Senior 1", Number(data.senior1) || 1200],
        ["Senior 2", Number(data.senior2) || 1400],
        ["Senior 3", Number(data.senior3) || 1600],
        ["Senior 4", Number(data.senior4) || 1800],
        ["Official UPI ID", String(data.upi || "yoddhaacademy5@okicici").trim()]
      ];
      sheet.getRange(1, 1, feeRows.length, 2).setValues(feeRows);

      try {
        PropertiesService.getScriptProperties().setProperty("FEE_STRUCTURE", JSON.stringify({
          level1: Number(data.level1) || 500,
          level2: Number(data.level2) || 600,
          level3: Number(data.level3) || 700,
          level4: Number(data.level4) || 800,
          level5: Number(data.level5) || 900,
          level6: Number(data.level6) || 1000,
          senior1: Number(data.senior1) || 1200,
          senior2: Number(data.senior2) || 1400,
          senior3: Number(data.senior3) || 1600,
          senior4: Number(data.senior4) || 1800,
          upi: String(data.upi || "yoddhaacademy5@okicici").trim()
        }));
      } catch(propErr) {}

      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        message: "Fee structure updated in-place atomically in Fee Structure sheet"
      })).setMimeType(ContentService.MimeType.JSON);
    }

    // -----------------------------------------------------------------------
    // 4C. COMPETITION DELETION
    // -----------------------------------------------------------------------
    if (type.indexOf("COMPETITION_DELETE") !== -1 || type.indexOf("COMPETITION_DELETED") !== -1 || type === "DELETE_COMPETITION") {
      var sheet = ss.getSheetByName("Competitions");
      var deleted = false;
      var compId = String(data.compId || data.id || "").trim().toUpperCase();
      var compTitle = String(data.title || "").trim().toLowerCase();

      if (sheet) {
        var rows = sheet.getDataRange().getValues();
        for (var r = rows.length - 1; r >= 1; r--) {
          var rowId = String(rows[r][1] || "").trim().toUpperCase();
          var rowTitle = String(rows[r][3] || "").trim().toLowerCase();
          if ((compId && rowId === compId) || (compTitle && rowTitle === compTitle)) {
            sheet.deleteRow(r + 1);
            deleted = true;
          }
        }
        SpreadsheetApp.flush();
      }

      // Also clean up any related tournament entries in TournamentEntries sheet
      var tournSheet = ss.getSheetByName("TournamentEntries");
      if (tournSheet) {
        var tRows = tournSheet.getDataRange().getValues();
        for (var tr = tRows.length - 1; tr >= 1; tr--) {
          var tCompId = String(tRows[tr][1] || "").trim().toUpperCase();
          var tCompTitle = String(tRows[tr][2] || "").trim().toLowerCase();
          if ((compId && tCompId === compId) || (compTitle && tCompTitle === compTitle)) {
            tournSheet.deleteRow(tr + 1);
          }
        }
        SpreadsheetApp.flush();
      }

      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        message: deleted ? "Competition deleted from Central Cloud Server" : "Competition not found",
        deleted: deleted
      })).setMimeType(ContentService.MimeType.JSON);
    }

    // -----------------------------------------------------------------------
    // 5. COMPETITIONS IN-PLACE UPDATE
    // -----------------------------------------------------------------------
    if (type.indexOf("COMPETITION") !== -1 && type.indexOf("RECORD") === -1) {
      var sheet = getOrCreateSheet(ss, "Competitions", [
        "Timestamp", "Competition ID", "Championship Level", "Title", "Date", "Location", "Categories", "Entry Fee", "Status", "Eligible Scope"
      ]);

      var compId = data.id || data.compId || "";
      var assignedTrainersStr = Array.isArray(data.assignedTrainers) ? data.assignedTrainers.join(",") : String(data.assignedTrainers || "");
      var rowData = [
        formatStandardTimestamp(new Date()),
        compId,
        data.level || "State Level",
        data.title || "",
        data.date || "",
        data.location || "",
        data.categories || "",
        data.fee || 300,
        data.status || "Registrations Open",
        data.scope || "All Branches",
        assignedTrainersStr
      ];

      var updated = updateRowIfExistsOrMerge(sheet, 2, compId, rowData);
      if (!updated) sheet.appendRow(rowData);

      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        message: updated ? "Competition updated in-place" : "Competition created",
        compId: compId
      })).setMimeType(ContentService.MimeType.JSON);
    }

    // -----------------------------------------------------------------------
    // 6. TOURNAMENT STUDENT REGISTRATIONS & ATHLETE STATUS MANAGEMENT
    // -----------------------------------------------------------------------
    if (type.indexOf("TOURNAMENT") !== -1) {
      var sheet = getOrCreateSheet(ss, "TournamentEntries", [
        "Timestamp", "Competition ID", "Tournament Title", "Championship Level",
        "Student ID", "Student Name", "Event Discipline", "Gender",
        "Fee Status", "Fee Amount (Rs)", "UTR Number", "Payment Mode", "Trainer Name"
      ]);

      // Support interactive status toggle (Unpaid <-> Paid)
      if (type === "TOURNAMENT_ATHLETE_PAY_STATUS_UPDATE") {
        var tRows = sheet.getDataRange().getValues();
        var updatedStatus = false;
        for (var r = 1; r < tRows.length; r++) {
          if (String(tRows[r][1]).trim() === String(data.compId).trim() &&
              String(tRows[r][4]).trim().toUpperCase() === String(data.studentId).trim().toUpperCase() &&
              String(tRows[r][6]).trim().toLowerCase() === String(data.discipline).trim().toLowerCase()) {
            sheet.getRange(r + 1, 9).setValue(data.feeStatus || "Paid");
            updatedStatus = true;
            break;
          }
        }
        return ContentService.createTextOutput(JSON.stringify({
          status: "success",
          message: "Athlete fee status updated to " + data.feeStatus,
          studentId: data.studentId,
          feeStatus: data.feeStatus,
          updated: updatedStatus
        })).setMimeType(ContentService.MimeType.JSON);
      }

      var compIdVal = String(data.competitionId || data.compId || data.id || "").trim();
      var sIdVal = String(data.studentId || "").trim().toUpperCase();
      var discVal = String(data.discipline || "").trim().toLowerCase();

      // Check if entry already exists for same competition, student & discipline to prevent duplicates
      var tRows = sheet.getDataRange().getValues();
      var alreadyExists = false;
      for (var r = 1; r < tRows.length; r++) {
        if (String(tRows[r][1]).trim().toUpperCase() === compIdVal.toUpperCase() &&
            String(tRows[r][4]).trim().toUpperCase() === sIdVal &&
            String(tRows[r][6]).trim().toLowerCase() === discVal) {
          alreadyExists = true;
          if (data.feeStatus) sheet.getRange(r + 1, 9).setValue(data.feeStatus);
          if (data.utrNumber) sheet.getRange(r + 1, 11).setValue(data.utrNumber);
          break;
        }
      }

      if (!alreadyExists) {
        sheet.appendRow([
          formatStandardTimestamp(new Date()),
          compIdVal,
          data.compTitle || "",
          data.compLevel || "State Level",
          data.studentId || "",
          data.studentName || "",
          data.discipline || "",
          data.gender || data.division || "",
          data.feeStatus || "Unpaid",
          data.feeAmount || 300,
          data.utrNumber || "",
          data.paymentMode || "Online UPI",
          data.trainerName || ""
        ]);
      }

      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        message: "Tournament athlete entry recorded",
        studentId: data.studentId,
        compId: data.compId
      })).setMimeType(ContentService.MimeType.JSON);
    }

    // -----------------------------------------------------------------------
    // 7. LEVEL-WISE FEE STRUCTURE IN-PLACE UPDATE (LEVEL 1-6 & SENIOR 1-4 + UPI)
    // -----------------------------------------------------------------------
    if (type.indexOf("FEE") !== -1) {
      var sheet = getOrCreateSheet(ss, "Fee Structure", [
        "Level / Parameter", "Fee Amount (₹)", "Last Updated"
      ]);

      var feeItems = [
        ["Level 1", Number(data.level1) || 500, new Date()],
        ["Level 2", Number(data.level2) || 600, new Date()],
        ["Level 3", Number(data.level3) || 700, new Date()],
        ["Level 4", Number(data.level4) || 800, new Date()],
        ["Level 5", Number(data.level5) || 900, new Date()],
        ["Level 6", Number(data.level6) || 1000, new Date()],
        ["Senior 1", Number(data.senior1) || 1200, new Date()],
        ["Senior 2", Number(data.senior2) || 1400, new Date()],
        ["Senior 3", Number(data.senior3) || 1600, new Date()],
        ["Senior 4", Number(data.senior4) || 1800, new Date()],
        ["Official Academy UPI ID / Number", String(data.upi || "yoddhaacademy@upi"), new Date()]
      ];

      sheet.clearContents();
      sheet.appendRow(["Level / Parameter", "Fee Amount (₹)", "Last Updated"]);
      feeItems.forEach(function(item) {
        sheet.appendRow(item);
      });

      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        message: "Level-wise Fee structure updated in-place"
      })).setMimeType(ContentService.MimeType.JSON);
    }

    // -----------------------------------------------------------------------
    // 8. MASTER EXAM SWITCH & ACADEMY SETTINGS
    // -----------------------------------------------------------------------
    if (type.indexOf("EXAM_SESSION_TOGGLED") !== -1 || type.indexOf("SETTING") !== -1) {
      var settingVal = data.examSessionActive ? "ON" : "OFF";

      // Store in ScriptProperties for instant cross-device synchronization
      var scriptProps = PropertiesService.getScriptProperties();
      scriptProps.setProperty("EXAM_MASTER_SWITCH", settingVal);

      // Persist to AcademySettings sheet as backup
      try {
        var sheet = getOrCreateSheet(ss, "AcademySettings", [
          "Setting Key", "Setting Value", "Updated By", "Last Updated"
        ]);
        var rowData = ["EXAM_MASTER_SWITCH", settingVal, data.toggledBy || "Admin", formatStandardTimestamp(new Date())];
        var updated = updateRowIfExistsOrMerge(sheet, 1, "EXAM_MASTER_SWITCH", rowData);
        if (!updated) sheet.appendRow(rowData);
      } catch(sheetErr) {
        Logger.log("AcademySettings sheet error: " + sheetErr.toString());
      }

      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        message: "Master exam switch updated to " + settingVal,
        examSessionActive: (settingVal === "ON")
      })).setMimeType(ContentService.MimeType.JSON);
    }

        // -----------------------------------------------------------------------
    // 8B. ACADEMY INFO & ADMIN SETTINGS UPDATE
    // -----------------------------------------------------------------------
    if (type.indexOf("ACADEMY") !== -1 || type.indexOf("ADMIN_SETTING") !== -1 || type.indexOf("ADMIN_PROFILE") !== -1) {
      var sheet = getOrCreateSheet(ss, "AcademySettings", [
        "Setting Key", "Setting Value", "Updated By", "Last Updated"
      ]);
      
      var settingMap = {
        "ACADEMY_NAME": data.academyName || "Yoddha Academy India",
        "DIRECTORATE": data.directorate || "Central Directorate of Traditional Martial Arts & Defence",
        "ADMIN_ID": data.adminId || "ADMIN-YODDHA-01",
        "ADMIN_PASSWORD": data.adminPass || data.password || "",
        "ADMIN_NAME": data.adminName || "Central Headquarters",
        "CONTACT_MOBILE": data.mobile || data.phone || "",
        "CONTACT_EMAIL": data.email || "",
        "OFFICIAL_UPI": data.upi || "",
        "HQ_ADDRESS": data.address || "",
        "EXAM_MASTER_SWITCH": (data.examSessionActive !== undefined ? (data.examSessionActive ? "ON" : "OFF") : (data.EXAM_MASTER_SWITCH || ""))
      };

      for (var k in settingMap) {
        if (settingMap[k]) {
          var row = [k, String(settingMap[k]).trim(), data.updatedBy || "Admin", new Date()];
          var updated = updateRowIfExistsOrMerge(sheet, 1, k, row);
          if (!updated) sheet.appendRow(row);
        }
      }

      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        message: "Academy & Admin settings saved successfully in AcademySettings sheet"
      })).setMimeType(ContentService.MimeType.JSON);
    }

return ContentService.createTextOutput(JSON.stringify({
      status: "error",
      message: "Unrecognized action type: " + type
    })).setMimeType(ContentService.MimeType.JSON);

  } catch(error) {
    return ContentService.createTextOutput(JSON.stringify({
      status: "error",
      message: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);

  } finally {
    lock.releaseLock();
  }
}

// -------------------------------------------------------------------------
// 3. AUTOMATED HTML EMAIL GENERATORS (100% FREE VIA MAILAPP)
// -------------------------------------------------------------------------

/**
 * Sends official congratulations and credentials email to newly registered Trainer
 */
function sendTrainerWelcomeEmail(toEmail, trainerName, trainerId, trainerPass, position, branch) {
  var subject = "🥋 Congratulations & Welcome to Yoddha Academy India - Official Certified Trainer Credentials";
  
  var htmlBody = '<div style="font-family: Arial, sans-serif; max-width: 620px; margin: 0 auto; background: #ffffff; border: 2px solid #ea580c; border-radius: 20px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">'
    + '<div style="background: linear-gradient(135deg, #ea580c, #f59e0b); color: #ffffff; padding: 25px 20px; text-align: center;">'
    + '<h1 style="margin: 0; font-size: 24px; font-weight: 900; letter-spacing: 1px; text-transform: uppercase;">YODDHA ACADEMY INDIA</h1>'
    + '<p style="margin: 6px 0 0; font-size: 13px; color: #fef08a; font-weight: bold; letter-spacing: 2px;">ALL INDIA MARTIAL ARTS & SPORTS TRAINING ACADEMY</p>'
    + '</div>'
    + '<div style="padding: 25px 25px 20px; color: #1e293b; line-height: 1.6;">'
    + '<h2 style="color: #ea580c; margin-top: 0; font-size: 20px;">🥋 Welcome to Yoddha Academy India!</h2>'
    + '<p style="font-size: 14px; margin-bottom: 12px;">Greetings <strong>' + trainerName + '</strong>,</p>'
    + '<p style="font-size: 14px; margin-bottom: 15px;">Congratulations on your official appointment as <strong>' + (position || "Certified Trainer") + '</strong> with Yoddha Academy India!</p>'
    + '<div style="background: #fff7ed; padding: 14px 16px; border-left: 4px solid #ea580c; border-radius: 6px; font-size: 13px; color: #9a3412; margin-bottom: 20px;">'
    + 'Wishing you great success in promoting Indian traditional martial arts, discipline, self-defense, and youth training. Warmest wishes from <strong>Yoddha Academy India Central Headquarters</strong>! 🚩'
    + '</div>'
    + '<div style="background: #f8fafc; border: 2px dashed #ea580c; border-radius: 14px; padding: 18px 20px; margin: 20px 0;">'
    + '<h3 style="margin: 0 0 12px; color: #0f172a; font-size: 15px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px;">🔐 Your Official Login Credentials:</h3>'
    + '<table style="width: 100%; font-size: 14px;">'
    + '<tr><td style="padding: 6px 0; color: #64748b; width: 140px;"><strong>Trainer ID:</strong></td><td style="padding: 6px 0; color: #ea580c; font-weight: bold; font-family: monospace; font-size: 16px;">' + trainerId + '</td></tr>'
    + '<tr><td style="padding: 6px 0; color: #64748b;"><strong>Password / PIN:</strong></td><td style="padding: 6px 0; color: #0f172a; font-weight: bold; font-family: monospace; font-size: 16px; background: #fed7aa; padding: 3px 8px; border-radius: 6px; display: inline-block;">' + trainerPass + '</td></tr>'
    + '<tr><td style="padding: 6px 0; color: #64748b;"><strong>Designation:</strong></td><td style="padding: 6px 0; color: #334155; font-weight: 600;">' + (position || "Branch Instructor") + '</td></tr>'
    + '<tr><td style="padding: 6px 0; color: #64748b;"><strong>Akhada / Branch:</strong></td><td style="padding: 6px 0; color: #334155; font-weight: 600;">' + (branch || "Central HQ") + '</td></tr>'
    + '</table>'
    + '</div>'
    + '<div style="text-align: center; margin: 25px 0;">'
    + '<a href="https://yoddhaacademyindia.github.io/" target="_blank" style="background: linear-gradient(135deg, #ea580c, #f59e0b); color: #ffffff; padding: 14px 28px; text-decoration: none; border-radius: 12px; font-weight: bold; font-size: 15px; display: inline-block; box-shadow: 0 4px 10px rgba(234, 88, 12, 0.35);">'
    + '🚀 Open Trainer Portal'
    + '</a>'
    + '</div>'
    + '<p style="font-size: 12px; color: #64748b; margin-top: 15px;">⚠️ <em>Security Notice: Keep your credentials confidential. You can update your password anytime in your portal profile.</em></p>'
    + '</div>'
    + '<div style="background: #0f172a; color: #94a3b8; padding: 15px 20px; text-align: center; font-size: 11px;">'
    + '<p style="margin: 0; color: #f8fafc; font-weight: bold;">Yoddha Academy India • Central Headquarters</p>'
    + '<p style="margin: 4px 0 0;">Official Portal: <a href="https://yoddhaacademyindia.github.io/" style="color: #fb923c; text-decoration: none;">yoddhaacademyindia.github.io</a></p>'
    + '<p style="margin: 4px 0 0;">Traditional Martial Arts & Sports Training • All India Organization</p>'
    + '</div>'
    + '</div>';

  try {
    MailApp.sendEmail({
      to: toEmail,
      subject: subject,
      htmlBody: htmlBody,
      name: "Yoddha Academy India"
    });
  } catch (err1) {
    try {
      GmailApp.sendEmail(toEmail, subject, "", {
        htmlBody: htmlBody,
        name: "Yoddha Academy India"
      });
    } catch (err2) {
      Logger.log("Email error: " + err2.toString());
    }
  }
}

/**
 * Alerts Master Admin HQ when a Trainer submits a new Student / Level-Up needing Verification Approval
 */
function sendAdminPendingStudentEmail(studentId, studentName, level, trainerName, trainerId, district, state, feeAmount, utrNumber) {
  var adminEmail = "yoddhaacademy5@gmail.com";
  var subject = "[Approval Required] New Student Submitted: " + studentName + " (" + studentId + ")";
  var htmlBody = '<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border: 2px solid #89110f; border-radius: 16px; overflow: hidden;">'
    + '<div style="background: #89110f; color: #ffffff; padding: 18px 20px;">'
    + '<h2 style="margin: 0; font-size: 18px;">YODDHA ACADEMY INDIA - APPROVAL REQUIRED</h2>'
    + '<p style="margin: 4px 0 0; font-size: 12px; color: #ffe4e6;">New Student Admission / Level Request Submitted</p>'
    + '</div>'
    + '<div style="padding: 20px; color: #1e293b; font-size: 14px; line-height: 1.6;">'
    + '<p>A trainer has submitted a new student entry that requires Master Admin approval to become <strong>Active</strong>:</p>'
    + '<table style="width: 100%; border-collapse: collapse; margin: 14px 0; font-size: 13px;">'
    + '<tr><td style="padding: 6px; color: #64748b;"><strong>Student Name:</strong></td><td style="padding: 6px; font-weight: bold;">' + studentName + '</td></tr>'
    + '<tr><td style="padding: 6px; color: #64748b;"><strong>Student ID:</strong></td><td style="padding: 6px; font-family: monospace; color: #89110f; font-weight: bold;">' + studentId + '</td></tr>'
    + '<tr><td style="padding: 6px; color: #64748b;"><strong>Requested Level:</strong></td><td style="padding: 6px;">' + (level || "Level 1") + '</td></tr>'
    + '<tr><td style="padding: 6px; color: #64748b;"><strong>Submitted By Trainer:</strong></td><td style="padding: 6px; font-weight: bold;">' + (trainerName || trainerId || "Branch Trainer") + '</td></tr>'
    + '<tr><td style="padding: 6px; color: #64748b;"><strong>Branch Location:</strong></td><td style="padding: 6px;">' + (district || "") + (state ? ", " + state : "") + '</td></tr>'
    + '<tr><td style="padding: 6px; color: #64748b;"><strong>Fee / UTR:</strong></td><td style="padding: 6px;">Rs. ' + (feeAmount || 500) + ' (UTR: ' + (utrNumber || "Pending") + ')</td></tr>'
    + '</table>'
    + '<div style="text-align: center; margin-top: 18px;">'
    + '<a href="https://yoddhaacademyindia.github.io/" target="_blank" style="background: #89110f; color: #ffffff; padding: 12px 24px; text-decoration: none; border-radius: 10px; font-weight: bold; display: inline-block;">Open Admin Portal to Approve</a>'
    + '</div></div></div>';
  try {
    MailApp.sendEmail({ to: adminEmail, subject: subject, htmlBody: htmlBody, name: "Yoddha Academy Portal" });
  } catch (e) {}

  sendNtfyMobilePush(
    "yoddha-hq-admin-alerts",
    "Approval Required: " + studentName,
    studentName + " (" + studentId + ") • " + (level || "Level 1") + " • By " + (trainerName || trainerId || "Trainer"),
    "high",
    "bell,martial_arts_uniform",
    "https://yoddhaacademyindia.github.io/?openPage=verification"
  );
}

function sendNtfyMobilePush(topic, title, message, priority, tags, clickUrl) {
  if (!topic) return;
  try {
    UrlFetchApp.fetch("https://ntfy.sh/" + encodeURIComponent(String(topic).trim()), {
      method: "post",
      payload: String(message || ""),
      headers: {
        "Title": String(title || "Yoddha Academy Alert"),
        "Priority": String(priority || "high"),
        "Tags": String(tags || "bell"),
        "Click": String(clickUrl || "https://yoddhaacademyindia.github.io/")
      },
      muteHttpExceptions: true
    });
  } catch (pushErr) {}
}

/**
 * Alerts the assigned Trainer when Master Admin approves & activates their Student
 */
function sendTrainerStudentApprovedEmail(ss, studentId, studentName, level, trainerId, trainerName, actionType) {
  if (!ss || !trainerId) return;
  var trnSheet = ss.getSheetByName("Trainers");
  if (!trnSheet) return;
  var rows = trnSheet.getDataRange().getValues();
  var targetEmail = "";
  var cleanTrnId = String(trainerId).trim().toUpperCase();
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][1] || "").trim().toUpperCase() === cleanTrnId) {
      targetEmail = String(rows[i][7] || "").trim();
      break;
    }
  }
  var isLvl = (actionType === "approveLevelUp");
  var cleanTrnSlug = String(trainerId || "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "");
  if (cleanTrnSlug) {
    sendNtfyMobilePush(
      "yoddha-tr-" + cleanTrnSlug,
      "Student Active: " + studentName,
      studentName + " (" + studentId + ") is now ACTIVE (" + (level || "Level 1") + ") - Approved by Admin HQ.",
      "high",
      "white_check_mark,martial_arts_uniform",
      "https://yoddhaacademyindia.github.io/?openPage=students"
    );
  }

  if (!targetEmail || targetEmail.indexOf("@") === -1) return;

  var subject = "[Student Active] " + studentName + " (" + studentId + ") Approved by Admin HQ";
  var htmlBody = '<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border: 2px solid #059669; border-radius: 16px; overflow: hidden;">'
    + '<div style="background: #059669; color: #ffffff; padding: 18px 20px;">'
    + '<h2 style="margin: 0; font-size: 18px;">STUDENT APPROVED &amp; ACTIVATED</h2>'
    + '<p style="margin: 4px 0 0; font-size: 12px; color: #d1fae5;">Yoddha Academy India • Central HQ Confirmation</p>'
    + '</div>'
    + '<div style="padding: 20px; color: #1e293b; font-size: 14px; line-height: 1.6;">'
    + '<p>Namaskar <strong>' + (trainerName || "Trainer") + '</strong>,</p>'
    + '<p>Your ' + (isLvl ? 'student Level-Up request' : 'newly submitted student') + ' has been <strong>Verified &amp; Approved</strong> by Master Admin HQ and is now <strong>ACTIVE</strong> on your Trainer Panel:</p>'
    + '<div style="background: #ecfdf5; border: 1px solid #a7f3d0; border-radius: 12px; padding: 14px; margin: 14px 0;">'
    + '<p style="margin: 4px 0;"><strong>Student Name:</strong> ' + studentName + '</p>'
    + '<p style="margin: 4px 0;"><strong>Student ID:</strong> <span style="font-family: monospace; font-weight: bold;">' + studentId + '</span></p>'
    + '<p style="margin: 4px 0;"><strong>Active Level:</strong> ' + (level || "Level 1") + '</p>'
    + '<p style="margin: 4px 0;"><strong>Account Status:</strong> <span style="color: #047857; font-weight: bold;">Active &amp; Paid</span></p>'
    + '</div>'
    + '<div style="text-align: center; margin-top: 16px;">'
    + '<a href="https://yoddhaacademyindia.github.io/" target="_blank" style="background: #89110f; color: #ffffff; padding: 12px 24px; text-decoration: none; border-radius: 10px; font-weight: bold; display: inline-block;">Open Trainer Portal</a>'
    + '</div></div></div>';
  try {
    MailApp.sendEmail({ to: targetEmail, subject: subject, htmlBody: htmlBody, name: "Yoddha Academy India" });
  } catch (e) {}
}

/**
 * Sends official admission confirmation email to Student / Parent
 */
function sendStudentAdmissionEmail(toEmail, studentName, studentId, level, trainerName, feeAmount, utrNumber) {
  var subject = "🥋 Welcome to Yoddha Academy India - Student Admission Confirmed (" + studentId + ")";
  
  var htmlBody = '<div style="font-family: Arial, sans-serif; max-width: 620px; margin: 0 auto; background: #ffffff; border: 2px solid #ea580c; border-radius: 20px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">'
    + '<div style="background: linear-gradient(135deg, #ea580c, #f59e0b); color: #ffffff; padding: 25px 20px; text-align: center;">'
    + '<h1 style="margin: 0; font-size: 24px; font-weight: 900; letter-spacing: 1px; text-transform: uppercase;">YODDHA ACADEMY INDIA</h1>'
    + '<p style="margin: 6px 0 0; font-size: 13px; color: #fef08a; font-weight: bold; letter-spacing: 2px;">OFFICIAL STUDENT ADMISSION CONFIRMATION</p>'
    + '</div>'
    + '<div style="padding: 25px 25px 20px; color: #1e293b; line-height: 1.6;">'
    + '<h2 style="color: #ea580c; margin-top: 0; font-size: 20px;">🎉 Admission Confirmed!</h2>'
    + '<p style="font-size: 14px;">Dear Parents and <strong>' + studentName + '</strong>,<br><br>Your official admission to Yoddha Academy India has been successfully confirmed. Welcome to traditional martial arts, discipline, and sports training!</p>'
    + '<div style="background: #f8fafc; border: 2px dashed #ea580c; border-radius: 14px; padding: 18px 20px; margin: 20px 0;">'
    + '<table style="width: 100%; font-size: 14px;">'
    + '<tr><td style="padding: 6px 0; color: #64748b; width: 140px;"><strong>Student Name:</strong></td><td style="padding: 6px 0; color: #0f172a; font-weight: bold;">' + studentName + '</td></tr>'
    + '<tr><td style="padding: 6px 0; color: #64748b;"><strong>Student ID:</strong></td><td style="padding: 6px 0; color: #ea580c; font-weight: bold; font-family: monospace; font-size: 16px;">' + studentId + '</td></tr>'
    + '<tr><td style="padding: 6px 0; color: #64748b;"><strong>10-Star Belt Level:</strong></td><td style="padding: 6px 0; color: #334155; font-weight: bold;">' + (level || "Level 1") + '</td></tr>'
    + '<tr><td style="padding: 6px 0; color: #64748b;"><strong>Assigned Trainer:</strong></td><td style="padding: 6px 0; color: #334155; font-weight: 600;">' + (trainerName || "Central Certified Coach") + '</td></tr>'
    + '<tr><td style="padding: 6px 0; color: #64748b;"><strong>Fee Paid:</strong></td><td style="padding: 6px 0; color: #166534; font-weight: bold;">₹' + (feeAmount || 500) + ' (UTR: ' + (utrNumber || "Verified") + ')</td></tr>'
    + '</table>'
    + '</div>'
    + '<div style="text-align: center; margin: 25px 0;">'
    + '<a href="https://yoddhaacademyindia.github.io/" target="_blank" style="background: linear-gradient(135deg, #ea580c, #f59e0b); color: #ffffff; padding: 14px 28px; text-decoration: none; border-radius: 12px; font-weight: bold; font-size: 15px; display: inline-block;">'
    + '🪪 View Digital ID Card'
    + '</a>'
    + '</div>'
    + '</div>'
    + '<div style="background: #0f172a; color: #94a3b8; padding: 15px 20px; text-align: center; font-size: 11px;">'
    + '<p style="margin: 0; color: #f8fafc; font-weight: bold;">Yoddha Academy India • Central Headquarters</p>'
    + '<p style="margin: 4px 0 0;">Official Portal: <a href="https://yoddhaacademyindia.github.io/" style="color: #fb923c; text-decoration: none;">yoddhaacademyindia.github.io</a></p>'
    + '</div>'
    + '</div>';

  try {
    MailApp.sendEmail({
      to: toEmail,
      subject: subject,
      htmlBody: htmlBody,
      name: "Yoddha Academy India"
    });
  } catch (err1) {
    try {
      GmailApp.sendEmail(toEmail, subject, "", {
        htmlBody: htmlBody,
        name: "Yoddha Academy India"
      });
    } catch (err2) {
      Logger.log("Email error: " + err2.toString());
    }
  }
}

/**
 * Alerts Master Admin HQ when a Trainer submits a new Student / Level-Up needing Verification Approval
 */
function sendAdminPendingStudentEmail(studentId, studentName, level, trainerName, trainerId, district, state, feeAmount, utrNumber) {
  var adminEmail = "yoddhaacademy5@gmail.com";
  var subject = "[Approval Required] New Student Submitted: " + studentName + " (" + studentId + ")";
  var htmlBody = '<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border: 2px solid #89110f; border-radius: 16px; overflow: hidden;">'
    + '<div style="background: #89110f; color: #ffffff; padding: 18px 20px;">'
    + '<h2 style="margin: 0; font-size: 18px;">YODDHA ACADEMY INDIA - APPROVAL REQUIRED</h2>'
    + '<p style="margin: 4px 0 0; font-size: 12px; color: #ffe4e6;">New Student Admission / Level Request Submitted</p>'
    + '</div>'
    + '<div style="padding: 20px; color: #1e293b; font-size: 14px; line-height: 1.6;">'
    + '<p>A trainer has submitted a new student entry that requires Master Admin approval to become <strong>Active</strong>:</p>'
    + '<table style="width: 100%; border-collapse: collapse; margin: 14px 0; font-size: 13px;">'
    + '<tr><td style="padding: 6px; color: #64748b;"><strong>Student Name:</strong></td><td style="padding: 6px; font-weight: bold;">' + studentName + '</td></tr>'
    + '<tr><td style="padding: 6px; color: #64748b;"><strong>Student ID:</strong></td><td style="padding: 6px; font-family: monospace; color: #89110f; font-weight: bold;">' + studentId + '</td></tr>'
    + '<tr><td style="padding: 6px; color: #64748b;"><strong>Requested Level:</strong></td><td style="padding: 6px;">' + (level || "Level 1") + '</td></tr>'
    + '<tr><td style="padding: 6px; color: #64748b;"><strong>Submitted By Trainer:</strong></td><td style="padding: 6px; font-weight: bold;">' + (trainerName || trainerId || "Branch Trainer") + '</td></tr>'
    + '<tr><td style="padding: 6px; color: #64748b;"><strong>Branch Location:</strong></td><td style="padding: 6px;">' + (district || "") + (state ? ", " + state : "") + '</td></tr>'
    + '<tr><td style="padding: 6px; color: #64748b;"><strong>Fee / UTR:</strong></td><td style="padding: 6px;">Rs. ' + (feeAmount || 500) + ' (UTR: ' + (utrNumber || "Pending") + ')</td></tr>'
    + '</table>'
    + '<div style="text-align: center; margin-top: 18px;">'
    + '<a href="https://yoddhaacademyindia.github.io/" target="_blank" style="background: #89110f; color: #ffffff; padding: 12px 24px; text-decoration: none; border-radius: 10px; font-weight: bold; display: inline-block;">Open Admin Portal to Approve</a>'
    + '</div></div></div>';
  try {
    MailApp.sendEmail({ to: adminEmail, subject: subject, htmlBody: htmlBody, name: "Yoddha Academy Portal" });
  } catch (e) {}

  sendNtfyMobilePush(
    "yoddha-hq-admin-alerts",
    "Approval Required: " + studentName,
    studentName + " (" + studentId + ") • " + (level || "Level 1") + " • By " + (trainerName || trainerId || "Trainer"),
    "high",
    "bell,martial_arts_uniform",
    "https://yoddhaacademyindia.github.io/?openPage=verification"
  );
}

function sendNtfyMobilePush(topic, title, message, priority, tags, clickUrl) {
  if (!topic) return;
  try {
    UrlFetchApp.fetch("https://ntfy.sh/" + encodeURIComponent(String(topic).trim()), {
      method: "post",
      payload: String(message || ""),
      headers: {
        "Title": String(title || "Yoddha Academy Alert"),
        "Priority": String(priority || "high"),
        "Tags": String(tags || "bell"),
        "Click": String(clickUrl || "https://yoddhaacademyindia.github.io/")
      },
      muteHttpExceptions: true
    });
  } catch (pushErr) {}
}

/**
 * Alerts the assigned Trainer when Master Admin approves & activates their Student
 */
function sendTrainerStudentApprovedEmail(ss, studentId, studentName, level, trainerId, trainerName, actionType) {
  if (!ss || !trainerId) return;
  var trnSheet = ss.getSheetByName("Trainers");
  if (!trnSheet) return;
  var rows = trnSheet.getDataRange().getValues();
  var targetEmail = "";
  var cleanTrnId = String(trainerId).trim().toUpperCase();
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][1] || "").trim().toUpperCase() === cleanTrnId) {
      targetEmail = String(rows[i][7] || "").trim();
      break;
    }
  }
  var isLvl = (actionType === "approveLevelUp");
  var cleanTrnSlug = String(trainerId || "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "");
  if (cleanTrnSlug) {
    sendNtfyMobilePush(
      "yoddha-tr-" + cleanTrnSlug,
      "Student Active: " + studentName,
      studentName + " (" + studentId + ") is now ACTIVE (" + (level || "Level 1") + ") - Approved by Admin HQ.",
      "high",
      "white_check_mark,martial_arts_uniform",
      "https://yoddhaacademyindia.github.io/?openPage=students"
    );
  }

  if (!targetEmail || targetEmail.indexOf("@") === -1) return;

  var subject = "[Student Active] " + studentName + " (" + studentId + ") Approved by Admin HQ";
  var htmlBody = '<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border: 2px solid #059669; border-radius: 16px; overflow: hidden;">'
    + '<div style="background: #059669; color: #ffffff; padding: 18px 20px;">'
    + '<h2 style="margin: 0; font-size: 18px;">STUDENT APPROVED &amp; ACTIVATED</h2>'
    + '<p style="margin: 4px 0 0; font-size: 12px; color: #d1fae5;">Yoddha Academy India • Central HQ Confirmation</p>'
    + '</div>'
    + '<div style="padding: 20px; color: #1e293b; font-size: 14px; line-height: 1.6;">'
    + '<p>Namaskar <strong>' + (trainerName || "Trainer") + '</strong>,</p>'
    + '<p>Your ' + (isLvl ? 'student Level-Up request' : 'newly submitted student') + ' has been <strong>Verified &amp; Approved</strong> by Master Admin HQ and is now <strong>ACTIVE</strong> on your Trainer Panel:</p>'
    + '<div style="background: #ecfdf5; border: 1px solid #a7f3d0; border-radius: 12px; padding: 14px; margin: 14px 0;">'
    + '<p style="margin: 4px 0;"><strong>Student Name:</strong> ' + studentName + '</p>'
    + '<p style="margin: 4px 0;"><strong>Student ID:</strong> <span style="font-family: monospace; font-weight: bold;">' + studentId + '</span></p>'
    + '<p style="margin: 4px 0;"><strong>Active Level:</strong> ' + (level || "Level 1") + '</p>'
    + '<p style="margin: 4px 0;"><strong>Account Status:</strong> <span style="color: #047857; font-weight: bold;">Active &amp; Paid</span></p>'
    + '</div>'
    + '<div style="text-align: center; margin-top: 16px;">'
    + '<a href="https://yoddhaacademyindia.github.io/" target="_blank" style="background: #89110f; color: #ffffff; padding: 12px 24px; text-decoration: none; border-radius: 10px; font-weight: bold; display: inline-block;">Open Trainer Portal</a>'
    + '</div></div></div>';
  try {
    MailApp.sendEmail({ to: targetEmail, subject: subject, htmlBody: htmlBody, name: "Yoddha Academy India" });
  } catch (e) {}
}

// -------------------------------------------------------------------------
// 4. HELPER FUNCTIONS FOR IN-PLACE ROW UPDATES & AUTO SHEET CREATION
// -------------------------------------------------------------------------

/**
 * Searches column (1-based index) for matchVal. If found, updates that entire row,
 * intelligently merging non-empty new values without overwriting existing data.
 */
function updateRowIfExistsOrMerge(sheet, colIndex, matchVal, newRowData) {
  if (!matchVal) return false;
  var data = sheet.getDataRange().getValues();
  var matchStr = String(matchVal).trim().toLowerCase();

  for (var i = 1; i < data.length; i++) {
    var cellStr = String(data[i][colIndex - 1] || "").trim().toLowerCase();
    if (cellStr === matchStr) {
      var existingRow = data[i];
      var mergedRow = [];
      for (var c = 0; c < newRowData.length; c++) {
        var newVal = newRowData[c];
        // If newVal is undefined, null, or empty string, keep existing value
        if ((newVal === undefined || newVal === null || newVal === "") && existingRow[c] !== undefined && existingRow[c] !== "") {
          mergedRow.push(existingRow[c]);
        } else {
          mergedRow.push(newVal !== undefined && newVal !== null ? newVal : "");
        }
      }
      sheet.getRange(i + 1, 1, 1, mergedRow.length).setValues([mergedRow]);
      return true;
    }
  }
  return false;
}

/**
 * Gets an existing sheet tab by name, or creates it with the given header row.
 * If sheet already exists but has fewer columns than headers, automatically expands headers.
 */
function getOrCreateSheet(ss, sheetName, headers) {
  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length)
      .setFontWeight("bold")
      .setBackground("#ea580c")
      .setFontColor("#ffffff");
    sheet.setFrozenRows(1);
  } else {
    var currentCols = sheet.getLastColumn();
    if (currentCols < headers.length) {
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
      sheet.getRange(1, 1, 1, headers.length)
        .setFontWeight("bold")
        .setBackground("#ea580c")
        .setFontColor("#ffffff");
    }
  }
  return sheet;
}


/**
 * 🛠️ 1-CLICK ALL ACADEMY SHEETS INITIALIZER
 * Automatically creates all 10 dedicated tabs with standardized orange headers.
 */
function setupAllAcademySheets() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();

  // 1. Trainers
  getOrCreateSheet(ss, "Trainers", [
    "Timestamp", "Trainer ID", "Full Name", "Position", "Status",
    "Calling Mobile", "WhatsApp Mobile", "Official Email", "State",
    "District", "Branch", "Full Address", "Login PIN / Password",
    "Trainer Photo", "Aadhaar Photo", "Taluka", "Trainer Signature", "Agreement Signed Date"
  ]);

  // 2. Students
  getOrCreateSheet(ss, "Students", [
    "Timestamp", "Student ID", "Student Name", "Date of Birth", "Age",
    "Requested Level", "School Name", "Standard", "School Contact", "School Address",
    "Parent Name", "Parent Mobile", "City / Village", "District", "State",
    "Admission Date", "Trainer ID", "Trainer Name", "Status", "Fee Status",
    "Fee Amount", "UPI UTR Number", "Live Exam Status", "Live AI Camera Score (/50)",
    "Trainer Exam Score (/50)", "Grand Total Score (/100)", "Exam Passed Date",
    "Level Up Pending", "Pending Next Level", "10-Level History & Passed Marks",
    "Student Photo", "Aadhaar Photo"
  ]);

  // 3. Courses
  getOrCreateSheet(ss, "Courses", [
    "Timestamp", "Course ID", "Course Title", "Description", "Video Link", "Thumbnail URL", "Assigned Trainers"
  ]);

  // 4. Fee Structure
  var feeSheet = getOrCreateSheet(ss, "Fee Structure", ["Fee Parameter", "Amount (₹) / Value"]);
  if (feeSheet.getLastRow() <= 1) {
    feeSheet.appendRow(["Level 1", 500]);
    feeSheet.appendRow(["Level 2", 600]);
    feeSheet.appendRow(["Level 3", 700]);
    feeSheet.appendRow(["Level 4", 800]);
    feeSheet.appendRow(["Level 5", 900]);
    feeSheet.appendRow(["Level 6", 1000]);
    feeSheet.appendRow(["Senior 1", 1200]);
    feeSheet.appendRow(["Senior 2", 1400]);
    feeSheet.appendRow(["Senior 3", 1600]);
    feeSheet.appendRow(["Senior 4", 1800]);
    feeSheet.appendRow(["Official UPI ID", "yoddhaacademy5@okicici"]);
  }

  // 5. AcademySettings
  var setSheet = getOrCreateSheet(ss, "AcademySettings", [
    "Setting Key", "Setting Value", "Updated By", "Last Updated"
  ]);
  if (setSheet.getLastRow() <= 1) {
    setSheet.appendRow(["ACADEMY_NAME", "Yoddha Academy India", "Admin", new Date()]);
    setSheet.appendRow(["DIRECTORATE", "Central Directorate of Traditional Martial Arts & Defence", "Admin", new Date()]);
    setSheet.appendRow(["ADMIN_ID", "ADMIN-YODDHA-01", "Admin", new Date()]);
    setSheet.appendRow(["ADMIN_PASSWORD", "@hupare25077", "Admin", new Date()]);
    setSheet.appendRow(["ADMIN_NAME", "Central Headquarters", "Admin", new Date()]);
    setSheet.appendRow(["CONTACT_MOBILE", "7766885311", "Admin", new Date()]);
    setSheet.appendRow(["CONTACT_EMAIL", "yoddhaacademy5@gmail.com", "Admin", new Date()]);
    setSheet.appendRow(["OFFICIAL_UPI", "yoddhaacademy5@okicici", "Admin", new Date()]);
    setSheet.appendRow(["HQ_ADDRESS", "Central Directorate, Kolhapur, Maharashtra", "Admin", new Date()]);
    setSheet.appendRow(["EXAM_MASTER_SWITCH", "OFF", "Admin", new Date()]);
  }

  // 6. Competitions
  getOrCreateSheet(ss, "Competitions", [
    "Timestamp", "Competition ID", "Championship Level", "Title", "Date", "Location", "Categories", "Entry Fee", "Status", "Eligible Scope"
  ]);

  // 7. TournamentEntries
  getOrCreateSheet(ss, "TournamentEntries", [
    "Timestamp", "Competition ID", "Tournament Title", "Championship Level",
    "Student ID", "Student Name", "Event Discipline", "Gender",
    "Fee Status", "Fee Amount (Rs)", "UTR Number", "Payment Mode", "Trainer Name"
  ]);

  // 8. ExamResults
  getOrCreateSheet(ss, "ExamResults", [
    "Timestamp", "Exam Reference ID", "Student ID", "Student Name", "Akhada / Branch",
    "District", "State", "Belt Level", "AI Camera Score (/50)", "Trainer Score (/50)",
    "Grand Total (/100)", "Grade", "Exam Date", "Trainer / Ustad Name", "Status"
  ]);

  // 9. LevelUpApplications
  getOrCreateSheet(ss, "LevelUpApplications", [
    "Timestamp", "Student ID", "Student Name", "Promoted From Level", "Promoted To Level",
    "Fee Amount (₹)", "UPI UTR Number", "Application Status", "Approval Date"
  ]);

  // 10. StudentSportsRecords
  getOrCreateSheet(ss, "StudentSportsRecords", [
    "Timestamp", "Student ID", "Student Name", "Tournament Title", "Event Date",
    "Discipline / Category", "Medal / Achievement", "Certificate Number"
  ]);

  // 11. Notices
  getOrCreateSheet(ss, "Notices", [
    "Timestamp", "Notice ID", "Notice Title", "Notice Message", "Assigned Trainers", "Created At", "Updated At"
  ]);

  // 12. TrainerAttendance (Private Trainer Class Attendance Tracker)
  getOrCreateSheet(ss, "TrainerAttendance", [
    "Timestamp", "Record Key", "Trainer ID", "Student ID", "Level Num", "Present Count", "Session Keys JSON", "Last Date", "Last Time"
  ]);

  return { status: "success", message: "All 12 Academy Master Sheets initialized successfully with orange headers!" };
}
