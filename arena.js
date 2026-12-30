const $ = (id) => document.getElementById(id);

const copy = {
  ar: {
    title: "التحديات واللعب",
    subtitle: "تحديات آمنة وأسئلة رياضية خفيفة — بدون ترتيب للأجسام أو ضغط.",
    weekly: "تحدي الأسبوع",
    weeklyDesc: "سجّل جلساتك الرياضية بانتظام، واحتفل بالتقدم خطوة بخطوة.",
    sessions: "جلسات مسجلة",
    quizTitle: "اختبر معلوماتك",
    clubTitle: "مدير النادي المصغّر",
    clubDesc: "طوّر ناديك الافتراضي بالنقاط التي تكسبها من الإجابات الصحيحة.",
    level: "مستوى النادي:", points: "نقاط التقدم:", upgrade: "طوّر النادي (5 نقاط)",
    next: "سؤال جديد", correct: "إجابة صحيحة! ", wrong: "حاول مرة أخرى في السؤال القادم. ",
    need: "اجمع نقاطًا من الإجابات الصحيحة أولًا.", upgraded: "تم تطوير ناديك الافتراضي!",
    question: "سؤال", noCount: "تابع جلساتك من صفحة السجل",
    coachIntro: "إرشادات عامة تساعدك على تنظيم نشاطك بأمان.", coachChoose: "اختر موضوعًا", coachButton: "اعرض الإرشاد",
    coach: { start: "ابدأ بهدوء، اختر نشاطًا يناسب يومك، وخذ فترات راحة عند الحاجة. لا تقارن تقدمك بالآخرين.", recovery: "النوم والراحة وشرب الماء بانتظام عناصر مهمة للتعافي. إذا شعرت بألم غير معتاد فتوقف واطلب المساعدة المناسبة.", technique: "ابدأ بتعلم الحركة دون استعجال، وحافظ على التحكم والوضعية المريحة. اطلب من مدرب مؤهل مراجعة التقنية عند استخدام معدات جديدة." },
    academyIntro: "تعلم أساسيات الحركة والتعافي.", lessonNames: { warmup: "الإحماء", form: "التقنية", recovery: "التعافي" }, lessons: { warmup: "الإحماء: ابدأ بحركة خفيفة وتدرج قبل النشاط، ولا تحاول الوصول لأقصى مجهود فجأة.", form: "التقنية: تحرك بتحكم، وتوقف إذا فقدت القدرة على أداء الحركة براحة. اطلب المساعدة عند عدم التأكد.", recovery: "التعافي: خصص وقتًا للراحة والنوم، واهتم بالماء والوجبات المتوازنة دون قواعد قاسية." },
    teamIntro: "تحدٍ محلي بسيط يمكنك إنجازه مع أصدقائك خارج التطبيق.", teamMission: "أنجزت نشاطًا آمنًا هذا الأسبوع", teamDone: "تم تسجيل إنجازك على هذا الجهاز.", teamPending: "ضع علامة عند إكمال المهمة.", teamLocal: "التقدم محفوظ على هذا الجهاز فقط، وليس نظام فرق أو مزامنة عبر الإنترنت."
  },
  en: {
    title: "Challenges & Games",
    subtitle: "Friendly fitness quizzes and safe challenges — no body rankings or pressure.",
    weekly: "Weekly challenge",
    weeklyDesc: "Log your activity consistently and celebrate progress one step at a time.",
    sessions: "logged sessions",
    quizTitle: "Test your knowledge",
    clubTitle: "Mini Gym Manager",
    clubDesc: "Upgrade your virtual gym with points earned from correct answers.",
    level: "Club level:", points: "Progress points:", upgrade: "Upgrade club (5 points)",
    next: "Next question", correct: "Correct! ", wrong: "Try again on the next question. ",
    need: "Earn points from correct answers first.", upgraded: "Your virtual club has been upgraded!",
    question: "Question", noCount: "Track sessions from the History page",
    coachIntro: "General guidance to help organize activity safely.", coachChoose: "Choose a topic", coachButton: "Show guidance",
    coach: { start: "Start gently, choose an activity that suits the day, and take breaks when needed. Do not compare your progress with others.", recovery: "Sleep, rest and regular hydration support recovery. If you feel unusual pain, stop and seek appropriate help.", technique: "Learn movements without rushing and stay in control. Ask a qualified coach to review technique when using unfamiliar equipment." },
    academyIntro: "Learn movement and recovery basics.", lessonNames: { warmup: "Warm-up", form: "Technique", recovery: "Recovery" }, lessons: { warmup: "Warm-up: Begin with light movement and build up gradually. Avoid sudden maximal effort.", form: "Technique: Move with control and stop if you cannot perform the movement comfortably. Ask for help if unsure.", recovery: "Recovery: Make room for rest and sleep, drink water and eat balanced meals without rigid rules." },
    teamIntro: "A simple local challenge you can do with friends offline.", teamMission: "I completed a safe activity this week", teamDone: "Your progress is saved on this device.", teamPending: "Check this when you complete the mission.", teamLocal: "Progress is stored only on this device; this is not an online team or sync system."
  }
};

const questions = {
  ar: [
    { q: "أي جزء يربط العظام ببعضها عند المفصل؟", a: ["الأربطة", "الأوتار", "العضلات"], correct: 0, why: "الأربطة تربط العظام ببعضها وتساعد على ثبات المفصل." },
    { q: "ما فائدة الإحماء قبل النشاط؟", a: ["تهيئة الجسم تدريجيًا", "زيادة التعب", "إلغاء الراحة"], correct: 0, why: "الإحماء يهيئ الجسم للحركة بشكل تدريجي." },
    { q: "أي عنصر مهم للتعافي بعد التمرين؟", a: ["النوم والراحة", "تجاهل التعب", "منع شرب الماء"], correct: 0, why: "النوم والراحة جزء مهم من التعافي." },
    { q: "ما التصرف الأفضل عند الشعور بألم غير معتاد؟", a: ["التوقف وطلب المساعدة", "زيادة الشدة", "تجاهله دائمًا"], correct: 0, why: "الأفضل التوقف وطلب المساعدة المناسبة بدل تجاهل الألم." },
    { q: "لماذا نشرب الماء أثناء اليوم؟", a: ["لدعم وظائف الجسم", "لإلغاء الحاجة للطعام", "لمنع النوم"], correct: 0, why: "الماء مهم لوظائف الجسم الطبيعية." }
  ],
  en: [
    { q: "Which structure connects bones at a joint?", a: ["Ligaments", "Tendons", "Muscles"], correct: 0, why: "Ligaments connect bones and help stabilize joints." },
    { q: "What is the purpose of warming up?", a: ["Prepare the body gradually", "Increase fatigue", "Remove the need for rest"], correct: 0, why: "A warm-up prepares the body for movement gradually." },
    { q: "What supports recovery after activity?", a: ["Sleep and rest", "Ignoring fatigue", "Avoiding water"], correct: 0, why: "Sleep and rest are important parts of recovery." },
    { q: "What should you do if you feel unusual pain?", a: ["Stop and seek appropriate help", "Increase intensity", "Always ignore it"], correct: 0, why: "Stop and seek appropriate help instead of ignoring pain." },
    { q: "Why is drinking water throughout the day important?", a: ["It supports normal body functions", "It replaces meals", "It prevents sleep"], correct: 0, why: "Water supports normal body functions." }
  ]
};

let lang = document.documentElement.lang === "en" ? "en" : "ar";
let qIndex = 0;
let answered = false;
let state;
try { state = JSON.parse(localStorage.getItem("ic_arena_state") || '{"points":0,"level":1}'); }
catch { state = { points: 0, level: 1 }; }
if (!Number.isFinite(state.points) || state.points < 0) state.points = 0;
if (!Number.isFinite(state.level) || state.level < 1) state.level = 1;

function saveState() { localStorage.setItem("ic_arena_state", JSON.stringify(state)); }
function renderState() {
  $("clubLevel").textContent = state.level;
  $("clubPoints").textContent = state.points;
}
function renderQuiz() {
  const q = questions[lang][qIndex];
  $("quizQuestion").textContent = q.q;
  $("quizAnswers").innerHTML = q.a.map((answer, i) => `<button class="btn secondary" type="button" data-answer="${i}" ${answered ? "disabled" : ""}>${answer}</button>`).join("");
  $("quizFeedback").textContent = "";
}
function renderSessions() {
  const count = Number(window.ironClubGetWorkoutCount?.() ?? 0);
  const text = copy[lang];
  $("arenaSessions").textContent = `${count} ${text.sessions}`;
  $("arenaProgress").style.width = `${Math.min(100, count / 3 * 100)}%`;
}
function applyArenaLanguage() {
  const t = copy[lang];
  const heading = document.querySelector('#arenaPage .page-heading h1');
  const subtitle = document.querySelector('#arenaPage .page-heading .muted');
  const cards = document.querySelectorAll('#arenaPage .panel h2');
  if (heading) heading.textContent = t.title;
  if (subtitle) subtitle.textContent = t.subtitle;
  if (cards[0]) cards[0].textContent = t.weekly;
  if (cards[1]) cards[1].textContent = t.quizTitle;
  if (cards[2]) cards[2].textContent = t.clubTitle;
  const paragraphs = document.querySelectorAll('#arenaPage .panel .muted');
  if (paragraphs[0]) paragraphs[0].textContent = t.weeklyDesc;
  if (paragraphs[1]) paragraphs[1].textContent = t.clubDesc;
  const level = document.querySelector('#arenaPage .panel:nth-child(3) strong');
  if (level) level.firstChild.textContent = `${t.level} `;
  const points = document.querySelector('#arenaPage .panel:nth-child(3) p');
  if (points) points.firstChild.textContent = `${t.points} `;
  $("nextQuiz").textContent = t.next;
  $("upgradeClub").textContent = t.upgrade;
  $("coachIntro").textContent = t.coachIntro;
  $("coachAdviceBtn").textContent = t.coachButton;
  $("academyIntro").textContent = t.academyIntro;
  document.querySelectorAll("[data-lesson]").forEach((button) => {
    button.textContent = t.lessonNames[button.dataset.lesson];
  });
  $("teamIntro").textContent = t.teamIntro;
  $("teamMissionLabel").textContent = t.teamMission;
  $("teamLocalNote").textContent = t.teamLocal;
  renderTeamProgress();
  renderQuiz();
  renderSessions();
}

$("quizAnswers").addEventListener("click", (event) => {
  const button = event.target.closest("[data-answer]");
  if (!button || answered) return;
  answered = true;
  const q = questions[lang][qIndex];
  const isCorrect = Number(button.dataset.answer) === q.correct;
  $("quizFeedback").textContent = `${isCorrect ? copy[lang].correct : copy[lang].wrong}${q.why}`;
  if (isCorrect) {
    state.points += 2;
    saveState();
    renderState();
  }
  renderQuiz();
  [...$("quizAnswers").querySelectorAll("button")].forEach((button, i) => {
    button.disabled = true;
    if (i === q.correct) button.textContent += " ✓";
  });
});

$("nextQuiz").addEventListener("click", () => {
  qIndex = (qIndex + 1) % questions[lang].length;
  answered = false;
  renderQuiz();
});

$("upgradeClub").addEventListener("click", () => {
  if (state.points < 5) {
    $("clubMessage").textContent = copy[lang].need;
    return;
  }
  state.points -= 5;
  state.level += 1;
  saveState();
  renderState();
  $("clubMessage").textContent = copy[lang].upgraded;
});


const coachAdvice = $("coachAdvice");
$("coachAdviceBtn").addEventListener("click", () => {
  coachAdvice.textContent = copy[lang].coach[$("coachFocus").value] || copy[lang].coach.start;
});

document.querySelectorAll("[data-lesson]").forEach((button) => {
  button.addEventListener("click", () => {
    $("academyLesson").textContent = copy[lang].lessons[button.dataset.lesson] || "";
  });
});

function renderTeamProgress() {
  const done = localStorage.getItem("ic_team_mission_done") === "true";
  $("teamMissionDone").checked = done;
  $("teamProgress").textContent = done ? copy[lang].teamDone : copy[lang].teamPending;
}
$("teamMissionDone").addEventListener("change", (event) => {
  localStorage.setItem("ic_team_mission_done", String(event.target.checked));
  renderTeamProgress();
});

window.addEventListener("ic-language-changed", (event) => {
  lang = event.detail?.lang === "en" ? "en" : "ar";
  answered = false;
  applyArenaLanguage();
});
window.addEventListener("ic-workouts-updated", renderSessions);
renderState();
applyArenaLanguage();
