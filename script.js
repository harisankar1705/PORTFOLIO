/* ===== YOUR DATA: edit these lists to customise the site ===== */
// Skills: name + level (1-100). Remove any you haven't learned.
const skills = {
  "Programming Languages": [["C",40],["Python",50],["Java",30],["JavaScript",40]],
  "Web Development": [["HTML",70],["CSS",60],["JavaScript",40]],
  "CS Fundamentals": [["Data Structures & Algorithms",25],["OOP",30],["DBMS",25],["Computer Networks",20],["Operating Systems",20]],
  "Tools & Platforms": [["Git & GitHub",40],["VS Code",70],["MySQL",25],["Linux basics",30]]
};
// Achievements: category, title, description, date. Replace the SAMPLE ones with real ones.
const achievements = [
  ["Academic","SAMPLE: Subject topper","Replace with a real academic award.","2026-27"],
  ["Programming","SAMPLE: HackerRank problems solved","Write how many you solved.","2026"],
  ["Projects","SAMPLE: Portfolio website","Built with HTML, CSS and JavaScript.","2026"],
  ["Technical Events","SAMPLE: Hackathon participation","Describe your team and project.","2026"],
  ["Learning","SAMPLE: Online course completed","Name the course (e.g. NPTEL).","2026"],
  ["Leadership","SAMPLE: Peer-learning session","Describe what you taught.","2026"]
];
// Projects: title, description, tech, github link, demo link
const projects = [
  ["Personal Portfolio Website","This website.","HTML, CSS, JavaScript","#","#"],
  ["Simple Calculator","Basic arithmetic calculator.","HTML, CSS, JavaScript","#","#"],
  ["Student Record Manager","Add, search and delete student records.","Python","#","#"],
  ["To-Do List App","Add and complete daily tasks.","JavaScript","#","#"],
  ["Library Management System","Track books and members.","Python, MySQL","#","#"],
  ["Number Guessing Game","Guess the secret number.","Python","#","#"],
  ["Tic-Tac-Toe","Two-player browser game.","HTML, CSS, JavaScript","#","#"]
];
// Certificates: title, organisation, date
const certs = [
  ["SAMPLE: Programming certificate","Organisation","Date"],
  ["SAMPLE: Python certificate","Organisation","Date"],
  ["SAMPLE: Web development certificate","Organisation","Date"],
  ["SAMPLE: Database certificate","Organisation","Date"],
  ["SAMPLE: Workshop certificate","Organisation","Date"],
  ["SAMPLE: Online course completion","Organisation","Date"]
];

const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

/* ---- Dynamic sphere entry screen ---- */
const entry = $("#entry");
if (entry) {
  const closeEntry = () => entry.classList.add("done");
  requestAnimationFrame(() => entry.classList.add("go"));
  const entryTimer = setTimeout(closeEntry, 30000);
  const skipEntry = () => { clearTimeout(entryTimer); closeEntry(); };
  entry.addEventListener("click", skipEntry);
  addEventListener("wheel", skipEntry, { once: true, passive: true });
  addEventListener("touchstart", skipEntry, { once: true, passive: true });
  addEventListener("keydown", e => {
    if (["Enter", " ", "Escape", "ArrowDown"].includes(e.key)) skipEntry();
  }, { once: true });
}

/* ---- Skills (Owner-only add/delete + persistence) ---- */
const SKILL_KEY = "portfolio_skills";
try {
  const savedSkills = JSON.parse(localStorage.getItem(SKILL_KEY) || "null");
  if (savedSkills && typeof savedSkills === "object") Object.assign(skills, savedSkills);
} catch {}

function saveSkills() {
  try { localStorage.setItem(SKILL_KEY, JSON.stringify(skills)); } catch {}
}

function drawSkills(){
  $("#skillBox").innerHTML = Object.entries(skills).map(([g,list]) =>
    `<div class="skillgroup"><h3>${g}</h3>` + list.map((s,i) =>
      `<span class="chip">${esc(s[0])}<span class="bar"><i style="width:${s[1]}%"></i></span><button data-g="${esc(g)}" data-i="${i}" aria-label="Remove ${esc(s[0])}">&times;</button></span>`).join("") + `</div>`).join("");
}
$("#skillBox").addEventListener("click", e => {
  if(!document.body.classList.contains("owner-mode")) return;
  if(e.target.dataset.g){
    skills[e.target.dataset.g].splice(e.target.dataset.i, 1);
    saveSkills();
    drawSkills();
  }
});
$("#addSkillBtn").addEventListener("click", () => {
  if(!document.body.classList.contains("owner-mode")) return;
  const cat = $("#skillCat").value;
  const name = $("#skillName").value.trim();
  const lvl = Math.min(100, Math.max(1, parseInt($("#skillLevel").value, 10) || 50));
  if(!name) return;
  if(!skills[cat]) skills[cat] = [];
  skills[cat].push([name, lvl]);
  $("#skillName").value = "";
  saveSkills();
  drawSkills();
});

/* ---- Image upload & persistence ---- */
const IMG_KEY = "portfolio_imgs";
let savedImgs = {};
try { savedImgs = JSON.parse(localStorage.getItem(IMG_KEY) || "{}"); } catch {}
let activeSlot = null;

function applySavedImages(){
  if(savedImgs.profile) $("#profileImg").src = savedImgs.profile;
  document.querySelectorAll(".proof[data-img]").forEach(el => {
    const src = savedImgs[el.dataset.img];
    if(src){
      el.classList.add("has-img");
      el.innerHTML = `<img src="${src}" alt="Uploaded preview">`;
    }
  });
}

function openImgPicker(slot){
  if(!document.body.classList.contains("owner-mode")) return;
  activeSlot = slot;
  $("#imgPicker").value = "";
  $("#imgPicker").click();
}

$("#imgPicker").addEventListener("change", e => {
  const file = e.target.files[0];
  if(!file || !activeSlot) return;
  const reader = new FileReader();
  reader.onload = () => {
    savedImgs[activeSlot] = reader.result;
    try { localStorage.setItem(IMG_KEY, JSON.stringify(savedImgs)); } catch {}
    applySavedImages();
  };
  reader.readAsDataURL(file);
});

$("#photoBox").addEventListener("click", () => openImgPicker("profile"));
$("#photoBox").addEventListener("keydown", e => {
  if(e.key==="Enter" || e.key===" "){ e.preventDefault(); openImgPicker("profile"); }
});
document.addEventListener("click", e => {
  const proof = e.target.closest(".proof[data-img]");
  if(proof) openImgPicker(proof.dataset.img);
});

/* ---- Achievements with category filter ---- */
const cats = ["All",...new Set(achievements.map(a => a[0]))];
$("#filters").innerHTML = cats.map((c,i) => `<button class="${i?"":"on"}">${c}</button>`).join("");
function drawAch(cat){
  const isOwner = document.body.classList.contains("owner-mode");
  $("#achGrid").innerHTML = achievements.map((a,i) => [a,i]).filter(([a]) => cat==="All" || a[0]===cat).map(([a,i]) =>
    `<article class="card"><span class="tag">${a[0]}</span><h3>${esc(a[1])}</h3><p>${esc(a[2])}</p><div class="proof" data-img="ach-${i}">${isOwner ? "Click to add/change proof image" : "Proof image"}</div><p class="sample">${a[3]} &middot; <a href="#">Link</a></p></article>`).join("");
  applySavedImages();
}
$("#filters").addEventListener("click", e => {
  if(e.target.tagName!=="BUTTON") return;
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

$("#projGrid").innerHTML = projects.map((p,i) =>
  `<article class="card"><div class="proof" data-img="proj-${i}">Preview image</div><h3>${p[0]}</h3><p>${p[1]}</p><p class="sample">${p[2]}</p><div class="btns"><a class="btn ghost" href="${p[3]}">GitHub</a><a class="btn" href="${p[4]}">Live Demo</a></div></article>`).join("");

function drawCerts() {
  $("#certGrid").innerHTML = certs.map((c,i) =>
    `<article class="card"><h3>${esc(c[0])}</h3><p class="muted">${esc(c[1])} &middot; ${esc(c[2])}</p><div class="btns"><button class="btn ghost" data-c="${i}">View Certificate</button><button class="btn ghost owner-only" data-del-cert="${i}">Delete</button></div></article>`).join("");
}
drawCerts();

$("#certGrid").addEventListener("click", e => {
  if(e.target.dataset.delCert !== undefined) {
    if(!document.body.classList.contains("owner-mode")) return;
    certs.splice(Number(e.target.dataset.delCert), 1);
    saveCerts();
    drawCerts();
    return;
  }
  if(e.target.dataset.c){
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
  if(!document.body.classList.contains("owner-mode")) return;
  const title = $("#certTitle").value.trim();
  const org = $("#certOrg").value.trim() || "Organisation";
  const date = $("#certDate").value.trim() || "2026";
  if(!title) return;
  certs.push([title, org, date]);
  $("#certTitle").value = "";
  $("#certOrg").value = "";
  $("#certDate").value = "";
  saveCerts();
  drawCerts();
});
$("#mClose").onclick = () => $("#modal").classList.remove("open");
$("#modal").onclick = e => { if(e.target.id==="modal") e.target.classList.remove("open"); };

drawSkills(); drawAch("All"); applySavedImages();

/* ---- Hamburger menu ---- */
$("#burger").onclick = () => $("#menu").classList.toggle("open");
$("#menu").onclick = e => { if(e.target.tagName==="A") $("#menu").classList.remove("open"); };

/* ---- Dark / light toggle ---- */
$("#theme").onclick = () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme==="light" ? "dark" : "light";
};

/* ---- Scroll reveal + active nav link ---- */
const reveal = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("in")), {threshold:.1});
document.querySelectorAll(".reveal").forEach(s => reveal.observe(s));
const links = document.querySelectorAll("nav a");
const spy = new IntersectionObserver(es => es.forEach(e => {
  if(e.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href")==="#"+e.target.id));
}), {rootMargin:"-45% 0px -50% 0px"});
document.querySelectorAll("section[id]").forEach(s => spy.observe(s));

/* ---- Typing animation ---- */
const words = ["Aspiring Developer","Generative AI Learner","Problem Solver"];
let w=0, c=0, del=false;
function type(){
  const word = words[w];
  $("#typed").textContent = word.slice(0, del ? c-- : c++);
  if(!del && c>word.length){ del=true; return setTimeout(type,1200); }
  if(del && c<0){ del=false; w=(w+1)%words.length; c=0; }
  setTimeout(type, del?40:90);
}
type();

/* ---- Back to top, scroll progress & split-hero scroll ---- */
const heroStage = $("#heroStage");
const pageEmerge = $("#pageEmerge");
const scrollProgress = $("#scrollProgress");
function updateSplit() {
  if (scrollProgress) {
    const docH = document.documentElement.scrollHeight - innerHeight;
    scrollProgress.style.width = (docH > 0 ? Math.min(100, Math.max(0, (scrollY / docH) * 100)) : 0).toFixed(2) + "%";
  }
  if (!heroStage || !pageEmerge) return;
  const max = Math.max(1, heroStage.offsetHeight - innerHeight * 0.75);
  const split = Math.min(1, Math.max(0, scrollY / max));
  heroStage.style.setProperty("--split", split.toFixed(4));
  pageEmerge.style.setProperty("--split", split.toFixed(4));
}
addEventListener("scroll", () => {
  $("#top").classList.toggle("show", scrollY > 500);
  updateSplit();
}, { passive: true });
addEventListener("resize", updateSplit, { passive: true });
updateSplit();
$("#top").onclick = () => scrollTo({top:0,behavior:"smooth"});

/* ---- Form validation & mailto send ---- */
$("#form").addEventListener("submit", e => {
  e.preventDefault();
  const rules = [["#fname",v=>v.trim().length>1,"Enter your name."],
    ["#femail",v=>/^\S+@\S+\.\S+$/.test(v),"Enter a valid email."],
    ["#fsub",v=>v.trim().length>2,"Enter a subject."],
    ["#fmsg",v=>v.trim().length>9,"Message needs 10+ characters."]];
  let ok = true;
  rules.forEach(([id,test,msg]) => {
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
const OWNER_PIN = "1705"; // Change this passcode to your own secret PIN
const EDIT_KEY = "portfolio_edits";
const editNodes = document.querySelectorAll(
  "#home .type-eyebrow, #home .hero-text > .muted, #home .intro, #about .card h3, #about .card p, #activities .timeline b, #activities .timeline span, #activities .timeline p"
);
let savedEdits = {};
try { savedEdits = JSON.parse(localStorage.getItem(EDIT_KEY) || "{}"); } catch {}

editNodes.forEach((el, i) => {
  const key = "e" + i;
  el.dataset.edit = key;
  if (savedEdits[key] !== undefined) el.textContent = savedEdits[key];
});

function setOwnerMode(on) {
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
  editNodes.forEach(el => { data[el.dataset.edit] = el.textContent; });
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

/* ---- Dynamic custom cursor ---- */
const cDot = $("#cursorDot"), cRing = $("#cursorRing");
if (cDot && cRing && matchMedia("(hover: hover) and (pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.body.classList.add("has-cursor");
  let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
  let inOrbit = false, orbitAngle = 0, lastT = performance.now();
  const photoWrap = $(".photo-wrap");
  const interactiveSel = "a, button, .photo, .proof, input, textarea, select, .card";

  addEventListener("mousemove", e => {
    mx = e.clientX; my = e.clientY;
    document.body.classList.add("cursor-visible");
    cDot.style.left = mx + "px";
    cDot.style.top = my + "px";
    document.body.classList.toggle("cursor-hover", Boolean(e.target.closest(interactiveSel)));
  }, { passive: true });

  addEventListener("mousedown", () => document.body.classList.add("cursor-down"));
  addEventListener("mouseup", () => document.body.classList.remove("cursor-down"));
  document.addEventListener("mouseleave", () => document.body.classList.remove("cursor-visible"));

  (function loopCursor(now) {
    const dt = Math.min(0.05, (now - lastT) / 1000);
    lastT = now;
    let tx = mx, ty = my;
    if (photoWrap) {
      const r = photoWrap.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const orbitR = r.width / 2;
      const dist = Math.hypot(mx - cx, my - cy);
      if (dist <= orbitR + 24) {
        if (!inOrbit) {
          inOrbit = true;
          orbitAngle = Math.atan2(my - cy, mx - cx);
          document.body.classList.add("cursor-orbit");
        }
        orbitAngle -= (Math.PI * 2 / 9) * dt;
        tx = cx + Math.cos(orbitAngle) * orbitR;
        ty = cy + Math.sin(orbitAngle) * orbitR;
      } else if (inOrbit) {
        inOrbit = false;
        document.body.classList.remove("cursor-orbit");
      }
    }
    rx += (tx - rx) * 0.14;
    ry += (ty - ry) * 0.14;
    cRing.style.left = rx + "px";
    cRing.style.top = ry + "px";
    requestAnimationFrame(loopCursor);
  })(performance.now());
}
