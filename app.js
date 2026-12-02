// Habla: a free, offline Spanish course. No server, no account: progress lives in localStorage.
const $app = document.getElementById("app");
const SAVE_KEY = "habla-v1";

const state = load();
function load() {
  try { return { xp: 0, done: {}, ...JSON.parse(localStorage.getItem(SAVE_KEY)) }; }
  catch { return { xp: 0, done: {} }; }
}
function save() { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); }

const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// Compare answers ignoring case, punctuation and extra spaces (accents still count).
const norm = s => s.toLowerCase().replace(/[¿?¡!.,]/g, "").replace(/\s+/g, " ").trim();
const words = s => norm(s).split(" ");
const lessonId = (u, l) => `${u}-${l}`;

// The first lesson not yet done is the one you can play; everything after it is locked.
function lessonOrder() { return COURSE.flatMap((unit, u) => unit.lessons.map((_, l) => lessonId(u, l))); }
function currentLesson() { return lessonOrder().find(id => !state.done[id]); }

/* ---------- Home: the lesson path ---------- */
function home() {
  const cur = currentLesson();
  const order = lessonOrder();
  const curIdx = cur ? order.indexOf(cur) : order.length;
  const offsets = [0, 60, 90, 60, 0, -60, -90, -60];
  let k = 0;
  $app.innerHTML = `
    <div class="topbar"><div class="stat">⭐ ${state.xp} XP</div></div>
    <div class="path">${COURSE.map((unit, u) => `
      <section class="unit">
        <div class="unit-head" style="background:${unit.color}"><h2>Unit ${u + 1}: ${unit.title}</h2><p>${unit.subtitle}</p></div>
        <div class="nodes">${unit.lessons.map((_, l) => {
          const id = lessonId(u, l), idx = order.indexOf(id), x = offsets[k++ % offsets.length];
          const cls = idx < curIdx ? "done" : idx === curIdx ? "current" : "locked";
          const icon = cls === "done" ? "✓" : cls === "current" ? "★" : "🔒";
          return `<button class="node ${cls}" data-id="${id}" style="background:${unit.color};transform:translateX(${x}px)">${icon}</button>`;
        }).join("")}</div>
      </section>`).join("")}
    </div>`;
  $app.querySelectorAll(".node").forEach(b => {
    if (!b.classList.contains("locked")) b.onclick = () => startLesson(b.dataset.id);
  });
}

/* ---------- Exercise builders ---------- */
const allWords = () => COURSE.flatMap(u => u.lessons.flatMap(l => l.words));
const allSentences = () => COURSE.flatMap(u => u.lessons.flatMap(l => l.sentences));

function makeExercises(lesson) {
  const ex = [];
  for (const [es, en] of pick(lesson.words, 3)) {
    const wrong = pick(allWords().filter(w => w[1] !== en), 3).map(w => w[1]);
    ex.push({ type: "choose", label: "Select the correct meaning", prompt: es, options: shuffle([en, ...wrong]), answer: en });
  }
  for (const s of lesson.sentences) {
    const toEs = Math.random() < 0.5;
    const target = toEs ? s.es : s.en;
    const pool = allSentences().filter(o => o !== s).flatMap(o => words(toEs ? o.es : o.en));
    const extra = pick([...new Set(pool)].filter(w => !words(target).includes(w)), 3);
    ex.push({
      type: "build", label: "Write this in " + (toEs ? "Spanish" : "English"),
      prompt: toEs ? s.en : s.es, tiles: shuffle([...words(target), ...extra]),
      answers: [target, ...(toEs ? [] : s.alt || [])], shown: target,
    });
  }
  return shuffle(ex);
}

/* ---------- Lesson player ---------- */
let L; // the running lesson
function startLesson(id) {
  const [u, l] = id.split("-").map(Number);
  L = { id, list: makeExercises(COURSE[u].lessons[l]), i: 0, correct: 0 };
  showExercise();
}

function showExercise() {
  const ex = L.list[L.i];
  ex.picked = null; ex.built = [];
  $app.innerHTML = `
    <div class="lesson">
      <div class="lesson-top"><button class="close" aria-label="Quit">✕</button><div class="bar"><i style="width:${100 * L.i / L.list.length}%"></i></div></div>
      <div class="prompt-label">${ex.label}</div>
      <div class="prompt">${esc(ex.prompt)}</div>
      <div class="exercise"></div>
    </div>
    <div class="footer"><div class="feedback" hidden></div><button class="btn" disabled>Check</button></div>`;
  $app.querySelector(".close").onclick = home;
  const area = $app.querySelector(".exercise"), btn = $app.querySelector(".btn");

  if (ex.type === "choose") {
    area.innerHTML = `<div class="choices">${ex.options.map(o => `<button class="choice">${esc(o)}</button>`).join("")}</div>`;
    area.querySelectorAll(".choice").forEach(c => c.onclick = () => {
      area.querySelectorAll(".choice").forEach(x => x.classList.remove("sel"));
      c.classList.add("sel"); ex.picked = c.textContent; btn.disabled = false;
    });
  } else if (ex.type === "build") {
    area.innerHTML = `<div class="answer-line"></div><div class="bank">${ex.tiles.map((t, i) => `<button class="tile" data-i="${i}">${esc(t)}</button>`).join("")}</div>`;
    const line = area.querySelector(".answer-line");
    area.querySelectorAll(".bank .tile").forEach(t => t.onclick = () => {
      t.classList.add("used"); ex.built.push(+t.dataset.i);
      const chip = document.createElement("button");
      chip.className = "tile"; chip.textContent = t.textContent;
      chip.onclick = () => { chip.remove(); t.classList.remove("used"); ex.built.splice(ex.built.indexOf(+t.dataset.i), 1); btn.disabled = !ex.built.length; };
      line.appendChild(chip); btn.disabled = false;
    });
  }
  btn.onclick = () => check(ex);
}

function check(ex) {
  const given = ex.type === "choose" ? ex.picked : ex.built.map(i => ex.tiles[i]).join(" ");
  const ok = ex.type === "choose" ? given === ex.answer : ex.answers.some(a => norm(a) === norm(given));
  if (ok) L.correct++; else L.list.push({ ...ex }); // missed exercises come back at the end
  const foot = $app.querySelector(".footer"), fb = foot.querySelector(".feedback"), btn = foot.querySelector(".btn");
  foot.classList.add(ok ? "good" : "bad");
  fb.hidden = false;
  fb.innerHTML = ok ? "¡Excelente!" : `Correct answer:<small>${esc(ex.answer || ex.shown)}</small>`;
  $app.querySelectorAll(".exercise button").forEach(b => b.disabled = true);
  btn.textContent = "Continue";
  btn.onclick = () => { L.i++; L.i < L.list.length ? showExercise() : finish(); };
}

function finish() {
  const gained = 10 + (L.correct === L.list.length ? 5 : 0);
  state.xp += gained; state.done[L.id] = true; save();
  $app.innerHTML = `
    <div class="done">
      <div style="font-size:72px">🎉</div>
      <h1>Lesson complete!</h1>
      <div class="pill">⭐ +${gained} XP</div>
      <button class="btn">Continue</button>
    </div>`;
  $app.querySelector(".btn").onclick = home;
}

home();
