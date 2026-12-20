(() => {
  "use strict";

  const STORAGE_KEY = "algora.progress.v1";
  const HEART_INTERVAL = 30 * 60 * 1000;
  const main = document.getElementById("main-content");
  const nav = document.querySelector(".bottom-nav");
  const toast = document.getElementById("toast");
  const confettiLayer = document.getElementById("confetti-layer");
  let activeView = "lessons";
  let session = null;
  let toastTimer = null;
  let audioContext = null;

  const todayKey = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };
  const dateOffset = (dateString, offset) => {
    const d = new Date(`${dateString}T12:00:00`);
    d.setDate(d.getDate() + offset);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };

  function freshState() {
    return {
      name: "Dasturchi",
      xp: 0,
      xpToday: 0,
      xpDate: todayKey(),
      hearts: 5,
      lastHeartAt: 0,
      streak: 0,
      lastActiveDate: null,
      completedLessons: [],
      unlockedLessons: [ALGORA_LESSONS[0].id],
      answeredQuestions: {},
      lessonCorrect: {},
      theme: "light"
    };
  }

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!saved || typeof saved !== "object") return freshState();
      const base = freshState();
      const merged = { ...base, ...saved };
      merged.hearts = Math.max(0, Math.min(5, Number(merged.hearts) || 0));
      merged.xp = Math.max(0, Number(merged.xp) || 0);
      merged.streak = Math.max(0, Number(merged.streak) || 0);
      merged.completedLessons = Array.isArray(merged.completedLessons) ? merged.completedLessons : [];
      merged.unlockedLessons = Array.isArray(merged.unlockedLessons) ? merged.unlockedLessons : [ALGORA_LESSONS[0].id];
      merged.answeredQuestions = merged.answeredQuestions && typeof merged.answeredQuestions === "object" ? merged.answeredQuestions : {};
      merged.lessonCorrect = merged.lessonCorrect && typeof merged.lessonCorrect === "object" ? merged.lessonCorrect : {};
      if (!merged.unlockedLessons.includes(ALGORA_LESSONS[0].id)) merged.unlockedLessons.unshift(ALGORA_LESSONS[0].id);
      if (merged.xpDate !== todayKey()) {
        merged.xpToday = 0;
        merged.xpDate = todayKey();
      }
      return merged;
    } catch (error) {
      console.warn("ALGORA saqlangan ma’lumotini o‘qib bo‘lmadi:", error);
      return freshState();
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      showToast("Qurilmada saqlash imkoni bo‘lmadi. Brauzer xotirasini tekshiring.");
      console.error(error);
    }
  }

  function restoreHearts() {
    if (state.hearts >= 5) {
      state.hearts = 5;
      state.lastHeartAt = 0;
      return false;
    }
    if (!state.lastHeartAt) state.lastHeartAt = Date.now();
    const elapsed = Date.now() - state.lastHeartAt;
    const recovered = Math.floor(elapsed / HEART_INTERVAL);
    if (recovered > 0) {
      state.hearts = Math.min(5, state.hearts + recovered);
      state.lastHeartAt = state.hearts >= 5 ? 0 : state.lastHeartAt + recovered * HEART_INTERVAL;
      saveState();
      return true;
    }
    return false;
  }

  function addXP(amount) {
    if (state.xpDate !== todayKey()) {
      state.xpDate = todayKey();
      state.xpToday = 0;
    }
    state.xp += amount;
    state.xpToday += amount;
  }

  function updateStreak() {
    const today = todayKey();
    if (state.lastActiveDate === today) return;
    if (state.lastActiveDate === dateOffset(today, -1)) state.streak += 1;
    else state.streak = 1;
    state.lastActiveDate = today;
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  }

  function mascotSVG(mood = "hello", extraClass = "") {
    return `<svg class="mascot-svg mood-${mood} ${extraClass}" viewBox="0 0 220 190" role="img" aria-label="Do‘ppi kiygan ALGORA qaldirg‘ochi">
      <ellipse cx="108" cy="171" rx="58" ry="9" fill="rgba(19,65,86,.10)"/>
      <g class="bird-body">
        <path d="M88 118C64 128 48 147 32 155c7-19 11-37 6-53 19 6 39 9 58 2Z" fill="#07516d"/>
        <path d="M46 109c-13-5-22-15-29-28 19 7 34 6 50 0" fill="#0b83ae"/>
        <path d="M113 74c-5 14-20 24-29 37-10 12-8 31 2 43 13 16 39 17 58 6 17-10 24-32 18-50-5-17-23-33-49-36Z" fill="#0b5f7f"/>
        <path d="M111 108c-17 11-24 29-14 42 11 14 34 13 45-2 9-13-1-31-14-42-6-5-11-4-17 2Z" fill="#effaff"/>
        <path d="M132 116c17-9 34-4 44 8-14 0-24 9-30 20-8-8-13-17-14-28Z" fill="#0b83ae"/>
        <path d="M97 139c-6 8-13 16-20 20 15 2 29-3 40-10Z" fill="#083e59"/>
        <path d="M141 139c10 4 19 11 27 19-14-1-27-5-36-13Z" fill="#083e59"/>
        <path d="M150 83c10-10 22-13 33-9-8 4-12 11-14 18" fill="#0b5f7f"/>
        <circle cx="139" cy="83" r="24" fill="#0b5f7f"/>
        <path d="M157 85 185 94l-27 8c3-6 3-11-1-17Z" fill="#f3b84f"/>
        <circle cx="147" cy="78" r="3.1" fill="#fff"/>
        <circle cx="148" cy="78" r="1.6" fill="#123b53"/>
        <path class="eye-extra" d="M143 68q7-5 13 0" stroke="#083e59" stroke-width="2.5" stroke-linecap="round" fill="none"/>
        <path class="smile" d="M145 94q7 6 13 0" stroke="#083e59" stroke-width="2" stroke-linecap="round" fill="none"/>
        <path d="M91 156q-3 8-1 12m28-10q1 5 5 9" stroke="#e8a83e" stroke-width="3" stroke-linecap="round" fill="none"/>
      </g>
      <g class="doppi">
        <path d="M119 57q6-28 28-28t29 28Z" fill="#123e5c" stroke="#082f49" stroke-width="2"/>
        <path d="M117 57q29 9 61 0l-3 9q-29 10-55 0Z" fill="#0a759b" stroke="#082f49" stroke-width="2"/>
        <path d="M128 43l8 12m8-19 2 19m9-17-4 17m-25-5h38" stroke="#f3c66d" stroke-width="2" stroke-linecap="round" fill="none"/>
        <circle cx="147" cy="30" r="3" fill="#f3c66d"/>
      </g>
      <path class="cheek" d="M163 91q6-3 11 1" stroke="#f28d83" stroke-width="4" stroke-linecap="round" fill="none" opacity=".8"/>
    </svg>`;
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function playSound(kind) {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioContext) audioContext = new AudioCtx();
      if (audioContext.state === "suspended") audioContext.resume();
      const now = audioContext.currentTime;
      const notes = kind === "good" ? [660, 880] : kind === "finish" ? [523, 659, 784] : [220];
      notes.forEach((frequency, index) => {
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        oscillator.type = "sine";
        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(0.0001, now + index * 0.09);
        gain.gain.exponentialRampToValueAtTime(0.12, now + index * 0.09 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.09 + 0.18);
        oscillator.connect(gain);
        gain.connect(audioContext.destination);
        oscillator.start(now + index * 0.09);
        oscillator.stop(now + index * 0.09 + 0.2);
      });
    } catch (error) {
      // Audio qurilma tomonidan bloklansa, ilovaning asosiy ishlashi davom etadi.
    }
  }

  function launchConfetti() {
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < 34; i += 1) {
      const piece = document.createElement("i");
      piece.className = "confetti-piece";
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.animationDelay = `${Math.random() * 0.45}s`;
      piece.style.setProperty("--drift", `${Math.round(Math.random() * 150 - 75)}px`);
      piece.style.setProperty("--spin", `${Math.round(Math.random() * 720 - 360)}deg`);
      fragment.appendChild(piece);
    }
    confettiLayer.replaceChildren(fragment);
    confettiLayer.classList.add("active");
    setTimeout(() => {
      confettiLayer.classList.remove("active");
      confettiLayer.replaceChildren();
    }, 1900);
  }

  function applyTheme() {
    document.documentElement.dataset.theme = state.theme === "dark" ? "dark" : "light";
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.setAttribute("content", state.theme === "dark" ? "#102333" : "#087eae");
  }

  function heartsMarkup() {
    return Array.from({ length: 5 }, (_, index) => `<span class="heart ${index < state.hearts ? "filled" : "empty"}">♥</span>`).join("");
  }

  function renderHeader() {
    document.getElementById("header-xp").textContent = state.xp;
    document.getElementById("header-streak").textContent = state.streak;
    const heartBox = document.getElementById("header-hearts");
    heartBox.innerHTML = heartsMarkup();
    heartBox.title = state.hearts < 5 ? `Keyingi jon ${timeToNextHeart()} dan so‘ng tiklanadi` : "Barcha jonlar mavjud";
  }

  function timeToNextHeart() {
    if (state.hearts >= 5) return "—";
    const remaining = Math.max(0, HEART_INTERVAL - (Date.now() - (state.lastHeartAt || Date.now())));
    const minutes = Math.floor(remaining / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }

  function setView(view) {
    activeView = view;
    render();
  }

  function render() {
    restoreHearts();
    applyTheme();
    renderHeader();
    document.querySelectorAll(".nav-item").forEach((button) => {
      button.classList.toggle("active", button.dataset.nav === activeView);
    });
    nav.classList.toggle("nav-hidden", activeView === "lesson" || activeView === "complete");
    if (activeView === "lesson") main.innerHTML = renderLessonScreen();
    else if (activeView === "complete") main.innerHTML = renderCompleteScreen();
    else if (activeView === "profile") main.innerHTML = renderProfileScreen();
    else if (activeView === "ranking") main.innerHTML = renderRankingScreen();
    else main.innerHTML = renderLessonsScreen();
  }

  function renderLessonsScreen() {
    const total = ALGORA_LESSONS.length;
    const completed = state.completedLessons.length;
    const progress = Math.round((completed / total) * 100);
    const greeting = state.completedLessons.length === 0 ? "Bugun ilk qadamingizni qo‘ying!" : "Ajoyib! O‘rganishda davom eting.";
    let path = "";
    ALGORA_UNITS.forEach((unit, unitIndex) => {
      const lessons = ALGORA_LESSONS.filter((lesson) => lesson.unit === unit.id);
      const doneInUnit = lessons.filter((lesson) => state.completedLessons.includes(lesson.id)).length;
      path += `<section class="unit-section">
        <div class="unit-heading">
          <div class="unit-icon ${unit.color}">${unit.icon}</div>
          <div class="unit-heading-copy"><span class="eyebrow">${String(unitIndex + 1).padStart(2, "0")} — BO‘LIM</span><h2>${escapeHTML(unit.title)}</h2><p>${escapeHTML(unit.subtitle)}</p></div>
          <span class="unit-count">${doneInUnit}/${lessons.length}</span>
        </div>
        <div class="lesson-path">
          ${lessons.map((lesson, index) => {
            const isDone = state.completedLessons.includes(lesson.id);
            const isUnlocked = state.unlockedLessons.includes(lesson.id) || isDone;
            const globalIndex = ALGORA_LESSONS.findIndex((item) => item.id === lesson.id) + 1;
            return `<div class="path-row ${index % 2 ? "right" : "left"}">
              <span class="path-line" aria-hidden="true"></span>
              <button class="lesson-node ${isDone ? "done" : ""} ${!isUnlocked ? "locked" : ""} ${index % 2 ? "node-right" : "node-left"}" type="button" data-start-lesson="${lesson.id}" ${!isUnlocked ? "disabled" : ""} aria-label="${escapeHTML(lesson.title)} ${isDone ? "tugallangan" : isUnlocked ? "ochiq" : "yopiq"}">
                <span class="node-symbol">${isDone ? "✓" : !isUnlocked ? "🔒" : unit.icon}</span>
                <span class="node-text"><b>${escapeHTML(lesson.title)}</b><small>${escapeHTML(lesson.subtitle)}</small></span>
                <span class="node-number">${String(globalIndex).padStart(2, "0")}</span>
              </button>
              <span class="path-dot" aria-hidden="true"></span>
            </div>`;
          }).join("")}
        </div>
      </section>`;
    });

    return `<section class="welcome-card">
      <div class="welcome-copy"><span class="eyebrow light-eyebrow">SALOM, ${escapeHTML(state.name.toLocaleUpperCase("uz-UZ"))}!</span><h1>${greeting}</h1><p>Har kuni ozgina mashq — katta natija. Python olamiga qaldirg‘och bilan sayohat qiling.</p>
      <div class="welcome-progress"><div class="progress-label"><span>Umumiy rivojlanish</span><b>${progress}%</b></div><div class="progress-track"><span style="width:${progress}%"></span></div></div>
      </div><div class="welcome-mascot">${mascotSVG("hello")}<span class="speech-bubble">Birga uddalaymiz!</span></div>
    </section>
    <div class="section-title-row"><div><span class="eyebrow">SIZNING YO‘LINGIZ</span><h2>O‘rganish xaritasi</h2></div><span class="small-muted">${completed} / ${total} dars</span></div>
    ${state.hearts === 0 ? `<div class="notice-card heart-notice"><span>♥</span><div><b>Jonlaringiz tugadi</b><p>Har 30 daqiqada bitta jon tiklanadi. Keyingi jon: ${timeToNextHeart()}.</p></div></div>` : ""}
    ${path}
    <div class="end-note">${mascotSVG("happy", "tiny-mascot")} <span>Har bir katta yutuq kichik qadamdan boshlanadi.</span></div>`;
  }

  function renderLessonScreen() {
    if (!session) return renderLessonsScreen();
    const lesson = ALGORA_LESSONS.find((item) => item.id === session.lessonId);
    if (!lesson) return renderLessonsScreen();
    const question = lesson.questions[session.index];
    const progress = Math.round((session.index / lesson.questions.length) * 100);
    const unit = ALGORA_UNITS.find((item) => item.id === lesson.unit);
    let exercise = "";

    if (question.type === "mcq") {
      exercise = `${question.code ? `<pre class="code-card"><code>${escapeHTML(question.code)}</code></pre>` : ""}
        <div class="answer-list">${question.options.map((option, index) => `<button type="button" class="answer-option ${session.selectedOption === index ? "selected" : ""} ${session.answered && index === question.answer ? "correct-option" : ""}" data-option="${index}" ${session.answered ? "disabled" : ""}><span class="option-letter">${String.fromCharCode(65 + index)}</span><span>${escapeHTML(option)}</span>${session.answered && index === question.answer ? `<b class="option-check">✓</b>` : ""}</button>`).join("")}</div>`;
    } else if (question.type === "blocks") {
      const selectedSet = new Set(session.selectedBlocks);
      const assembled = session.selectedBlocks.map((index) => question.blocks[index]).join(question.joiner ?? " ");
      exercise = `<div class="block-workspace"><div class="workspace-label">KODINGIZ</div><pre class="assembled-code"><code>${escapeHTML(assembled || "Bloklarni shu yerga joylang…")}</code></pre>
        <div class="selected-blocks">${session.selectedBlocks.map((index) => `<button type="button" class="code-block chosen" data-remove-block="${index}" ${session.answered ? "disabled" : ""}>${escapeHTML(question.blocks[index])} <span>×</span></button>`).join("")}</div></div>
        <div class="workspace-label block-bank-label">KOD BLOKLARI</div><div class="block-bank">${question.blocks.map((block, index) => selectedSet.has(index) ? "" : `<button type="button" class="code-block" data-block="${index}" ${session.answered ? "disabled" : ""}>${escapeHTML(block)}</button>`).join("")}</div>`;
    } else {
      exercise = `<div class="starter-label">BOSHLANG‘ICH KOD</div><pre class="code-card starter-code"><code>${escapeHTML(question.starter)}</code></pre>
        <label class="starter-label" for="fix-answer">TO‘G‘RILANGAN KOD</label><textarea id="fix-answer" class="code-editor" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" ${session.answered ? "disabled" : ""}>${escapeHTML(session.codeInput ?? question.starter)}</textarea>`;
    }

    const feedback = session.answered ? `<div class="feedback-card ${session.lastCorrect ? "feedback-good" : "feedback-bad"}">
      <div class="feedback-icon">${session.lastCorrect ? "✓" : "!"}</div><div><b>${session.lastCorrect ? "Barakalla! To‘g‘ri javob." : "Bu safar xato bo‘ldi."}</b><p>${escapeHTML(question.explanation)}</p>
      ${!session.lastCorrect ? `<div class="expected-answer"><small>TO‘G‘RI JAVOB</small><code>${escapeHTML(getExpectedAnswer(question))}</code></div>` : ""}</div>
    </div>` : "";
    const buttonText = session.answered ? (state.hearts === 0 && !session.lastCorrect ? "Xaritaga qaytish" : session.index === lesson.questions.length - 1 ? "Darsni yakunlash" : "Davom etish") : "Tekshirish";

    return `<div class="lesson-topline"><button class="back-button" type="button" data-back>← <span>Yo‘lakka qaytish</span></button><div class="lesson-hearts">${heartsMarkup()}</div></div>
      <div class="lesson-progress-wrap"><div class="lesson-progress-track"><span style="width:${progress}%"></span></div><span>${session.index + 1} / ${lesson.questions.length}</span></div>
      <div class="lesson-intro"><span class="lesson-unit-tag">${unit ? unit.icon : "🐍"} ${escapeHTML(unit ? unit.title : "Python")}</span><h1>${escapeHTML(lesson.title)}</h1><p>${escapeHTML(lesson.subtitle)}</p></div>
      <section class="question-card ${session.answered && !session.lastCorrect ? "wrong-shake" : ""}">
        <div class="question-heading"><div class="question-mascot">${mascotSVG(session.answered ? (session.lastCorrect ? "happy" : "encourage") : "think")}</div><div class="question-text"><span class="eyebrow">${question.type === "mcq" ? "NATIJANI TOPING" : question.type === "blocks" ? "BLOKLARNI JOYLASHTIRING" : "KODNI TUZATING"}</span><h2>${escapeHTML(question.prompt)}</h2></div></div>
        <div class="exercise-area">${exercise}</div>
        ${feedback}
        <div class="question-actions">${!session.answered ? `<span class="hint-text">${question.type === "mcq" ? "Bitta javobni tanlang." : question.type === "blocks" ? "Bloklarni kerakli tartibda bosing." : "Kod maydonida tahrir qiling."}</span>` : `<span class="xp-earned ${session.lastCorrect ? "" : "muted"}">${session.lastCorrect ? "+10 XP" : "Jon -1"}</span>`}
          <button class="primary-button ${session.answered ? "continue-button" : ""}" type="button" data-check ${!session.answered && !canCheck(question) ? "disabled" : ""}>${buttonText} <span>→</span></button>
        </div>
      </section>
      <p class="lesson-footnote">${session.index === 0 ? "Shoshilmang — har bir savol yangi bilim beradi." : "Xato qilish ham o‘rganishning bir qismi."}</p>`;
  }

  function canCheck(question) {
    if (!session) return false;
    if (question.type === "mcq") return session.selectedOption !== null && session.selectedOption !== undefined;
    if (question.type === "blocks") return session.selectedBlocks.length > 0;
    return true;
  }

  function getExpectedAnswer(question) {
    if (question.type === "mcq") return question.options[question.answer];
    if (question.type === "blocks") return question.answer.join(question.joiner ?? " ");
    return question.answer;
  }

  function normalizeCode(value) {
    return String(value).replace(/\r/g, "").split("\n").map((line) => line.replace(/[ \t]+$/g, "")).join("\n").trim();
  }

  function startLesson(lessonId) {
    restoreHearts();
    if (state.hearts <= 0) {
      showToast(`Hozircha jon qolmadi. Keyingi jon ${timeToNextHeart()} dan so‘ng tiklanadi.`);
      render();
      return;
    }
    const lesson = ALGORA_LESSONS.find((item) => item.id === lessonId);
    if (!lesson) return;
    if (!state.unlockedLessons.includes(lessonId) && !state.completedLessons.includes(lessonId)) {
      showToast("Bu dars hali ochilmagan. Avval oldingi darsni yakunlang.");
      return;
    }
    session = { lessonId, index: 0, selectedOption: null, selectedBlocks: [], codeInput: null, answered: false, lastCorrect: false, correctCount: 0 };
    activeView = "lesson";
    render();
    playSound("start");
  }

  function submitAnswer() {
    if (!session) return;
    if (session.answered) {
      if (state.hearts === 0 && !session.lastCorrect) {
        session = null;
        setView("lessons");
        return;
      }
      continueLesson();
      return;
    }
    const lesson = ALGORA_LESSONS.find((item) => item.id === session.lessonId);
    const question = lesson.questions[session.index];
    let correct = false;
    if (question.type === "mcq") {
      if (session.selectedOption === null || session.selectedOption === undefined) return showToast("Avval javob variantini tanlang.");
      correct = session.selectedOption === question.answer;
    } else if (question.type === "blocks") {
      if (!session.selectedBlocks.length) return showToast("Avval kod bloklarini tanlang.");
      const built = session.selectedBlocks.map((index) => question.blocks[index]).join(question.joiner ?? " ");
      const expected = question.answer.join(question.joiner ?? " ");
      correct = normalizeCode(built) === normalizeCode(expected);
    } else {
      const editor = document.getElementById("fix-answer");
      session.codeInput = editor ? editor.value : (session.codeInput ?? question.starter);
      correct = normalizeCode(session.codeInput) === normalizeCode(question.answer);
    }

    session.answered = true;
    session.lastCorrect = correct;
    if (correct) {
      session.correctCount += 1;
      const awardKey = `${session.lessonId}:${session.index}`;
      if (!state.answeredQuestions[awardKey]) {
        state.answeredQuestions[awardKey] = true;
        addXP(10);
      }
      playSound("good");
      launchConfetti();
    } else {
      if (state.hearts > 0) {
        state.hearts -= 1;
        if (state.hearts < 5 && !state.lastHeartAt) state.lastHeartAt = Date.now();
      }
      playSound("bad");
    }
    saveState();
    render();
  }

  function continueLesson() {
    const lesson = ALGORA_LESSONS.find((item) => item.id === session.lessonId);
    if (session.index < lesson.questions.length - 1) {
      session.index += 1;
      session.selectedOption = null;
      session.selectedBlocks = [];
      session.codeInput = null;
      session.answered = false;
      session.lastCorrect = false;
      render();
    } else {
      finishLesson(lesson);
    }
  }

  function finishLesson(lesson) {
    const firstCompletion = !state.completedLessons.includes(lesson.id);
    if (firstCompletion) {
      state.completedLessons.push(lesson.id);
      addXP(25);
      updateStreak();
      const index = ALGORA_LESSONS.findIndex((item) => item.id === lesson.id);
      const nextLesson = ALGORA_LESSONS[index + 1];
      if (nextLesson && !state.unlockedLessons.includes(nextLesson.id)) state.unlockedLessons.push(nextLesson.id);
    }
    state.lessonCorrect[lesson.id] = Math.max(Number(state.lessonCorrect[lesson.id]) || 0, session.correctCount);
    const result = { title: lesson.title, correct: session.correctCount, total: lesson.questions.length, firstCompletion };
    session = null;
    saveState();
    activeView = "complete";
    window.algoraLastResult = result;
    playSound("finish");
    launchConfetti();
    render();
  }

  function renderCompleteScreen() {
    const result = window.algoraLastResult || { title: "Dars", correct: 0, total: 0, firstCompletion: false };
    const hasNext = state.completedLessons.length < ALGORA_LESSONS.length;
    const nextLesson = ALGORA_LESSONS.find((lesson) => !state.completedLessons.includes(lesson.id));
    return `<section class="complete-screen"><div class="complete-glow"></div><div class="complete-mascot">${mascotSVG("happy")}</div><span class="eyebrow">${result.firstCompletion ? "YANGI BOSQICH OCHILDI" : "MASHQ YAKUNLANDI"}</span><h1>${result.firstCompletion ? "Ajoyib natija!" : "Yana bir bor zo‘r!"}</h1><p class="complete-subtitle">${escapeHTML(result.title)} darsini yakunladingiz.</p>
      <div class="result-stats"><div><b>${result.correct}/${result.total}</b><span>To‘g‘ri javob</span></div><div><b>${result.firstCompletion ? "+25" : "+0"}</b><span>Yakunlash XP</span></div><div><b>${state.streak} 🔥</b><span>Kunlik seriya</span></div></div>
      <div class="complete-message">${result.firstCompletion ? "Bilimingiz yana bir pog‘onaga ko‘tarildi. Keyingi dars sizni kutmoqda!" : "Mashqni takrorlash bilimni mustahkamlaydi."}</div>
      <button class="primary-button wide-button" type="button" data-back>${hasNext && nextLesson ? "Xaritaga qaytish" : "Barcha darslarni ko‘rish"} <span>→</span></button>
      ${hasNext && nextLesson ? `<button class="text-button" type="button" data-start-lesson="${nextLesson.id}">Keyingi dars: ${escapeHTML(nextLesson.title)}</button>` : `<div class="mastery-badge">🏅 Python boshlang‘ich yo‘nalishi tugallandi!</div>`}
      </section>`;
  }

  function getBadges() {
    return [
      { icon: "🌱", title: "Birinchi qadam", desc: "Birinchi darsni tugating", done: state.completedLessons.length >= 1 },
      { icon: "⚡", title: "Tezkor o‘quvchi", desc: "100 XP to‘plang", done: state.xp >= 100 },
      { icon: "🔥", title: "Uzluksiz", desc: "3 kunlik seriyaga erishing", done: state.streak >= 3 },
      { icon: "📚", title: "Bilim izlovchi", desc: "5 ta darsni tugating", done: state.completedLessons.length >= 5 },
      { icon: "🐍", title: "Python sayyohi", desc: "Barcha 20 darsni tugating", done: state.completedLessons.length >= ALGORA_LESSONS.length }
    ];
  }

  function renderProfileScreen() {
    const badges = getBadges();
    const progress = Math.round((state.completedLessons.length / ALGORA_LESSONS.length) * 100);
    return `<section class="page-heading"><span class="eyebrow">SHAXSIY MAYDON</span><h1>Profil</h1><p>Yutuqlaringiz va o‘rganish odatlaringiz.</p></section>
      <section class="profile-hero"><div class="profile-avatar">${mascotSVG("happy")}</div><div class="profile-name-wrap"><span class="eyebrow">ALGORA O‘QUVCHISI</span><h2>${escapeHTML(state.name)}</h2><button class="text-button edit-name" type="button" data-edit-name>Ismni o‘zgartirish ✎</button></div><button class="theme-toggle" type="button" data-theme-toggle aria-label="Rang mavzusini almashtirish">${state.theme === "dark" ? "☀️" : "🌙"}<span>${state.theme === "dark" ? "Yorug‘" : "Tungi"} rejim</span></button></section>
      <div class="stats-grid"><div class="stat-card"><span class="stat-card-icon">✦</span><b>${state.xp}</b><small>Jami XP</small></div><div class="stat-card"><span class="stat-card-icon">🔥</span><b>${state.streak}</b><small>Kunlik seriya</small></div><div class="stat-card"><span class="stat-card-icon">♥</span><b>${state.hearts}/5</b><small>Qolgan jonlar</small></div><div class="stat-card"><span class="stat-card-icon">📘</span><b>${state.completedLessons.length}/${ALGORA_LESSONS.length}</b><small>Tugallangan dars</small></div></div>
      <section class="profile-section"><div class="section-title-row"><div><span class="eyebrow">RIVOJLANISH</span><h2>Python yo‘li</h2></div><b class="progress-number">${progress}%</b></div><div class="large-progress"><span style="width:${progress}%"></span></div><p class="muted-copy">${state.completedLessons.length} ta dars yakunlangan. Har bir dars sizni maqsadga yaqinlashtiradi.</p></section>
      <section class="profile-section"><div class="section-title-row"><div><span class="eyebrow">MUKOFOTLAR</span><h2>Yutuqlar</h2></div><span class="small-muted">${badges.filter((badge) => badge.done).length}/${badges.length}</span></div><div class="badges-grid">${badges.map((badge) => `<div class="badge-card ${badge.done ? "earned" : "locked-badge"}"><span>${badge.icon}</span><b>${badge.title}</b><small>${badge.desc}</small>${badge.done ? `<em>Olingan ✓</em>` : `<em>Hali olinmagan</em>`}</div>`).join("")}</div></section>
      <section class="profile-section settings-section"><div class="section-title-row"><div><span class="eyebrow">SOZLAMALAR</span><h2>Ilova sozlamalari</h2></div></div><div class="settings-row"><div><b>Ovoz effektlari</b><small>Javoblar uchun mayin tovushlar</small></div><span class="setting-status">Yoqilgan</span></div><div class="settings-row"><div><b>Ma’lumotlar</b><small>Progress ushbu qurilmada saqlanadi</small></div><span class="setting-status">LocalStorage</span></div><button class="danger-button" type="button" data-reset>Progressni boshidan boshlash</button></section>`;
  }

  function renderRankingScreen() {
    const players = [
      { name: "Ziyoda", xp: 420, avatar: "🌷" },
      { name: "Javohir", xp: 360, avatar: "🧑🏻‍💻" },
      { name: "Madina", xp: 295, avatar: "🌟" },
      { name: "Sardor", xp: 230, avatar: "🚀" },
      { name: "Kamola", xp: 180, avatar: "📚" },
      { name: "Aziz", xp: 95, avatar: "🦊" }
    ];
    players.push({ name: state.name, xp: state.xp, avatar: "🐦", isUser: true });
    players.sort((a, b) => b.xp - a.xp);
    const myRank = players.findIndex((player) => player.isUser) + 1;
    return `<section class="page-heading"><span class="eyebrow">BILIM MAYDONI</span><h1>Reyting</h1><p>XP to‘plang va o‘z natijangizni kuzating.</p></section>
      <section class="ranking-banner"><div><span class="eyebrow light-eyebrow">SIZNING O‘RNINGIZ</span><b>#${myRank}</b><p>${state.xp} tajriba balli bilan davom eting!</p></div><div class="ranking-trophy">🏆</div></section>
      <section class="ranking-list-card"><div class="ranking-list-heading"><div><span class="eyebrow">ALGORA JAMOASI</span><h2>Haftalik jadval</h2></div><span class="small-muted">🏅 Top ${players.length}</span></div>
      ${players.map((player, index) => `<div class="ranking-row ${player.isUser ? "my-ranking" : ""}"><span class="rank-number ${index < 3 ? `rank-${index + 1}` : ""}">${index + 1}</span><span class="rank-avatar">${player.avatar}</span><div class="rank-name"><b>${escapeHTML(player.name)}${player.isUser ? " (siz)" : ""}</b><small>${player.isUser ? "Shaxsiy natijangiz" : "ALGORA o‘quvchisi"}</small></div><b class="rank-xp">${player.xp} XP</b></div>`).join("")}
      </section><p class="ranking-disclaimer">Bu jadval namuna ishtirokchilari bilan qurilmangizda ko‘rsatiladi. Haqiqiy onlayn reyting uchun server va foydalanuvchi akkauntlari kerak bo‘ladi.</p>`;
  }

  function handleClick(event) {
    const target = event.target.closest("button");
    if (!target) return;
    if (target.dataset.nav) {
      session = null;
      setView(target.dataset.nav);
      return;
    }
    if (target.hasAttribute("data-start-lesson")) {
      startLesson(target.dataset.startLesson);
      return;
    }
    if (target.hasAttribute("data-back")) {
      session = null;
      setView("lessons");
      return;
    }
    if (target.hasAttribute("data-option") && session && !session.answered) {
      session.selectedOption = Number(target.dataset.option);
      render();
      return;
    }
    if (target.hasAttribute("data-block") && session && !session.answered) {
      session.selectedBlocks.push(Number(target.dataset.block));
      render();
      return;
    }
    if (target.hasAttribute("data-remove-block") && session && !session.answered) {
      const removeIndex = session.selectedBlocks.lastIndexOf(Number(target.dataset.removeBlock));
      if (removeIndex >= 0) session.selectedBlocks.splice(removeIndex, 1);
      render();
      return;
    }
    if (target.hasAttribute("data-check")) {
      submitAnswer();
      return;
    }
    if (target.hasAttribute("data-theme-toggle")) {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      render();
      return;
    }
    if (target.hasAttribute("data-edit-name")) {
      const current = state.name;
      const proposed = window.prompt("Ismingizni kiriting:", current);
      if (proposed !== null) {
        const clean = proposed.trim().slice(0, 24);
        if (clean) {
          state.name = clean;
          saveState();
          render();
          showToast("Ismingiz yangilandi.");
        } else showToast("Ism bo‘sh bo‘lmasligi kerak.");
      }
      return;
    }
    if (target.hasAttribute("data-reset")) {
      const confirmed = window.confirm("Barcha XP, darslar va yutuqlarni boshidan boshlaysizmi?");
      if (confirmed) {
        state = freshState();
        session = null;
        saveState();
        setView("lessons");
        showToast("Yangi sayohat boshlandi!");
      }
    }
  }

  main.addEventListener("click", handleClick);
  nav.addEventListener("click", handleClick);

  function boot() {
    restoreHearts();
    render();
    if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("service-worker.js").catch((error) => console.warn("PWA oflayn keshi ishga tushmadi:", error));
      });
    }
    setInterval(() => {
      const changed = restoreHearts();
      if (changed || state.hearts < 5) renderHeader();
    }, 1000);
  }

  boot();
})();
