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

const DEFAULT_PORTRAIT = [
"                                                          ",
"                                                          ",
"                                                          ",
"                             00                           ",
"                                                          ",
"                                                          ",
"                                                         0",
"                                                         0",
"                   00000000000                           0",
"               0000011100000000                           ",
"              000011110110000000                          ",
"              000011111111100000             000          ",
"   00         001111110 0    0000           00000         ",
"   0             00 1000000000       00    000    0       ",
" 000           00 001100   1 00100   101   0110000 0      ",
" 000               010000000111000   010   00000000       ",
"000              0 0110000001111000 0100    0000000 0     ",
"000        1  0000 0110011 1111100  001      0  0    0 0  ",
"000           000 0111111111110100  00       0   00001100 ",
"0              001 10000111111000   0        0      000000",
"               0000   0   01110000           0  0 0000  00",
"               00  000000 01100000           0   00 00 000",
"                0 0 001101110000             0000 0000 000",
"                 000   0110000               000000000 000",
"                    0 00000      000         000000000    ",
"                      0 0       00000        000000000    ",
"                              000000011110    0000000     ",
"             1111111      000011111111111111 0000000      ",
"   01111111111111111111111111111111111111111111111111     ",
"11111111111111111111111111111111111111111111111111111111  ",
"11111111111111111111111111111111111111111111111111111111  ",
"111111111111111111111111111111111111111111111111111111111 ",
"1111111111111111111111111111111111111111111111111111111111",
"1111111111111111111111111111111111111111111111111111111111"
].join("\n");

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

/* ---- Debug gate & Secret Portal ---- */
const debugGate = $("#debugGate");
const gateBox = $("#gateBox");
const portalScreen = $("#portalScreen");
const portalType = $("#portalType");
const portalHint = $("#portalHint");
let portalEntered = false;

function enterCV() {
  if (portalEntered) return;
  portalEntered = true;
  debugGate.classList.add("hidden");
  const term = $("#terminalWindow");
  if (term) requestAnimationFrame(() => term.classList.add("console-open"));
  setTimeout(() => { debugGate.style.display = "none"; }, 450);
  startScrollTyping();
}

function openPortal() {
  gateBox.style.display = "none";
  portalScreen.classList.add("open");
  const msg = "HII WELCOME TO SECRET FOLDER";
  let idx = 0;
  function step() {
    portalType.textContent = msg.slice(0, idx++);
    if (idx <= msg.length) {
      setTimeout(step, 58);
    } else {
      portalHint.hidden = false;
      setTimeout(enterCV, 1300);
    }
  }
  step();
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

function imageToBinaryAscii(dataUrl, cb) {
  const img = new Image();
  img.onload = () => {
    const cols = 58, rows = 34;
    const c = document.createElement("canvas");
    c.width = cols; c.height = rows;
    const cx = c.getContext("2d");
    cx.drawImage(img, 0, 0, cols, rows);
    const data = cx.getImageData(0, 0, cols, rows).data;
    let out = "";
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const i = (y * cols + x) * 4;
        const lum = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
        out += lum > 0.42 ? "1" : (lum > 0.18 ? "0" : " ");
      }
      if (y < rows - 1) out += "\n";
    }
    cb(out);
  };
  img.src = dataUrl;
}

function applySavedImages() {
  const asciiEl = $("#asciiPortrait");
  if (asciiEl) {
    if (savedImgs.profileAscii) {
      asciiEl.textContent = savedImgs.profileAscii;
    } else {
      asciiEl.textContent = DEFAULT_PORTRAIT;
    }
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

$("#imgPicker").addEventListener("change", e => {
  const file = e.target.files[0];
  if (!file || !activeSlot) return;
  const reader = new FileReader();
  reader.onload = () => {
    if (activeSlot === "profile") {
      imageToBinaryAscii(reader.result, ascii => {
        savedImgs.profileAscii = ascii;
        try { localStorage.setItem(IMG_KEY, JSON.stringify(savedImgs)); } catch {}
        applySavedImages();
      });
    } else {
      savedImgs[activeSlot] = reader.result;
      try { localStorage.setItem(IMG_KEY, JSON.stringify(savedImgs)); } catch {}
      applySavedImages();
    }
  };
  reader.readAsDataURL(file);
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

/* ---- Projects and certificates ---- */
const CERT_KEY = "portfolio_certs";
try {
  const savedCerts = JSON.parse(localStorage.getItem(CERT_KEY) || "null");
  if (Array.isArray(savedCerts)) { certs.length = 0; certs.push(...savedCerts); }
} catch {}
function saveCerts() {
  try { localStorage.setItem(CERT_KEY, JSON.stringify(certs)); } catch {}
}

$("#projGrid").innerHTML = projects.map((p, i) =>
  `<article class="card"><div class="proof" data-img="proj-${i}">Preview image</div><h3>${p[0]}</h3><p>${p[1]}</p><p class="sample">${p[2]}</p><div class="btns"><a class="btn ghost" href="${p[3]}">GitHub</a><a class="btn" href="${p[4]}">Live Demo</a></div></article>`).join("");

function drawCerts() {
  $("#certGrid").innerHTML = certs.map((c, i) =>
    `<article class="card"><h3>${esc(c[0])}</h3><p class="muted">${esc(c[1])} &middot; ${esc(c[2])}</p><div class="btns"><button class="btn ghost" data-c="${i}">View Certificate</button><button class="btn ghost owner-only" data-del-cert="${i}">Delete</button></div></article>`).join("");
}
drawCerts();

$("#certGrid").addEventListener("click", e => {
  if (e.target.dataset.delCert !== undefined) {
    if (!document.body.classList.contains("owner-mode")) return;
    certs.splice(Number(e.target.dataset.delCert), 1);
    saveCerts();
    drawCerts();
    return;
  }
  if (e.target.dataset.c) {
    const idx = e.target.dataset.c;
    const isOwner = document.body.classList.contains("owner-mode");
    $("#mTitle").textContent = certs[idx][0];
    const mp = $("#mProof");
    mp.dataset.img = `cert-${idx}`;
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
  if (!title) return;
  certs.push([title, org, date]);
  $("#certTitle").value = "";
  $("#certOrg").value = "";
  $("#certDate").value = "";
  saveCerts();
  drawCerts();
});
$("#mClose").onclick = () => $("#modal").classList.remove("open");
$("#modal").onclick = e => { if (e.target.id === "modal") e.target.classList.remove("open"); };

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
      let i = 0;
      const speed = full.length > 90 ? 10 : 22;
      el.textContent = "";
      function tick() {
        if (document.body.classList.contains("owner-mode")) {
          el.textContent = full;
          el.dataset.typedDone = "1";
          return;
        }
        el.textContent = full.slice(0, ++i);
        if (i < full.length) {
          typeTimers.set(el, setTimeout(tick, speed));
        } else {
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
  if (!confirm("Reset all rewritten text, skills, and certificates back to original?")) return;
  localStorage.removeItem(EDIT_KEY);
  localStorage.removeItem(SKILL_KEY);
  localStorage.removeItem(CERT_KEY);
  location.reload();
});

$("#lockOwner").addEventListener("click", () => setOwnerMode(false));
