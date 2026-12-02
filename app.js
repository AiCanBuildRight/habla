// Habla: a free, offline Spanish course. No server, no account: progress lives in localStorage.
const $app = document.getElementById("app");
const SAVE_KEY = "habla-v1";
const MAX_HEARTS = 5, HEART_MS = 20 * 60 * 1000, DAILY_GOAL = 20;

const state = load();
function load() {
  const base = { xp: 0, done: {}, hearts: MAX_HEARTS, heartAt: Date.now(), streak: 0, lastDay: null, today: null, todayXp: 0 };
  try { return { ...base, ...JSON.parse(localStorage.getItem(SAVE_KEY)) }; } catch { return base; }
}
function save() { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); }
const dayKey = (d = new Date()) => d.toLocaleDateString("en-CA"); // YYYY-MM-DD, local time

// Hearts come back one at a time, every 20 minutes.
function refillHearts() {
  while (state.hearts < MAX_HEARTS && Date.now() - state.heartAt >= HEART_MS) { state.hearts++; state.heartAt += HEART_MS; }
  if (state.hearts >= MAX_HEARTS) state.heartAt = Date.now();
}
// The streak counts days in a row with at least one finished lesson.
function streakNow() {
  if (!state.lastDay) return 0;
  const y = new Date(); y.setDate(y.getDate() - 1);
  return state.lastDay === dayKey() || state.lastDay === dayKey(y) ? state.streak : 0;
}
function todayXp() { return state.today === dayKey() ? state.todayXp : 0; }

const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// Compare answers ignoring case, punctuation and extra spaces (accents still count).
const norm = s => s.toLowerCase().replace(/[¿?¡!.,]/g, "").replace(/\s+/g, " ").trim();
const words = s => norm(s).split(" ");
// Word tiles keep their real capitals ("I", "Ana", "Monday"); only the sentence's first word is lowercased.
const tileWords = s => s.replace(/[¿?¡!.,]/g, "").trim().split(/\s+/).map((w, i) => i === 0 && w !== "I" && !/^(Ana|Pablo|Lucía)$/.test(w) ? w.toLowerCase() : w);
const lessonId = (u, l) => `${u}-${l}`;

/* ---------- Sound: tiny synthesized effects (no audio files) ---------- */
let ctx;
function tone(notes, type = "sine", len = 0.12, vol = 0.18) {
  try {
    ctx ||= new AudioContext();
    notes.forEach((f, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + i * len;
      o.type = type; o.frequency.value = f; o.connect(g); g.connect(ctx.destination);
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + len * 1.6);
      o.start(t); o.stop(t + len * 1.7);
    });
  } catch {}
}
const sfx = {
  good: () => tone([660, 880]), bad: () => tone([220, 165], "square", 0.14, 0.08),
  done: () => tone([523, 659, 784, 1047], "triangle", 0.11), tap: () => tone([440], "sine", 0.04, 0.05),
};

/* ---------- Voice: the browser's built-in Spanish text-to-speech ---------- */
let esVoice = null;
function findVoice() {
  const v = speechSynthesis.getVoices();
  esVoice = v.find(x => x.lang === "es-ES") || v.find(x => x.lang.startsWith("es")) || null;
}
if ("speechSynthesis" in window) { findVoice(); speechSynthesis.onvoiceschanged = findVoice; }
function say(text, slow) {
  if (!esVoice) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.voice = esVoice; u.lang = esVoice.lang; u.rate = slow ? 0.6 : 0.9;
  speechSynthesis.speak(u);
}

/* ---------- Ears: the browser's built-in speech recognition (Chrome, incl. Android) ---------- */
const Recognizer = window.SpeechRecognition || window.webkitSpeechRecognition;
const plain = s => norm(s).normalize("NFD").replace(/[̀-ͯ]/g, ""); // accents don't matter when speaking
// Share of the target's words heard, in any order. 75%+ counts as correct.
function heardScore(target, heard) {
  const want = plain(target).split(" "), got = new Set(plain(heard).split(" "));
  return want.filter(w => got.has(w)).length / want.length;
}
function listenOnce(onResult, onEnd) {
  const r = new Recognizer();
  r.lang = "es-ES"; r.interimResults = true; r.maxAlternatives = 3;
  r.onresult = e => onResult([...e.results].map(x => x[0].transcript).join(" "), e.results[e.results.length - 1].isFinal);
  r.onerror = e => onEnd(e.error);
  r.onend = () => onEnd(null);
  r.start();
  return r;
}

/* ---------- Sol, the mascot (original SVG) ---------- */
function sol(mood = "happy", size = 120) {
  const mouth = { happy: "M38 62 Q50 74 62 62", sad: "M38 70 Q50 60 62 70", wow: "M44 64 Q50 74 56 64 Q50 58 44 64" }[mood];
  const rays = Array.from({ length: 12 }, (_, i) => `<rect x="47" y="2" width="6" height="16" rx="3" transform="rotate(${i * 30} 50 50)"/>`).join("");
  return `<svg class="sol ${mood}" width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true">
    <g fill="#FFB020">${rays}</g>
    <circle cx="50" cy="50" r="30" fill="#FFC83D" stroke="#F59E0B" stroke-width="3"/>
    <ellipse cx="40" cy="47" rx="4" ry="5.5" fill="#2B2140"/><ellipse cx="60" cy="47" rx="4" ry="5.5" fill="#2B2140"/>
    <circle cx="33" cy="58" r="4" fill="#FF8A65" opacity=".6"/><circle cx="67" cy="58" r="4" fill="#FF8A65" opacity=".6"/>
    <path d="${mouth}" fill="${mood === "wow" ? "#2B2140" : "none"}" stroke="#2B2140" stroke-width="3.5" stroke-linecap="round"/>
  </svg>`;
}

// The first lesson not yet done is the one you can play; everything after it is locked.
function lessonOrder() { return COURSE.flatMap((unit, u) => unit.lessons.map((_, l) => lessonId(u, l))); }
function currentLesson() { return lessonOrder().find(id => !state.done[id]); }

function topbar() {
  refillHearts();
  const pct = Math.min(100, 100 * todayXp() / DAILY_GOAL);
  return `<div class="topbar">
    <div class="stat" title="Day streak">🔥 ${streakNow()}</div>
    <div class="stat" title="Hearts">❤️ ${state.hearts}</div>
    <div class="stat" title="Total XP">⭐ ${state.xp}</div>
    <div class="goal" title="Daily goal: ${DAILY_GOAL} XP"><i style="width:${pct}%"></i><span>${todayXp() >= DAILY_GOAL ? "Goal ✓" : `${todayXp()}/${DAILY_GOAL} XP`}</span></div>
  </div>`;
}

/* ---------- Home: the lesson path ---------- */
function home() {
  const cur = currentLesson();
  const order = lessonOrder();
  const curIdx = cur ? order.indexOf(cur) : order.length;
  const offsets = [0, 60, 90, 60, 0, -60, -90, -60];
  let k = 0;
  $app.innerHTML = topbar() + `
    <div class="path">
      <div class="hello">${sol(cur ? "happy" : "wow", 84)}<div class="bubble">${cur ? (state.xp ? "¡Vamos! Keep going." : "¡Hola! Tap the star to start.") : "¡Increíble! You finished the course."}</div></div>
      ${COURSE.map((unit, u) => `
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
    if (!b.classList.contains("locked")) b.onclick = () => state.hearts > 0 ? startLesson(b.dataset.id) : noHearts();
  });
}

/* ---------- Exercise builders ---------- */
// Wrong options that are actually right too (fact-check): never offer them as wrong answers.
const CONFUSABLE = { "bien": ["good"], "bueno": ["well"], "mañana": ["the morning"], "la mañana": ["tomorrow"] };
const allWords = () => COURSE.flatMap(u => u.lessons.flatMap(l => l.words));
const allSentences = () => COURSE.flatMap(u => u.lessons.flatMap(l => l.sentences));
function tilesFor(target, lang, skip) {
  const pool = allSentences().filter(o => o !== skip).flatMap(o => tileWords(o[lang]));
  const mine = tileWords(target), low = mine.map(w => w.toLowerCase());
  const extra = pick([...new Set(pool)].filter(w => !low.includes(w.toLowerCase())), 3);
  return shuffle([...mine, ...extra]);
}

function makeExercises(lesson) {
  const ex = [{ type: "match", label: "Tap the matching pairs", pairs: lesson.words }];
  for (const [es, en] of pick(lesson.words, 3)) {
    const wrong = pick(allWords().filter(w => w[1] !== en && !(CONFUSABLE[es] || []).includes(w[1])), 3).map(w => w[1]);
    ex.push({ type: "choose", label: "Select the correct meaning", prompt: es, speak: es, options: shuffle([en, ...wrong]), answer: en });
  }
  for (const s of lesson.sentences) {
    const toEs = Math.random() < 0.5;
    const target = toEs ? s.es : s.en;
    ex.push({
      type: "build", label: "Write this in " + (toEs ? "Spanish" : "English"),
      prompt: toEs ? s.en : s.es, speak: toEs ? null : s.es, tiles: tilesFor(target, toEs ? "es" : "en", s),
      answers: [target, ...(toEs ? [] : s.alt || [])], shown: target,
    });
  }
  if (esVoice) for (const s of pick(lesson.sentences, 2)) {
    ex.push({ type: "listen", label: "Tap what you hear", speak: s.es, tiles: tilesFor(s.es, "es", s), answers: [s.es], shown: s.es });
  }
  if (Recognizer && !(state.noMicUntil > Date.now())) {
    const s = pick(lesson.sentences, 1)[0];
    ex.push({ type: "speak", label: "Say it in Spanish", prompt: s.es, speak: s.es, shown: s.es });
  }
  const [first, ...rest] = ex;
  return [first, ...shuffle(rest)];
}

/* ---------- Lesson player ---------- */
let L; // the running lesson
function startLesson(id) {
  const [u, l] = id.split("-").map(Number);
  L = { id, list: makeExercises(COURSE[u].lessons[l]), i: 0, correct: 0, mistakes: 0 };
  showExercise();
}

function showExercise() {
  const ex = L.list[L.i];
  ex.picked = null; ex.built = [];
  const speaker = ex.speak ? `<button class="speak" aria-label="Listen">🔊</button>` : "";
  const promptHtml = ex.type === "listen"
    ? `<div class="listen">${sol("happy", 90)}<button class="speak big" aria-label="Listen">🔊</button><button class="speak slow" aria-label="Listen slowly">🐢</button></div>`
    : ex.prompt ? `<div class="prompt-row">${sol("happy", 64)}<div class="bubble prompt">${speaker}${esc(ex.prompt)}</div></div>` : "";
  $app.innerHTML = `
    <div class="lesson">
      <div class="lesson-top"><button class="close" aria-label="Quit">✕</button><div class="bar"><i style="width:${100 * L.i / L.list.length}%"></i></div><div class="stat">❤️ ${state.hearts}</div></div>
      <div class="prompt-label">${ex.label}</div>
      ${promptHtml}
      <div class="exercise"></div>
    </div>
    <div class="footer"><div class="feedback" hidden></div><button class="btn" disabled>Check</button></div>`;
  $app.querySelector(".close").onclick = home;
  $app.querySelectorAll(".speak").forEach(b => b.onclick = () => say(ex.speak, b.classList.contains("slow")));
  if (ex.type === "listen" || (ex.speak && ex.type === "choose")) setTimeout(() => say(ex.speak), 300);
  const area = $app.querySelector(".exercise"), btn = $app.querySelector(".btn");
  btn.onclick = () => check(ex);

  if (ex.type === "choose") {
    area.innerHTML = `<div class="choices">${ex.options.map(o => `<button class="choice">${esc(o)}</button>`).join("")}</div>`;
    area.querySelectorAll(".choice").forEach(c => c.onclick = () => {
      sfx.tap();
      area.querySelectorAll(".choice").forEach(x => x.classList.remove("sel"));
      c.classList.add("sel"); ex.picked = c.textContent; btn.disabled = false;
    });
  } else if (ex.type === "build" || ex.type === "listen") {
    area.innerHTML = `<div class="answer-line"></div><div class="bank">${ex.tiles.map((t, i) => `<button class="tile" data-i="${i}">${esc(t)}</button>`).join("")}</div>`;
    const line = area.querySelector(".answer-line");
    area.querySelectorAll(".bank .tile").forEach(t => t.onclick = () => {
      if (t.classList.contains("used")) return;
      sfx.tap(); t.classList.add("used"); ex.built.push(+t.dataset.i);
      const chip = document.createElement("button");
      chip.className = "tile"; chip.textContent = t.textContent;
      chip.onclick = () => { chip.remove(); t.classList.remove("used"); ex.built.splice(ex.built.indexOf(+t.dataset.i), 1); btn.disabled = !ex.built.length; };
      line.appendChild(chip); btn.disabled = false;
    });
  } else if (ex.type === "speak") {
    area.innerHTML = `<div class="heard"></div><button class="mic" aria-label="Tap and speak">🎤<span>Tap and speak</span></button>
      <button class="skip">Can't speak now</button>`;
    const mic = area.querySelector(".mic"), heard = area.querySelector(".heard");
    btn.hidden = true;
    let rec = null;
    mic.onclick = () => {
      if (rec) return rec.stop();
      speechSynthesis.cancel();
      mic.classList.add("on"); mic.querySelector("span").textContent = "Listening…";
      let last = "";
      rec = listenOnce((text, final) => {
        last = text; heard.textContent = `“${text}”`;
        if (final && heardScore(ex.shown, text) >= 0.75) rec.stop();
      }, err => {
        rec = null; mic.classList.remove("on"); mic.querySelector("span").textContent = "Tap and speak";
        if (err === "not-allowed" || err === "service-not-allowed") { heard.textContent = "Microphone blocked: allow it in your browser, or skip."; return; }
        if (!last) { if (!err) heard.textContent = "I didn't hear anything. Try again?"; return; }
        ex.heard = last;
        btn.hidden = false; check(ex);
      });
    };
    area.querySelector(".skip").onclick = () => { // no penalty; speaking exercises pause for an hour
      state.noMicUntil = Date.now() + 60 * 60 * 1000; save(); L.correct++; btn.hidden = false;
      L.i++; L.i < L.list.length ? showExercise() : finish();
    };
  } else if (ex.type === "match") {
    const left = shuffle(ex.pairs.map(p => p[0])), right = shuffle(ex.pairs.map(p => p[1]));
    area.innerHTML = `<div class="match">${left.map((w, i) => `<button class="tile m" data-side="es" data-w="${esc(w)}">${esc(w)}</button><button class="tile m" data-side="en" data-w="${esc(right[i])}">${esc(right[i])}</button>`).join("")}</div>`;
    let sel = null, left_ = ex.pairs.length;
    area.querySelectorAll(".m").forEach(b => b.onclick = () => {
      if (b.classList.contains("matched")) return;
      if (b.dataset.side === "es") say(b.dataset.w);
      if (!sel || sel.dataset.side === b.dataset.side) { area.querySelectorAll(".m.sel").forEach(x => x.classList.remove("sel")); sel = b; b.classList.add("sel"); sfx.tap(); return; }
      const [es, en] = sel.dataset.side === "es" ? [sel.dataset.w, b.dataset.w] : [b.dataset.w, sel.dataset.w];
      const pair = [sel, b]; sel = null;
      if (ex.pairs.some(p => p[0] === es && p[1] === en)) {
        sfx.good(); pair.forEach(x => { x.classList.remove("sel"); x.classList.add("matched"); });
        if (--left_ === 0) { L.correct++; feedback(true, ex); }
      } else {
        sfx.bad(); pair.forEach(x => { x.classList.remove("sel"); x.classList.add("wrong"); setTimeout(() => x.classList.remove("wrong"), 500); });
      }
    });
  }
}

function check(ex) {
  const given = ex.type === "choose" ? ex.picked : ex.type === "speak" ? ex.heard : ex.built.map(i => ex.tiles[i]).join(" ");
  const ok = ex.type === "choose" ? given === ex.answer
    : ex.type === "speak" ? heardScore(ex.shown, given) >= 0.75
    : ex.answers.some(a => norm(a) === norm(given));
  if (ok) L.correct++;
  else { L.mistakes++; state.hearts = Math.max(0, state.hearts - 1); if (state.hearts < MAX_HEARTS && state.hearts === MAX_HEARTS - 1) state.heartAt = Date.now(); save(); L.list.push({ ...ex }); }
  feedback(ok, ex);
}

function feedback(ok, ex) {
  ok ? sfx.good() : sfx.bad();
  const foot = $app.querySelector(".footer"), fb = foot.querySelector(".feedback"), btn = foot.querySelector(".btn");
  foot.classList.add(ok ? "good" : "bad");
  fb.hidden = false;
  fb.innerHTML = ok ? pick(["¡Excelente!", "¡Muy bien!", "¡Perfecto!", "¡Genial!"], 1)[0] : `Correct answer:<small>${esc(ex.answer || ex.shown)}</small>`;
  $app.querySelectorAll(".exercise button").forEach(b => b.disabled = true);
  $app.querySelector(".lesson-top .stat").textContent = `❤️ ${state.hearts}`;
  btn.disabled = false; btn.textContent = "Continue";
  btn.onclick = () => {
    if (state.hearts === 0) return noHearts();
    L.i++; L.i < L.list.length ? showExercise() : finish();
  };
}

function noHearts() {
  refillHearts();
  const mins = Math.ceil((HEART_MS - (Date.now() - state.heartAt)) / 60000);
  $app.innerHTML = `<div class="done">${sol("sad", 150)}<h1>Out of hearts</h1>
    <p class="pill">❤️ Next heart in ${mins} min</p><button class="btn">Back to the path</button></div>`;
  $app.querySelector(".btn").onclick = home;
}

function finish() {
  const perfect = L.mistakes === 0;
  const gained = 10 + (perfect ? 5 : 0);
  const today = dayKey(), y = new Date(); y.setDate(y.getDate() - 1);
  if (state.lastDay !== today) state.streak = state.lastDay === dayKey(y) ? state.streak + 1 : 1;
  if (state.today !== today) { state.today = today; state.todayXp = 0; }
  state.lastDay = today; state.todayXp += gained;
  state.xp += gained; state.done[L.id] = true; save();
  sfx.done();
  $app.innerHTML = `
    <div class="done">
      <div class="confetti">${"<i></i>".repeat(24)}</div>
      ${sol("wow", 150)}
      <h1>${perfect ? "Perfect lesson!" : "Lesson complete!"}</h1>
      <div class="pills"><div class="pill">⭐ +${gained} XP</div><div class="pill">🔥 ${state.streak} day${state.streak > 1 ? "s" : ""}</div></div>
      <div class="pill goal-pill">Daily goal ${Math.min(state.todayXp, DAILY_GOAL)}/${DAILY_GOAL} XP</div>
      <button class="btn">Continue</button>
    </div>`;
  $app.querySelector(".btn").onclick = home;
}

home();

// Confetti pieces get a random colour, position and delay when the done screen appears.
new MutationObserver(() => document.querySelectorAll(".confetti i:not([style])").forEach(i => {
  i.style.cssText = `left:${Math.random() * 100}%;background:${pick(["#FF7A1A", "#E9479A", "#6C4DF6", "#0EA5A4", "#FFC83D"], 1)[0]};animation-delay:${Math.random() * .8}s`;
})).observe($app, { childList: true });

// Installable + offline (needs https or localhost).
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
