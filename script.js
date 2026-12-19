/* ===== YOUR DATA: edit these lists to customise the site ===== */
const skills = {
  "Programming Languages": [["C",40],["Python",50],["Java",30],["JavaScript",40]],
  "Web Development": [["HTML",70],["CSS",60],["JavaScript",40]],
  "CS Fundamentals": [["Data Structures & Algorithms",25],["OOP",30],["DBMS",25],["Computer Networks",20],["Operating Systems",20]],
  "Tools & Platforms": [["Git & GitHub",40],["VS Code",70],["MySQL",25],["Linux basics",30]]
};
const achievements = [
  ["Academic","SAMPLE: Subject topper","Replace with a real academic award.","2026-27"],
  ["Programming","SAMPLE: HackerRank problems solved","Write how many you solved.","2026"],
  ["Projects","SAMPLE: Portfolio website","Built with HTML, CSS and JavaScript.","2026"],
  ["Technical Events","SAMPLE: Hackathon participation","Describe your team and project.","2026"],
  ["Learning","SAMPLE: Online course completed","Name the course (e.g. NPTEL).","2026"],
  ["Leadership","SAMPLE: Peer-learning session","Describe what you taught.","2026"]
];
const projects = [
  ["Periyar Sakshi","Live deployed web project.","HTML, CSS, JavaScript","#","https://6ab4e7e7fc4bf129dfd7ee46--periyar-sakshi.netlify.app/","proj-periyar-sakshi"],
  ["Periyar Sakshi (Admin)","Admin portal for managing Periyar Sakshi.","HTML, CSS, JavaScript","#","https://periyar-sakshi-admin.netlify.app/","proj-periyar-sakshi-admin"],
  ["K-Parcel","Parcel service web app for KSRTC.","Web App","#","https://k-parcel-190926.netlify.app/","proj-k-parcel"],
  ["Personal Portfolio Website","This website.","HTML, CSS, JavaScript","#","#"],
  ["Simple Calculator","Basic arithmetic calculator.","HTML, CSS, JavaScript","#","#"],
  ["Student Record Manager","Add, search and delete student records.","Python","#","#"],
  ["To-Do List App","Add and complete daily tasks.","JavaScript","#","#"],
  ["Library Management System","Track books and members.","Python, MySQL","#","#"],
  ["Number Guessing Game","Guess the secret number.","Python","#","#"],
  ["Tic-Tac-Toe","Two-player browser game.","HTML, CSS, JavaScript","#","#"]
];
const certs = [
  ["SAMPLE: Programming certificate","Organisation","Date"],
  ["SAMPLE: Python certificate","Organisation","Date"],
  ["SAMPLE: Web development certificate","Organisation","Date"],
  ["SAMPLE: Database certificate","Organisation","Date"],
  ["SAMPLE: Workshop certificate","Organisation","Date"],
  ["SAMPLE: Online course completion","Organisation","Date"]
];

const DEFAULT_PORTRAIT_HEX = [
"97101111111111111111111111111111111111111111111111111111111111122222222222222222",
"88101111111111111111111111111111111111111111101111111111111111111111112111111111",
"78101111111111111111111111111011100110111100000000111111111111111111111111111111",
"78010111111111111111111000000000000000000000000100000111111111111111111111111111",
"84013011111111111111110000000000010010001000111011100001111111111111111111111111",
"76001011111111111111001000010000000001001000010001000001111111111111111111111211",
"77000111011111111100000000001000000000000000000000200000011111111112112111112222",
"67000111111111111100000000000001000000001000000000000000001111122122222222222222",
"77000111111110111000000010000000011000100000000010110000001111122222222222222222",
"86000111111001111000000000000000011111011122200000101000000121122222222222222222",
"82000111111111011000000001121123355456554443332000100000000121122222222222222222",
"54000111111111100000000013344555666666555554433210000000000221122222222222222222",
"63000111111111010000000134455555656566555544443211000000000221122222222222222222",
"71001111111111110000001233455566666787765545543211100000001222122223222111111111",
"14001111113150110000001223456676779854433334434432110000002221122333332221111111",
"10001111124341111100001233456778775111246713234433200000002221133322222222222222",
"10001111222111111111100110110246726442232323455543300013652221134422222222222222",
"1000111347621111111111013443331154555248343356565431001563622214effbe92222222222",
"10001123343111111111111121701833654543446767466654320024736221133433322222222222",
"10001334532111111111212221223314665555555664987654410167432221123322222222222222",
"10001445542111111111111133443325765325642578877554321144642221132322222222222222",
"11023443321111111111111034444236a7777488777776555332113622222111132222233333cc33",
"20023432321111111111111123345463536546778767765544311111222221002522222222223332",
"20011212111111111111111113345540130111145766654343221112222222001322222222222222",
"20011211111111111111111112344103346533235565644222211112222222001322222222222122",
"21011111111111111111111110231232234444356655543322111112222222000322222223232133",
"21011111111111111111111111122332455454666655433211112212222222100322222223332123",
"10011111111111111111111111102333431245554313322110123212222222100322222233332123",
"21011111111111111111111111110212332334434221121111333222222222100232222233333110",
"10011111111111111111111111111101223313322110100245433321222222000233322333332121",
"10011101111111111111111111111110121121211010024554443324ab6322100222322333432121",
"2001110111111111111111113aaaaaa62110111110244449bccccdccb9ab99891223322222210021",
"10011111111215a9aaaaabbbbaabbbbabbb323333abccccddcdcbbabbabaabbbbccccccbba521121",
"1011121179baabbaabbbbbbbbbaaba9bccdddccbcccbaaabcbbbabbaabbbcdbdbddddbddcccb9122",
"10117aaabaabbbbabbaabbbbbbbba9abbcdccbbbbabbccccbbbccbbacbcd9dddcddeddddddcddcb2",
"118baabbbbbbbbbbabbbcbbbbbcbbbcdddcdaadcabccccbacbccbacccdbdeddcedddddcddddcbbcc",
"1abaaaaababbbbbbbbbbbbbbcbbbcabaaabcdcbcbdcbbacddccbbbccdbddddddddddddddddcccccc",
"9bbabaabbbbbabbbbbbccbcbcccbb8bbcccbbccbcbbbcccbcbdcbcddddddeeeddddddddddddcccca",
"ababc9abbbbbbccccccbbbccccbba9bbcbcbcccbcbabccccaccccccddbdeddcddccddddddcdcccbb",
"9baba9bbbbbbbbccbcbbcbbcccabbcdcdbbcdbcbabcdcccaccddddbccddddbdddddcccddcddcccba"
];

const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

/* ---- Matrix 0/1 background rain ---- */
const matrixCanvas = $("#matrixBg");
if (matrixCanvas && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const ctx = matrixCanvas.getContext("2d");
  let cols = 0, drops = [];
  function resizeMatrix() {
    matrixCanvas.width = innerWidth;
    matrixCanvas.height = innerHeight;
    cols = Math.max(10, Math.floor(innerWidth / 18));
    drops = Array(cols).fill(1);
  }
  resizeMatrix();
  addEventListener("resize", resizeMatrix, { passive: true });
  setInterval(() => {
    ctx.fillStyle = document.documentElement.dataset.theme === "light"
      ? "rgba(237, 247, 239, 0.12)"
      : "rgba(0, 0, 0, 0.12)";
    ctx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);
    ctx.fillStyle = document.documentElement.dataset.theme === "light" ? "#007A1F" : "#00FF41";
    ctx.font = "15px monospace";
    for (let i = 0; i < drops.length; i++) {
      const ch = Math.random() > 0.5 ? "1" : "0";
      ctx.fillText(ch, i * 18, drops[i] * 18);
      if (drops[i] * 18 > matrixCanvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
  }, 55);
}

/* ---- Debug gate & Secret Portal (Scrambled each load) ---- */
const debugGate = $("#debugGate");
const gateBox = $("#gateBox");
const portalScreen = $("#portalScreen");
const portalType = $("#portalType");
const portalHint = $("#portalHint");
let portalEntered = false;

const DEBUG_CHALLENGES = [
  {
    hint: "Hint: Look at line 2 — something is missing at the end of the string.",
    code: 'function openPortal() {\n  const key = "HARI_01;\n  return key;\n}\nopenPortal();'
  },
  {
    hint: "Hint: Look at the last line — a closing parenthesis is missing.",
    code: 'function openPortal(key) {\n  return key;\n}\nopenPortal("MATRIX_01";'
  },
  {
    hint: "Hint: The function is missing its closing curly brace `}`.",
    code: 'function openPortal() {\n  const key = "SECRET_01";\n  return key;\n\nopenPortal();'
  },
  {
    hint: "Hint: Check the keyword spelling on line 1.",
    code: 'funtion openPortal() {\n  const key = "ACCESS_01";\n  return key;\n}\nopenPortal();'
  },
  {
    hint: "Hint: The quotes around the string on line 2 do not match.",
    code: 'function openPortal() {\n  const key = \'NODE_01";\n  return key;\n}\nopenPortal();'
  },
  {
    hint: "Hint: Line 3 forgot to return the key.",
    code: 'function openPortal() {\n  const key = "PORTAL_01";\n  key;\n}\nopenPortal();'
  }
];

let lastChallengeIdx = -1;
try { lastChallengeIdx = Number(sessionStorage.getItem("last_debug_idx")); } catch {}
function loadRandomChallenge() {
  let idx = Math.floor(Math.random() * DEBUG_CHALLENGES.length);
  if (DEBUG_CHALLENGES.length > 1 && idx === lastChallengeIdx) {
    idx = (idx + 1 + Math.floor(Math.random() * (DEBUG_CHALLENGES.length - 1))) % DEBUG_CHALLENGES.length;
  }
  lastChallengeIdx = idx;
  try { sessionStorage.setItem("last_debug_idx", String(idx)); } catch {}
  const ch = DEBUG_CHALLENGES[idx];
  const codeEl = $("#debugCode");
  const hintEl = $("#gateHint");
  const errEl = $("#debugErr");
  if (codeEl) codeEl.value = ch.code;
  if (hintEl) hintEl.textContent = ch.hint;
  if (errEl) errEl.textContent = "";
}
loadRandomChallenge();
const scrambleBtn = $("#scrambleBtn");
if (scrambleBtn) scrambleBtn.addEventListener("click", loadRandomChallenge);

let showcaseTimer = null;
function openShowcasePopup() {
  const pop = $("#showcasePopup");
  const pEl = $("#popupProjects");
  const cEl = $("#popupCerts");
  if (!pop || !pEl || !cEl) return;
  pEl.innerHTML = projects.slice(0, 4).map(p => {
    const live = p[4] && p[4] !== "#" ? `<a class="btn" href="${esc(p[4])}" target="_blank" rel="noopener">Live</a>` : "";
    const git = p[3] && p[3] !== "#" ? `<a class="btn ghost" href="${esc(p[3])}" target="_blank" rel="noopener">GitHub</a>` : "";
    return `<div class="popup-item"><b>${esc(p[0])}</b><small>${esc(p[1])}</small>${(live || git) ? `<div class="btns">${live}${git}</div>` : ""}</div>`;
  }).join("");
  cEl.innerHTML = certs.slice(0, 4).map((c, i) => {
    const key = certImgKey(c, i);
    const thumb = savedImgs[key] ? `<img src="${savedImgs[key]}" alt="${esc(c[0])}">` : "";
    return `<div class="popup-item">${thumb}<b>${esc(c[0])}</b><small>${esc(c[1])} &middot; ${esc(c[2])}</small></div>`;
  }).join("");
  pop.classList.add("open");
}

function enterCV() {
  if (portalEntered) return;
  portalEntered = true;
  debugGate.classList.add("hidden");
  const term = $("#terminalWindow");
  if (term) requestAnimationFrame(() => term.classList.add("console-open"));
  setTimeout(() => { debugGate.style.display = "none"; }, 450);
  startScrollTyping();
  clearTimeout(showcaseTimer);
  showcaseTimer = setTimeout(openShowcasePopup, 60000);
}

const DECODE_CHARS = "01@#$%&*!?/<>[]=+";

function decodePortalMsg(msg) {
  let frame = 0;
  const totalFrames = msg.length * 4 + 10;
  function step() {
    let out = "";
    const resolved = Math.floor(frame / 4);
    for (let i = 0; i < msg.length; i++) {
      const ch = msg[i];
      if (ch === " ") out += " ";
      else if (i < resolved) out += ch;
      else if (i < resolved + 6) out += DECODE_CHARS[Math.floor(Math.random() * DECODE_CHARS.length)];
      else out += "";
    }
    portalType.textContent = out;
    frame++;
    if (frame <= totalFrames) {
      setTimeout(step, 58);
    } else {
      portalType.textContent = msg;
      portalHint.hidden = false;
      setTimeout(enterCV, 1600);
    }
  }
  step();
}

function openPortal() {
  gateBox.style.display = "none";
  portalScreen.classList.add("open");
  decodePortalMsg("HII WELCOME TO SECRET FOLDER");
  portalScreen.addEventListener("click", enterCV);
  addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") enterCV();
  }, { once: true });
}

$("#runDebugBtn").addEventListener("click", () => {
  const code = $("#debugCode").value;
  try {
    const fn = new Function(code + "\nreturn typeof openPortal === 'function' ? openPortal() : true;");
    const res = fn();
    if (!res) throw new Error("openPortal() returned empty. Fix the code to return a key.");
    $("#debugErr").textContent = "";
    openPortal();
  } catch (err) {
    $("#debugErr").textContent = err.name + ": " + err.message + " — Fix it to unlock!";
  }
});

/* ---- Binary 0/1 Portrait & Image persistence ---- */
const IMG_KEY = "portfolio_imgs";
let savedImgs = {};
try { savedImgs = JSON.parse(localStorage.getItem(IMG_KEY) || "{}"); } catch {}
let activeSlot = null;

function renderBinaryPortrait(hexRows) {
  const cv = $("#binaryCanvas");
  if (!cv || !Array.isArray(hexRows) || !hexRows.length) return;
  const cx = cv.getContext("2d");
  const W = cv.width, H = cv.height;
  const rows = hexRows.length;
  const cols = hexRows[0].length;
  const cw = W / cols;
  const ch = H / rows;
  cx.fillStyle = "#000000";
  cx.fillRect(0, 0, W, H);
  cx.font = `bold ${Math.ceil(ch * 0.96)}px "JetBrains Mono", monospace`;
  cx.textAlign = "center";
  cx.textBaseline = "middle";
  for (let y = 0; y < rows; y++) {
    const row = hexRows[y];
    for (let x = 0; x < cols; x++) {
      const lv = parseInt(row[x], 16) / 15;
      const bit = lv >= 0.3 ? "1" : "0";
      const alpha = Math.max(0.08, Math.min(1, lv * 1.15));
      const g = Math.round(90 + lv * 165);
      const rb = Math.round(Math.max(0, lv - 0.65) * 200);
      cx.fillStyle = `rgba(${rb}, ${g}, ${rb}, ${alpha.toFixed(2)})`;
      cx.fillText(bit, (x + 0.5) * cw, (y + 0.5) * ch);
    }
  }
}

function imageToBinaryHex(dataUrl, cb) {
  const img = new Image();
  img.onload = () => {
    const cols = 80, rows = 40;
    const c = document.createElement("canvas");
    c.width = cols; c.height = rows;
    const cx = c.getContext("2d");
    cx.drawImage(img, 0, 0, cols, rows);
    const data = cx.getImageData(0, 0, cols, rows).data;
    const hexRows = [];
    for (let y = 0; y < rows; y++) {
      let row = "";
      for (let x = 0; x < cols; x++) {
        const i = (y * cols + x) * 4;
        const lum = Math.min(15, Math.max(0, Math.round((0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) * 15 / 255)));
        row += lum.toString(16);
      }
      hexRows.push(row);
    }
    cb(hexRows);
  };
  img.src = dataUrl;
}

function applySavedImages() {
  renderBinaryPortrait(Array.isArray(savedImgs.profileHex) ? savedImgs.profileHex : DEFAULT_PORTRAIT_HEX);
  const realEl = $("#profileImg");
  if (realEl && savedImgs.profile) {
    realEl.src = savedImgs.profile;
  }
  document.querySelectorAll(".proof[data-img]").forEach(el => {
    const src = savedImgs[el.dataset.img];
    if (src) {
      el.classList.add("has-img");
      el.innerHTML = `<img src="${src}" alt="Uploaded preview">`;
    }
  });
}

function openImgPicker(slot) {
  if (!document.body.classList.contains("owner-mode")) return;
  activeSlot = slot;
  $("#imgPicker").value = "";
  $("#imgPicker").click();
}

function compressImage(dataUrl, cb, maxW = 900, quality = 0.72) {
  const img = new Image();
  img.onload = () => {
    const scale = Math.min(1, maxW / img.width);
    const w = Math.max(1, Math.round(img.width * scale));
    const h = Math.max(1, Math.round(img.height * scale));
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    c.getContext("2d").drawImage(img, 0, 0, w, h);
    cb(c.toDataURL("image/jpeg", quality));
  };
  img.src = dataUrl;
}

function saveImgsSafe(statusEl) {
  try {
    localStorage.setItem(IMG_KEY, JSON.stringify(savedImgs));
    return true;
  } catch (err) {
    if (statusEl) statusEl.textContent = "Storage full! Try a smaller image or delete old certificates.";
    else alert("Browser storage is full! Try a smaller image.");
    return false;
  }
}

$("#imgPicker").addEventListener("change", e => {
  const file = e.target.files[0];
  if (!file || !activeSlot) return;
  const reader = new FileReader();
  reader.onload = () => {
    if (activeSlot === "profile") {
      compressImage(reader.result, compressed => {
        savedImgs.profile = compressed;
        imageToBinaryHex(reader.result, hexRows => {
          savedImgs.profileHex = hexRows;
          saveImgsSafe();
          applySavedImages();
        });
      });
    } else {
      compressImage(reader.result, compressed => {
        savedImgs[activeSlot] = compressed;
        saveImgsSafe();
        applySavedImages();
        if (typeof drawCerts === "function") drawCerts();
      });
    }
  };
  reader.readAsDataURL(file);
});

$("#photoBox").addEventListener("pointerenter", () => {
  $("#photoBox").classList.add("reveal-pic");
  const realEl = $("#profileImg"), cvEl = $("#binaryCanvas");
  if (realEl) realEl.style.opacity = "1";
  if (cvEl) cvEl.style.opacity = "0";
});
$("#photoBox").addEventListener("pointerleave", () => {
  $("#photoBox").classList.remove("reveal-pic");
  const realEl = $("#profileImg"), cvEl = $("#binaryCanvas");
  if (realEl) realEl.style.opacity = "0";
  if (cvEl) cvEl.style.opacity = "1";
});
$("#photoBox").addEventListener("click", () => openImgPicker("profile"));
$("#photoBox").addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openImgPicker("profile"); }
});
document.addEventListener("click", e => {
  const proof = e.target.closest(".proof[data-img]");
  if (proof) openImgPicker(proof.dataset.img);
});

/* ---- Skills (Owner-only add/delete + persistence) ---- */
const SKILL_KEY = "portfolio_skills";
try {
  const savedSkills = JSON.parse(localStorage.getItem(SKILL_KEY) || "null");
  if (savedSkills && typeof savedSkills === "object") Object.assign(skills, savedSkills);
} catch {}

function saveSkills() {
  try { localStorage.setItem(SKILL_KEY, JSON.stringify(skills)); } catch {}
}

function drawSkills() {
  $("#skillBox").innerHTML = Object.entries(skills).map(([g, list]) =>
    `<div class="skillgroup"><h3>${g}</h3>` + list.map((s, i) =>
      `<span class="chip">${esc(s[0])}<span class="bar"><i style="width:${s[1]}%"></i></span><button data-g="${esc(g)}" data-i="${i}" aria-label="Remove ${esc(s[0])}">&times;</button></span>`).join("") + `</div>`).join("");
}
$("#skillBox").addEventListener("click", e => {
  if (!document.body.classList.contains("owner-mode")) return;
  if (e.target.dataset.g) {
    skills[e.target.dataset.g].splice(e.target.dataset.i, 1);
    saveSkills();
    drawSkills();
  }
});
$("#addSkillBtn").addEventListener("click", () => {
  if (!document.body.classList.contains("owner-mode")) return;
  const cat = $("#skillCat").value;
  const name = $("#skillName").value.trim();
  const lvl = Math.min(100, Math.max(1, parseInt($("#skillLevel").value, 10) || 50));
  if (!name) return;
  if (!skills[cat]) skills[cat] = [];
  skills[cat].push([name, lvl]);
  $("#skillName").value = "";
  saveSkills();
  drawSkills();
});

/* ---- Achievements with category filter ---- */
const cats = ["All", ...new Set(achievements.map(a => a[0]))];
$("#filters").innerHTML = cats.map((c, i) => `<button class="${i ? "" : "on"}">${c}</button>`).join("");
function drawAch(cat) {
  const isOwner = document.body.classList.contains("owner-mode");
  $("#achGrid").innerHTML = achievements.map((a, i) => [a, i]).filter(([a]) => cat === "All" || a[0] === cat).map(([a, i]) =>
    `<article class="card"><span class="tag">${a[0]}</span><h3>${esc(a[1])}</h3><p>${esc(a[2])}</p><div class="proof" data-img="ach-${i}">${isOwner ? "Click to add/change proof image" : "Proof image"}</div><p class="sample">${a[3]} &middot; <a href="#">Link</a></p></article>`).join("");
  applySavedImages();
}
$("#filters").addEventListener("click", e => {
  if (e.target.tagName !== "BUTTON") return;
  document.querySelectorAll("#filters button").forEach(b => b.classList.remove("on"));
  e.target.classList.add("on"); drawAch(e.target.textContent);
});

/* ---- Projects (Owner-only add/edit/delete + persistence) ---- */
const PROJ_KEY = "portfolio_projects";
try {
  const savedProjs = JSON.parse(localStorage.getItem(PROJ_KEY) || "null");
  if (Array.isArray(savedProjs)) { projects.length = 0; projects.push(...savedProjs); }
} catch {}
function saveProjs() {
  try { localStorage.setItem(PROJ_KEY, JSON.stringify(projects)); } catch {}
}
let editingProjIdx = null;

function drawProjects() {
  const isOwner = document.body.classList.contains("owner-mode");
  $("#projGrid").innerHTML = projects.map((p, i) => {
    const pid = p[5] || `proj-${i}`;
    return `<article class="card">
      <div class="proof" data-img="${esc(pid)}">${isOwner ? "Click to add/change preview image" : "Preview image"}</div>
      <h3>${esc(p[0])}</h3>
      <p>${esc(p[1])}</p>
      <p class="sample">${esc(p[2])}</p>
      <div class="btns">
        <a class="btn ghost" href="${esc(p[3] || "#")}" target="_blank" rel="noopener">GitHub</a>
        <a class="btn" href="${esc(p[4] || "#")}" target="_blank" rel="noopener">Live Demo</a>
        <button class="btn ghost owner-only" type="button" data-edit-proj="${i}">Edit</button>
        <button class="btn ghost owner-only" type="button" data-del-proj="${i}">Delete</button>
      </div>
    </article>`;
  }).join("");
  applySavedImages();
}

function resetProjForm() {
  editingProjIdx = null;
  $("#projTitle").value = "";
  $("#projDesc").value = "";
  $("#projTech").value = "";
  $("#projGit").value = "";
  $("#projDemo").value = "";
  $("#addProjBtn").textContent = "Add Project";
  $("#cancelProjBtn").hidden = true;
}

$("#projGrid").addEventListener("click", e => {
  if (e.target.dataset.editProj !== undefined) {
    if (!document.body.classList.contains("owner-mode")) return;
    const i = Number(e.target.dataset.editProj);
    const p = projects[i];
    editingProjIdx = i;
    $("#projTitle").value = p[0] || "";
    $("#projDesc").value = p[1] || "";
    $("#projTech").value = p[2] || "";
    $("#projGit").value = p[3] || "";
    $("#projDemo").value = p[4] || "";
    $("#addProjBtn").textContent = "Update Project";
    $("#cancelProjBtn").hidden = false;
    $("#ownerProjForm").scrollIntoView({ behavior: "smooth", block: "center" });
    $("#projTitle").focus();
    return;
  }
  if (e.target.dataset.delProj !== undefined) {
    if (!document.body.classList.contains("owner-mode")) return;
    projects.splice(Number(e.target.dataset.delProj), 1);
    saveProjs();
    drawProjects();
    $("#projStatus").textContent = "Project deleted.";
  }
});

$("#addProjBtn").addEventListener("click", () => {
  if (!document.body.classList.contains("owner-mode")) return;
  const title = $("#projTitle").value.trim();
  const desc = $("#projDesc").value.trim() || "Project description.";
  const tech = $("#projTech").value.trim() || "Tech stack";
  const git = $("#projGit").value.trim() || "#";
  const demo = $("#projDemo").value.trim() || "#";
  if (!title) { $("#projStatus").textContent = "Enter a project title."; return; }
  if (editingProjIdx !== null) {
    const oldId = projects[editingProjIdx][5] || `proj-${editingProjIdx}`;
    projects[editingProjIdx] = [title, desc, tech, git, demo, oldId];
    $("#projStatus").textContent = "Project updated!";
  } else {
    projects.push([title, desc, tech, git, demo, "proj-" + Date.now()]);
    $("#projStatus").textContent = "Project added!";
  }
  saveProjs();
  resetProjForm();
  drawProjects();
});

$("#cancelProjBtn").addEventListener("click", resetProjForm);
drawProjects();

/* ---- Certificates (Owner-only add/delete + thumbnail + persistence) ---- */
const CERT_KEY = "portfolio_certs";
try {
  const savedCerts = JSON.parse(localStorage.getItem(CERT_KEY) || "null");
  if (Array.isArray(savedCerts)) { certs.length = 0; certs.push(...savedCerts); }
} catch {}
function saveCerts() {
  try { localStorage.setItem(CERT_KEY, JSON.stringify(certs)); } catch {}
}

function certImgKey(c, i) {
  return c[3] || `cert-${i}`;
}

function drawCerts() {
  const isOwner = document.body.classList.contains("owner-mode");
  $("#certGrid").innerHTML = certs.map((c, i) => {
    const key = certImgKey(c, i);
    const hasImg = Boolean(savedImgs[key]);
    return `<article class="card">
      <div class="proof ${hasImg ? "has-img" : ""}" data-img="${esc(key)}">${hasImg ? `<img src="${savedImgs[key]}" alt="${esc(c[0])}">` : (isOwner ? "Click to add/change certificate image" : "Certificate image")}</div>
      <h3>${esc(c[0])}</h3>
      <p class="muted">${esc(c[1])} &middot; ${esc(c[2])}</p>
      <div class="btns">
        <button class="btn ghost" type="button" data-c="${i}">View Certificate</button>
        <button class="btn ghost owner-only" type="button" data-del-cert="${i}">Delete</button>
      </div>
    </article>`;
  }).join("");
}
drawCerts();

$("#certGrid").addEventListener("click", e => {
  if (e.target.dataset.delCert !== undefined) {
    if (!document.body.classList.contains("owner-mode")) return;
    const i = Number(e.target.dataset.delCert);
    const key = certImgKey(certs[i], i);
    certs.splice(i, 1);
    delete savedImgs[key];
    saveCerts();
    saveImgsSafe();
    drawCerts();
    $("#certStatus").textContent = "Certificate deleted.";
    return;
  }
  if (e.target.dataset.c !== undefined) {
    const idx = Number(e.target.dataset.c);
    const c = certs[idx];
    const key = certImgKey(c, idx);
    const isOwner = document.body.classList.contains("owner-mode");
    $("#mTitle").textContent = c[0];
    const mp = $("#mProof");
    mp.dataset.img = key;
    mp.classList.remove("has-img");
    mp.textContent = isOwner ? "Click to add/change certificate image" : "Certificate image";
    applySavedImages();
    $("#modal").classList.add("open");
  }
});
$("#addCertBtn").addEventListener("click", () => {
  if (!document.body.classList.contains("owner-mode")) return;
  const title = $("#certTitle").value.trim();
  const org = $("#certOrg").value.trim() || "Organisation";
  const date = $("#certDate").value.trim() || "2026";
  if (!title) { $("#certStatus").textContent = "Enter a certificate title."; return; }
  const id = "cert-" + Date.now();
  const fileInput = $("#certImgInput");
  const file = fileInput && fileInput.files ? fileInput.files[0] : null;
  const finalize = () => {
    certs.push([title, org, date, id]);
    saveCerts();
    drawCerts();
    $("#certTitle").value = "";
    $("#certOrg").value = "";
    $("#certDate").value = "";
    if (fileInput) fileInput.value = "";
    $("#certStatus").textContent = `Added "${title}"!`;
  };
  if (file) {
    const reader = new FileReader();
    reader.onload = () => {
      compressImage(reader.result, compressed => {
        savedImgs[id] = compressed;
        saveImgsSafe($("#certStatus"));
        finalize();
      });
    };
    reader.readAsDataURL(file);
  } else {
    finalize();
  }
});
$("#mClose").onclick = () => $("#modal").classList.remove("open");
$("#modal").onclick = e => { if (e.target.id === "modal") e.target.classList.remove("open"); };
const scClose = $("#showcaseClose");
const scX = $("#showcaseX");
const scPop = $("#showcasePopup");
if (scPop) {
  const hideShowcase = () => scPop.classList.remove("open");
  if (scClose) scClose.onclick = hideShowcase;
  if (scX) scX.onclick = hideShowcase;
  scPop.onclick = e => { if (e.target.id === "showcasePopup") hideShowcase(); };
  addEventListener("keydown", e => { if (e.key === "Escape") hideShowcase(); });
}

drawSkills(); drawAch("All"); applySavedImages();

/* ---- Hamburger menu & Theme ---- */
$("#burger").onclick = () => $("#menu").classList.toggle("open");
$("#menu").onclick = e => { if (e.target.tagName === "A") $("#menu").classList.remove("open"); };
$("#theme").onclick = () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
};

/* ---- Active nav link & back to top ---- */
const links = document.querySelectorAll("nav a");
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("section[id]").forEach(s => spy.observe(s));

addEventListener("scroll", () => {
  $("#top").classList.toggle("show", scrollY > 500);
}, { passive: true });
$("#top").onclick = () => scrollTo({ top: 0 });

/* ---- Scroll every letter type on ---- */
const typeTimers = new WeakMap();
function finishAllTyping() {
  document.querySelectorAll("[data-type]").forEach(el => {
    clearTimeout(typeTimers.get(el));
    if (el.dataset.fullText !== undefined) el.textContent = el.dataset.fullText;
    el.dataset.typedDone = "1";
  });
}

function startScrollTyping() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const targets = document.querySelectorAll("[data-type]");
  targets.forEach(el => {
    if (el.dataset.fullText === undefined) el.dataset.fullText = el.textContent;
  });
  const typer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      typer.unobserve(el);
      if (el.dataset.typedDone || document.body.classList.contains("owner-mode")) return;
      const full = el.dataset.fullText || "";
      let resolved = 0;
      const stride = full.length > 180 ? 2 : 1;
      const speed = full.length > 100 ? 45 : 65;
      const scrambleSpan = 6;
      function tick() {
        if (document.body.classList.contains("owner-mode")) {
          el.textContent = full;
          el.dataset.typedDone = "1";
          return;
        }
        let out = full.slice(0, resolved);
        const end = Math.min(full.length, resolved + scrambleSpan);
        for (let k = resolved; k < end; k++) {
          out += full[k] === " " ? " " : DECODE_CHARS[Math.floor(Math.random() * DECODE_CHARS.length)];
        }
        el.textContent = out;
        if (resolved < full.length) {
          resolved = Math.min(full.length, resolved + stride);
          typeTimers.set(el, setTimeout(tick, speed));
        } else {
          el.textContent = full;
          el.dataset.typedDone = "1";
        }
      }
      tick();
    });
  }, { threshold: 0.05 });
  targets.forEach(el => typer.observe(el));
}

/* ---- Form validation & mailto send ---- */
$("#form").addEventListener("submit", e => {
  e.preventDefault();
  const rules = [["#fname", v => v.trim().length > 1, "Enter your name."],
    ["#femail", v => /^\S+@\S+\.\S+$/.test(v), "Enter a valid email."],
    ["#fsub", v => v.trim().length > 2, "Enter a subject."],
    ["#fmsg", v => v.trim().length > 9, "Message needs 10+ characters."]];
  let ok = true;
  rules.forEach(([id, test, msg]) => {
    const f = $(id), good = test(f.value);
    f.nextElementSibling.textContent = good ? "" : msg; ok = ok && good;
  });
  if (!ok) {
    $("#status").textContent = "";
    return;
  }
  const name = $("#fname").value.trim();
  const email = $("#femail").value.trim();
  const subject = $("#fsub").value.trim();
  const message = $("#fmsg").value.trim();
  const body = `From: ${name} (${email})\n\n${message}`;
  const mailtoUrl = `mailto:b.harisankar1705@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = mailtoUrl;
  $("#status").textContent = "Opening your email client to send your message to b.harisankar1705@gmail.com...";
});

/* ---- Owner-only rewrite mode (PIN gated) ---- */
const OWNER_PIN = "1705";
const EDIT_KEY = "portfolio_edits";
const editNodes = document.querySelectorAll(
  "#home .type-eyebrow, #home .hero-text > .muted, #home .intro, #about .card h3, #about .card p, #activities .timeline b, #activities .timeline span, #activities .timeline p"
);
let savedEdits = {};
try { savedEdits = JSON.parse(localStorage.getItem(EDIT_KEY) || "{}"); } catch {}

editNodes.forEach((el, i) => {
  const key = "e" + i;
  el.dataset.edit = key;
  if (savedEdits[key] !== undefined) {
    el.textContent = savedEdits[key];
    el.dataset.fullText = savedEdits[key];
  }
});

function setOwnerMode(on) {
  if (on) finishAllTyping();
  document.body.classList.toggle("owner-mode", on);
  $("#ownerBar").hidden = !on;
  editNodes.forEach(el => { el.contentEditable = on ? "true" : "false"; });
  drawProjects();
  drawCerts();
  drawAch(document.querySelector("#filters button.on")?.textContent || "All");
}

function unlockOwner() {
  if (document.body.classList.contains("owner-mode")) return;
  const pin = prompt("Enter Owner PIN to edit/rewrite:");
  if (pin === null) return;
  if (pin === OWNER_PIN) {
    setOwnerMode(true);
  } else {
    alert("Incorrect PIN.");
  }
}

$("#ownerBtn").addEventListener("click", unlockOwner);
addEventListener("keydown", e => {
  if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "e") {
    e.preventDefault();
    unlockOwner();
  }
});

$("#saveEdits").addEventListener("click", () => {
  const data = {};
  editNodes.forEach(el => {
    data[el.dataset.edit] = el.textContent;
    el.dataset.fullText = el.textContent;
  });
  try { localStorage.setItem(EDIT_KEY, JSON.stringify(data)); } catch {}
  const btn = $("#saveEdits");
  btn.textContent = "Saved!";
  setTimeout(() => { btn.textContent = "Save"; }, 1400);
});

$("#resetEdits").addEventListener("click", () => {
  if (!confirm("Reset all rewritten text, projects, skills, and certificates back to original?")) return;
  localStorage.removeItem(EDIT_KEY);
  localStorage.removeItem(SKILL_KEY);
  localStorage.removeItem(PROJ_KEY);
  localStorage.removeItem(CERT_KEY);
  localStorage.removeItem(IMG_KEY);
  location.reload();
});

$("#lockOwner").addEventListener("click", () => setOwnerMode(false));

/* ---- Live GitHub API Feed ---- */
const GH_USER = "harisankar1705";
async function loadGitHub() {
  const profEl = $("#ghProfile");
  const gridEl = $("#ghGrid");
  if (!profEl || !gridEl) return;
  profEl.textContent = `Connecting to GitHub (@${GH_USER})...`;
  gridEl.innerHTML = "";
  try {
    const [uRes, rRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GH_USER}`),
      fetch(`https://api.github.com/users/${GH_USER}/repos?sort=updated&per_page=12`)
    ]);
    if (!uRes.ok || !rRes.ok) throw new Error(`HTTP ${uRes.status}/${rRes.status}`);
    const user = await uRes.json();
    const repos = await rRes.json();
    profEl.textContent = `@${user.login} | Public Repos: ${user.public_repos} | Followers: ${user.followers} | Following: ${user.following}${user.bio ? " | " + user.bio : ""}`;
    if (!Array.isArray(repos) || !repos.length) {
      gridEl.innerHTML = `<article class="card"><h3>No public repos yet</h3><p class="muted">Repositories pushed to GitHub will appear here automatically.</p></article>`;
      return;
    }
    gridEl.innerHTML = repos.map(r => {
      const updated = r.updated_at ? new Date(r.updated_at).toLocaleDateString() : "";
      const lang = r.language ? esc(r.language) : "Mixed";
      const demoBtn = r.homepage ? `<a class="btn" href="${esc(r.homepage)}" target="_blank" rel="noopener">Live</a>` : "";
      return `<article class="card">
        <span class="tag">${lang}</span>
        <h3>${esc(r.name)}</h3>
        <p>${esc(r.description || "No description provided.")}</p>
        <p class="sample">Stars: ${r.stargazers_count || 0} &middot; Forks: ${r.forks_count || 0}${updated ? " &middot; Updated: " + esc(updated) : ""}</p>
        <div class="btns">
          <a class="btn ghost" href="${esc(r.html_url)}" target="_blank" rel="noopener">Repo</a>
          ${demoBtn}
        </div>
      </article>`;
    }).join("");
  } catch (err) {
    profEl.textContent = `Could not reach GitHub API (${err.message}). View repos directly on GitHub.`;
  }
}
const ghBtn = $("#ghRefreshBtn");
if (ghBtn) ghBtn.addEventListener("click", loadGitHub);
loadGitHub();
