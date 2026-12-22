const STORE_KEY = "gaozhong-biology-quiz-v1";
const ACCOUNT_STORE_PREFIX = "gaozhong-biology-quiz-user-";
const AI_STORE_KEY = "gaozhong-biology-ai-config-v1";
const AUTH_STORE_KEY = "gaozhong-biology-auth-v1";
const TYPE_LABELS = { choice: "单选", multi: "多选", judge: "判断", fill: "填空", code: "解答" };

const els = {
  chapter: document.querySelector("#chapterSelect"),
  type: document.querySelector("#typeSelect"),
  choiceMode: document.querySelector("#choiceModeSelect"),
  hideAnswered: document.querySelector("#hideAnswered"),
  autoNext: document.querySelector("#autoNext"),
  question: document.querySelector("#questionText"),
  answer: document.querySelector("#answerArea"),
  result: document.querySelector("#resultBox"),
  list: document.querySelector("#questionList"),
  listCount: document.querySelector("#listCount"),
  badgeType: document.querySelector("#badgeType"),
  badgeChapter: document.querySelector("#badgeChapter"),
  position: document.querySelector("#positionText"),
  roundText: document.querySelector("#roundText"),
  roundBar: document.querySelector("#roundBar"),
  statTotal: document.querySelector("#statTotal"),
  statDone: document.querySelector("#statDone"),
  statWrong: document.querySelector("#statWrong"),
  statFavorite: document.querySelector("#statFavorite"),
  statRate: document.querySelector("#statRate"),
  sequential: document.querySelector("#modeSequential"),
  random: document.querySelector("#modeRandom"),
  favoriteMode: document.querySelector("#modeFavorite"),
  wrong: document.querySelector("#modeWrong"),
  wrongHistoryPanel: document.querySelector("#wrongHistoryPanel"),
  wrongHistoryList: document.querySelector("#wrongHistoryList"),
  wrongHistorySummary: document.querySelector("#wrongHistorySummary"),
  resetRound: document.querySelector("#resetRound"),
  clearStats: document.querySelector("#clearStats"),
  prev: document.querySelector("#prevBtn"),
  next: document.querySelector("#nextBtn"),
  check: document.querySelector("#checkBtn"),
  favorite: document.querySelector("#favoriteBtn"),
  show: document.querySelector("#showAnswerBtn"),
  askCurrent: document.querySelector("#askCurrentBtn"),
  aiConfigToggle: document.querySelector("#aiConfigToggle"),
  aiConfig: document.querySelector("#aiConfig"),
  aiBaseUrl: document.querySelector("#aiBaseUrl"),
  aiModel: document.querySelector("#aiModel"),
  aiKey: document.querySelector("#aiKey"),
  saveAiConfig: document.querySelector("#saveAiConfig"),
  clearAiConfig: document.querySelector("#clearAiConfig"),
  aiMessages: document.querySelector("#aiMessages"),
  aiInput: document.querySelector("#aiInput"),
  sendAi: document.querySelector("#sendAiBtn"),
  copyPrompt: document.querySelector("#copyPromptBtn"),
  authStatus: document.querySelector("#authStatus"),
  loginOpen: document.querySelector("#loginOpenBtn"),
  logout: document.querySelector("#logoutBtn"),
  authModal: document.querySelector("#authModal"),
  authClose: document.querySelector("#authCloseBtn"),
  authUsername: document.querySelector("#authUsername"),
  authPassword: document.querySelector("#authPassword"),
  authMessage: document.querySelector("#authMessage"),
  login: document.querySelector("#loginBtn"),
  register: document.querySelector("#registerBtn"),
};

let auth = loadAuth();
let state = loadState();
let aiConfig = loadAiConfig();
let syncTimer = null;
let isApplyingRemoteState = false;
let viewMode = "practice";
let mode = "sequential";
let pool = [];
let index = 0;

function loadState() {
  return loadStateFromKey(currentStateKey());
}

function loadStateFromKey(key) {
  const fallback = { records: {}, roundAnswered: [], favorites: [] };
  try {
    return { ...fallback, ...JSON.parse(localStorage.getItem(key) || "{}") };
  } catch {
    return fallback;
  }
}

function saveState() {
  localStorage.setItem(currentStateKey(), JSON.stringify(state));
  queueHistorySync();
}

function currentStateKey() {
  return auth.token && auth.username ? `${ACCOUNT_STORE_PREFIX}${auth.username}` : STORE_KEY;
}

function loadAuth() {
  const fallback = { token: "", username: "" };
  try {
    return { ...fallback, ...JSON.parse(localStorage.getItem(AUTH_STORE_KEY) || "{}") };
  } catch {
    return fallback;
  }
}

function saveAuth() {
  if (auth.token) {
    localStorage.setItem(AUTH_STORE_KEY, JSON.stringify(auth));
  } else {
    localStorage.removeItem(AUTH_STORE_KEY);
  }
}

function loadAiConfig() {
  const fallback = { baseUrl: "https://ark.cn-beijing.volces.com/api/v3", model: "doubao-seed-2-0-mini-260215", apiKey: "" };
  try {
    const saved = JSON.parse(localStorage.getItem(AI_STORE_KEY) || "{}");
    const result = { ...fallback, ...saved, apiKey: "" };

    return result;
  } catch {
    return fallback;
  }
}

function saveAiConfig() {
  localStorage.setItem(AI_STORE_KEY, JSON.stringify({
    baseUrl: aiConfig.baseUrl,
    model: aiConfig.model,
  }));
}

async function init() {
  const chapters = ["all", ...new Set(window.BIOLOGY_QUESTIONS.map(q => q.chapter))];
  els.chapter.innerHTML = chapters.map(ch => `<option value="${escapeAttr(ch)}">${ch === "all" ? "全部章节" : escapeHtml(ch)}</option>`).join("");
  fillAiConfig();
  bind();
  updateAuthUi();
  if (isLoggedIn()) {
    unlockApp();
    rebuildPool();
  } else {
    requireAuth();
  }
}

function bind() {
  els.chapter.addEventListener("change", rebuildPool);
  els.type.addEventListener("change", rebuildPool);
  els.choiceMode.addEventListener("change", render);
  els.hideAnswered.addEventListener("change", rebuildPool);
  document.querySelector(".button-grid").addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.dataset.view === "wrongbook") {
      event.preventDefault();
      setViewMode("wrongbook");
      return;
    }
    if (button.dataset.mode) {
      event.preventDefault();
      setMode(button.dataset.mode);
    }
  });
  els.resetRound.addEventListener("click", () => {
    state.roundAnswered = [];
    saveState();
    rebuildPool();
  });
  els.clearStats.addEventListener("click", () => {
    if (!confirm("清空正确率、错题和本轮进度？")) return;
    state = { records: {}, roundAnswered: [], favorites: state.favorites || [] };
    saveState();
    rebuildPool();
  });
  els.prev.addEventListener("click", () => move(-1));
  els.next.addEventListener("click", () => move(1));
  els.check.addEventListener("click", checkCurrent);
  els.favorite.addEventListener("click", toggleCurrentFavorite);
  els.show.addEventListener("click", revealCurrentAnswer);
  els.askCurrent.addEventListener("click", () => {
    els.aiInput.value = buildQuestionPrompt("请讲懂这道题：为什么答案是这样，考试怎么记，容易错在哪里。");
    els.aiInput.focus();
  });

  els.aiConfigToggle.addEventListener("click", () => els.aiConfig.classList.toggle("hidden"));
  els.saveAiConfig.addEventListener("click", () => {
    aiConfig = {
      baseUrl: els.aiBaseUrl.value.trim() || 'https://ark.cn-beijing.volces.com/api/v3',
      model: els.aiModel.value.trim() || 'doubao-seed-2-0-mini-260215',
      apiKey: els.aiKey.value.trim(),
    };
    saveAiConfig();
    addAiMessage("ai", "配置已保存。");
  });
  els.clearAiConfig.addEventListener("click", () => {
    aiConfig = { baseUrl: "https://ark.cn-beijing.volces.com/api/v3", model: "doubao-seed-2-0-mini-260215", apiKey: "" };
    localStorage.removeItem(AI_STORE_KEY);
    fillAiConfig();
    addAiMessage("ai", "配置已清除。");
  });
  els.sendAi.addEventListener("click", sendAiQuestion);
  els.copyPrompt.addEventListener("click", copyAiPrompt);
  els.loginOpen.addEventListener("click", openAuthModal);
  els.authClose.addEventListener("click", closeAuthModal);
  els.authModal.addEventListener("click", event => {
    if (event.target === els.authModal) closeAuthModal();
  });
  els.login.addEventListener("click", () => submitAuth("login"));
  els.register.addEventListener("click", () => submitAuth("register"));
  els.logout.addEventListener("click", logout);
  els.authPassword.addEventListener("keydown", event => {
    if (event.key === "Enter") submitAuth("login");
  });
  document.addEventListener("keydown", handlePracticeEnter);
  document.querySelectorAll(".ai-quick button").forEach(btn => {
    btn.addEventListener("click", () => {
      els.aiInput.value = buildQuestionPrompt(btn.dataset.prompt || "请讲解这道题。");
      els.aiInput.focus();
    });
  });
}

function fillAiConfig() {
  els.aiBaseUrl.value = aiConfig.baseUrl;
  els.aiModel.value = aiConfig.model;
  els.aiKey.value = aiConfig.apiKey || "";
}

function openAuthModal() {
  els.authModal.classList.remove("hidden");
  els.authMessage.textContent = "";
  els.authUsername.focus();
}

function closeAuthModal() {
  if (!isLoggedIn()) return;
  els.authModal.classList.add("hidden");
}

function updateAuthUi() {
  const loggedIn = isLoggedIn();
  els.authStatus.textContent = loggedIn ? `已登录：${auth.username}` : "未登录";
  els.loginOpen.classList.toggle("hidden", loggedIn);
  els.logout.classList.toggle("hidden", !loggedIn);
  els.authClose.classList.toggle("hidden", !loggedIn);
}

function isLoggedIn() {
  return Boolean(auth.token && auth.username);
}

function requireAuth() {
  document.body.classList.add("auth-required");
  updateAuthUi();
  els.authStatus.textContent = "请先登录";
  els.authMessage.textContent = "登录后开始刷题，记录会保存到你的账号。";
  els.authMessage.classList.remove("error");
  openAuthModal();
}

function unlockApp() {
  document.body.classList.remove("auth-required");
  document.body.classList.add("view-practice");
  document.body.classList.remove("view-wrongbook");
  els.authModal.classList.add("hidden");
  updateAuthUi();
}

async function submitAuth(action) {
  const username = els.authUsername.value.trim();
  const password = els.authPassword.value;
  if (!username || !password) {
    setAuthMessage("先输入用户名和密码。", true);
    return;
  }
  if (username.length < 3 || username.length > 32) {
    setAuthMessage("用户名需要3-32位。", true);
    return;
  }
  if (password.length < 4) {
    setAuthMessage("密码至少需要4位。", true);
    return;
  }
  setAuthBusy(true);
  setAuthMessage(action === "register" ? "正在注册..." : "正在登录...");
  await new Promise(resolve => setTimeout(resolve, 600));
  try {
    const data = { token: "local-token-" + Date.now(), user: { username } };
    const localBeforeLogin = normalizeStateShape(state);
    auth = { token: data.token, username: data.user?.username || username };
    saveAuth();
    unlockApp();
    const cachedAccountState = normalizeStateShape(loadStateFromKey(currentStateKey()));
    state = mergeHistory(mergeHistory(normalizeStateShape(data.history || {}), cachedAccountState), localBeforeLogin);
    localStorage.setItem(currentStateKey(), JSON.stringify(state));
    rebuildPool();
    addAiMessage("ai", `已登录 ${auth.username}，刷题记录保存在本地浏览器。`);
  } catch (error) {
    setAuthMessage(error.message || "登录失败。", true);
  } finally {
    setAuthBusy(false);
  }
}

function logout() {
  localStorage.setItem(currentStateKey(), JSON.stringify(state));
  auth = { token: "", username: "" };
  saveAuth();
  state = loadState();
  requireAuth();
}

async function restoreRemoteHistory() {
  if (!auth.token) return;
  try {
    const response = await fetch("/api/history", {
      headers: { "Authorization": `Bearer ${auth.token}` },
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || "登录已失效");
    const merged = mergeHistory(normalizeStateShape(data.history), normalizeStateShape(state));
    isApplyingRemoteState = true;
    state = merged;
    localStorage.setItem(currentStateKey(), JSON.stringify(state));
    isApplyingRemoteState = false;
    await syncHistoryNow();
    rebuildPool();
  } catch {
    auth = { token: "", username: "" };
    saveAuth();
    requireAuth();
  }
}

function queueHistorySync() {
  if (!auth.token || isApplyingRemoteState) return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    syncHistoryNow().catch(() => {});
  }, 500);
}

async function syncHistoryNow() {
  if (!auth.token) return;
  await postJson("/api/history", { history: normalizeStateShape(state) }, auth.token);
}

async function postJson(url, payload, token = "") {
  const headers = { "Content-Type": "application/json" };
  if (token || auth.token) headers.Authorization = `Bearer ${token || auth.token}`;
  const response = await fetch(url, {
    method: "POST",
    headers,
    body: JSON.stringify(payload),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || `${response.status} ${response.statusText}`);
  return data;
}

function normalizeStateShape(raw) {
  return {
    records: raw && typeof raw.records === "object" && raw.records ? raw.records : {},
    roundAnswered: Array.isArray(raw?.roundAnswered) ? raw.roundAnswered : [],
    favorites: Array.isArray(raw?.favorites) ? [...new Set(raw.favorites)] : [],
  };
}

function mergeHistory(remote, local) {
  const merged = { records: {}, roundAnswered: [], favorites: [] };
  const ids = new Set([...Object.keys(remote.records || {}), ...Object.keys(local.records || {})]);
  ids.forEach(id => {
    merged.records[id] = mergeRecord(remote.records[id], local.records[id]);
  });
  merged.roundAnswered = [...new Set([...(remote.roundAnswered || []), ...(local.roundAnswered || [])])];
  merged.favorites = [...new Set([...(remote.favorites || []), ...(local.favorites || [])])];
  return merged;
}

function mergeRecord(a = {}, b = {}) {
  const rec = {
    attempts: Math.max(a.attempts || 0, b.attempts || 0),
    correct: Math.max(a.correct || 0, b.correct || 0),
    wrong: Math.max(a.wrong || 0, b.wrong || 0),
    revealed: Math.max(a.revealed || 0, b.revealed || 0),
    last: b.last || a.last || "",
    reason: b.reason || a.reason || "",
    updatedAt: Math.max(a.updatedAt || 0, b.updatedAt || 0),
  };
  rec.history = mergeRecordHistory(a.history, b.history);
  return rec;
}

function mergeRecordHistory(a = [], b = []) {
  const seen = new Set();
  return [...(Array.isArray(a) ? a : []), ...(Array.isArray(b) ? b : [])]
    .filter(item => item && item.at)
    .sort((x, y) => x.at - y.at)
    .filter(item => {
      const key = `${item.at}-${item.result}-${item.answer || ""}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(-30);
}

function setAuthBusy(isBusy) {
  els.login.disabled = isBusy;
  els.register.disabled = isBusy;
}

function setAuthMessage(message, isError = false) {
  els.authMessage.textContent = message;
  els.authMessage.classList.toggle("error", isError);
}

function setMode(nextMode) {
  setViewMode("practice", false);
  mode = nextMode;
  index = 0;
  rebuildPool();
}

function setViewMode(nextView, shouldRender = true) {
  viewMode = nextView;
  document.body.classList.toggle("view-wrongbook", viewMode === "wrongbook");
  document.body.classList.toggle("view-practice", viewMode !== "wrongbook");
  updateModeButtons();
  if (viewMode === "wrongbook") {
    renderWrongHistory();
    updateStats();
  } else if (shouldRender) {
    rebuildPool();
  }
}

window.showWrongBook = function showWrongBook() {
  setViewMode("wrongbook");
};

window.showPracticeMode = function showPracticeMode(nextMode = "sequential") {
  setMode(nextMode);
};

function rebuildPool() {
  const chapter = els.chapter.value || "all";
  const type = els.type.value || "all";
  pool = window.BIOLOGY_QUESTIONS.filter(q => {
    if (chapter !== "all" && q.chapter !== chapter) return false;
    if (type !== "all" && q.type !== type) return false;
    if (mode === "wrong" && !isWrong(q.id)) return false;
    if (mode === "favorite" && !isFavorite(q.id)) return false;
    if (els.hideAnswered.checked && state.roundAnswered.includes(q.id)) return false;
    return true;
  });
  if (mode === "random") pool = shuffle([...pool]);
  index = Math.min(index, Math.max(pool.length - 1, 0));
  updateModeButtons();
  render();
}

function render() {
  updateStats();
  renderList();
  renderWrongHistory();
  clearResult();
  if (!pool.length) {
    els.badgeType.textContent = "无题";
    els.badgeChapter.textContent = "调整筛选";
    els.position.textContent = "0 / 0";
    els.question.textContent = mode === "favorite" ? "还没有收藏题目，遇到想反复看的题可以点“收藏”。" : "当前筛选下没有题目。";
    els.answer.innerHTML = "";
    updateFavoriteButton(null);
    return;
  }
  const q = pool[index];
  els.badgeType.textContent = TYPE_LABELS[q.type] || q.type;
  els.badgeChapter.textContent = cleanDisplay(q.chapter);
  els.position.textContent = `${index + 1} / ${pool.length}`;
  els.question.textContent = cleanDisplay(q.question);
  updateFavoriteButton(q);
  renderAnswer(q);
}

function renderAnswer(q) {
  if (shouldUseOptionMode(q)) {
    const options = q.type === "judge" ? [{ key: "T", text: "对" }, { key: "F", text: "错" }] : getChoiceOptions(q);
    const inputType = q.type === "multi" ? "checkbox" : "radio";
    const inputName = q.type === "multi" ? "answerMulti" : "answer";
    els.answer.innerHTML = options.map(opt => `
      <label class="option" data-key="${escapeAttr(opt.key)}">
        <input type="${inputType}" name="${inputName}" value="${escapeAttr(opt.key)}">
        <span><b>${escapeHtml(opt.key)}.</b> ${escapeHtml(cleanDisplay(opt.text))}</span>
      </label>
    `).join("");
    els.answer.querySelectorAll(".option").forEach(item => {
      const input = item.querySelector("input");
      if (input.type === "checkbox") {
        item.addEventListener("click", (e) => {
          e.preventDefault();
          input.checked = !input.checked;
        });
      }
    });
    return;
  }

  const placeholder = q.type === "fill"
    ? "按顺序填写各空答案，用逗号、空格或换行分隔，例如：细胞核，细胞质，大亚基"
    : q.type === "choice" || q.type === "multi"
      ? "输入选项字母或答案文本，例如 C / ls -a"
      : "输入命令、填空答案或关键代码；判题会忽略多余空格、引号差异和部分换行";
  els.answer.innerHTML = `<textarea id="freeAnswer" spellcheck="false" placeholder="${placeholder}"></textarea>`;
  const freeAnswer = els.answer.querySelector("#freeAnswer");
  freeAnswer.addEventListener("keydown", event => {
    handlePracticeEnter(event);
  });
}

function handlePracticeEnter(event) {
  if (event.key !== "Enter" || event.shiftKey || event.isComposing) return;
  if (!isLoggedIn() || viewMode === "wrongbook" || !pool.length) return;

  const target = event.target;
  const tag = target?.tagName;
  if (target?.id === "aiInput" || target?.closest("#authModal")) return;
  if (target?.id === "freeAnswer") {
    event.stopPropagation();
  } else if (["TEXTAREA", "BUTTON", "SELECT"].includes(tag)) {
    return;
  } else if (tag === "INPUT" && target?.name !== "answer") {
    return;
  }

  event.preventDefault();
  if (isResultVisible()) {
    move(1);
  } else {
    checkCurrent();
  }
}

function isResultVisible() {
  return !els.result.classList.contains("hidden");
}

function checkCurrent() {
  if (!pool.length) return;
  const q = pool[index];
  let ok = false;
  let user = "";

  if (shouldUseOptionMode(q)) {
    if (q.type === "multi") {
      const checked = els.answer.querySelectorAll("input[name=answerMulti]:checked");
      user = Array.from(checked).map(cb => cb.value).sort().join("");
      const correctAnswer = (q.answerKey || "").split("").sort().join("");
      ok = Boolean(user && user === correctAnswer);
      markOptionsMulti(q, user);
    } else {
      const checked = els.answer.querySelector("input[name=answer]:checked");
      user = checked ? checked.value : "";
      ok = Boolean(user && user === q.answerKey);
      markOptions(q, user);
    }
  } else {
    user = (document.querySelector("#freeAnswer")?.value || "").trim();
    ok = gradeFreeText(user, q);
  }

  recordAnswer(q.id, ok, ok ? "correct" : "wrong", user);
  showAnswer(ok ? "ok" : "bad", user);
  updateStats();
  renderList();
  renderWrongHistory();
  if (ok) {
    showCelebration();
    if (els.autoNext.checked) setTimeout(() => move(1), 1200);
  } else {
    showEncouragement();
  }
}

const praiseMessages = [
  "太棒了！",
  "完全正确哦！",
  "太完美了叭！",
  "太厉害了叭！",
  "答对了耶！",
  "优秀！",
  "继续保持哦！",
  "超级棒！",
];

const encouragementMessages = [
  "没关系，再试一次！",
  "别灰心，加油！",
  "差一点点！",
  "再想想看！",
  "继续努力！",
  "下次一定行！",
  "别放弃！",
  "加油哦！",
];

function showCelebration() {
  const existing = document.querySelector(".celebration");
  if (existing) existing.remove();

  const container = document.createElement("div");
  container.className = "celebration";
  
  const text = document.createElement("div");
  text.className = "celebration-text";
  text.textContent = praiseMessages[Math.floor(Math.random() * praiseMessages.length)];
  container.appendChild(text);

  for (let i = 0; i < 6; i++) {
    const confetti = document.createElement("div");
    confetti.className = "confetti";
    container.appendChild(confetti);
  }

  document.body.appendChild(container);

  setTimeout(() => {
    const el = document.querySelector(".celebration");
    if (el) el.remove();
  }, 1500);
}

function showEncouragement() {
  const existing = document.querySelector(".celebration");
  if (existing) existing.remove();

  const container = document.createElement("div");
  container.className = "celebration";
  
  const text = document.createElement("div");
  text.className = "celebration-text error";
  text.textContent = encouragementMessages[Math.floor(Math.random() * encouragementMessages.length)];
  container.appendChild(text);

  document.body.appendChild(container);

  setTimeout(() => {
    const el = document.querySelector(".celebration");
    if (el) el.remove();
  }, 1500);
}

function shouldUseOptionMode(q) {
  return q.type === "judge" || q.type === "choice" || q.type === "multi";
}

function toggleCurrentFavorite() {
  if (!pool.length) return;
  const q = pool[index];
  const favorites = new Set(state.favorites || []);
  if (favorites.has(q.id)) {
    favorites.delete(q.id);
  } else {
    favorites.add(q.id);
  }
  state.favorites = [...favorites];
  saveState();
  if (mode === "favorite" && !favorites.has(q.id)) {
    rebuildPool();
    return;
  }
  updateFavoriteButton(q);
  updateStats();
  renderList();
}

function updateFavoriteButton(q) {
  if (!els.favorite) return;
  if (!q) {
    els.favorite.disabled = true;
    els.favorite.classList.remove("active");
    els.favorite.textContent = "收藏";
    return;
  }
  const active = isFavorite(q.id);
  els.favorite.disabled = false;
  els.favorite.classList.toggle("active", active);
  els.favorite.textContent = active ? "已收藏" : "收藏";
}

function isFavorite(id) {
  return Array.isArray(state.favorites) && state.favorites.includes(id);
}

function getChoiceOptions(q) {
  const existing = q.options || [];
  if (existing.length >= 2) return existing;

  const correctKey = /^[A-D]$/.test(q.answerKey || "") ? q.answerKey : "A";
  const correctText = cleanDisplay(existing[0]?.text || (q.answers || [])[0] || q.answer || "正确答案");
  const used = new Set([normalize(correctText)]);
  const candidates = buildChoiceDistractors(q, used);
  const keys = ["A", "B", "C", "D"];
  return keys.map(key => {
    if (key === correctKey) return { key, text: correctText };
    return { key, text: candidates.shift() || "以上都不合适" };
  });
}

function buildChoiceDistractors(q, used) {
  const currentChapter = q.chapter;
  const pools = [
    window.BIOLOGY_QUESTIONS.filter(item => item.id !== q.id && item.chapter === currentChapter),
    window.BIOLOGY_QUESTIONS.filter(item => item.id !== q.id),
  ];
  const out = [];
  for (const group of pools) {
    for (const item of group) {
      const texts = [
        ...(item.options || []).map(opt => opt.text),
        ...(item.answers || []),
      ];
      for (const raw of texts) {
        const text = cleanOptionText(raw);
        const key = normalize(text);
        if (!text || used.has(key) || text.length > 42) continue;
        if (looksLikeLongScript(text)) continue;
        used.add(key);
        out.push(text);
        if (out.length >= 3) return stableRotate(out, q.id);
      }
    }
  }
  return stableRotate(out, q.id);
}

function cleanOptionText(text) {
  return cleanDisplay(text)
    .split("\n")
    .map(line => line.trim())
    .filter(line => line && !line.startsWith("#"))
    .find(Boolean) || "";
}

function looksLikeLongScript(text) {
  return /#!\/bin\/bash|if \[|while |for \(\(|\ndone/.test(text) || text.length > 64;
}

function stableRotate(items, seed) {
  if (!items.length) return items;
  const offset = [...seed].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % items.length;
  return items.slice(offset).concat(items.slice(0, offset));
}

function gradeFreeText(user, q) {
  if (!user) return false;
  const userNorm = normalize(user);
  const candidates = getGradingCandidates(q);
  if (q.type === "fill") {
    return gradeFill(user, q);
  }
  if (q.type === "choice") {
    return candidates.some(ans => userNorm === normalize(ans));
  }
  if (q.type === "code") {
    return candidates.some(ans => {
      const ansNorm = normalize(ans);
      if (!ansNorm) return false;
      return userNorm === ansNorm || (ansNorm.length >= 10 && userNorm.includes(ansNorm));
    });
  }
  return candidates.some(ans => {
    const ansNorm = normalize(ans);
    if (!ansNorm) return false;
    return userNorm === ansNorm;
  });
}

// 填空题：支持多空作答。可用逗号/顿号/分号/换行分隔逐空比对；整段输入时要求各空答案按顺序出现。
function gradeFill(user, q) {
  const answers = (q.answers || []).map(ans => String(ans || "").trim()).filter(Boolean);
  if (!answers.length) return false;

  const parts = String(user)
    .split(/[，,、;；\n]+|\s{2,}/)
    .map(part => part.trim())
    .filter(Boolean);

  if (parts.length === answers.length) {
    return parts.every((part, i) => fillAlternatives(answers[i]).some(alt => alt && alt === looseFill(part)));
  }

  const looseUser = looseFill(user);
  let cursor = 0;
  for (const answer of answers) {
    const hit = fillAlternatives(answer).some(alt => {
      const index = looseUser.indexOf(alt, cursor);
      if (index === -1) return false;
      cursor = index + alt.length;
      return true;
    });
    if (!hit) return false;
  }
  return true;
}

function fillAlternatives(answer) {
  return String(answer || "")
    .split(/或|\|/)
    .map(alt => looseFill(alt))
    .filter(Boolean);
}

function looseFill(text) {
  return normalize(text)
    .replace(/[−–—]/g, "-")
    .replace(/[，,、。；;:：!！?？°℃\s"'“”‘’()（）\[\]【】]/g, "");
}

function getGradingCandidates(q) {
  if (q.type === "choice") {
    const options = getChoiceOptions(q);
    const correct = options.find(opt => opt.key === q.answerKey);
    return [q.answerKey, correct?.text, ...(q.answers || []).map(stripChoicePrefix)].filter(Boolean);
  }
  if (q.type === "multi") {
    const options = getChoiceOptions(q);
    const correctKeys = (q.answerKey || "").split("");
    return [
      q.answerKey,
      ...correctKeys.map(key => {
        const correct = options.find(opt => opt.key === key);
        return correct?.text;
      }),
      ...(q.answers || []).map(stripChoicePrefix)
    ].filter(Boolean);
  }
  if (q.type === "judge") return [q.answerKey, q.answerKey === "T" ? "对" : "错"];
  const singleLine = (q.answers || [])
    .map(extractCoreAnswer)
    .flat()
    .filter(Boolean)
    .filter(ans => !ans.includes("\n"))
    .filter(ans => !ans.startsWith("#"))
    .filter(ans => normalize(ans).length > 0);
  if (singleLine.length) {
    const unique = [...new Set(singleLine.map(stripChoicePrefix))];
    return unique;
  }
  return extractCoreAnswer(q.answer);
}

function extractCoreAnswer(answer) {
  const raw = cleanDisplay(answer);
  if (!raw) return [];
  const lines = raw.split("\n").map(line => line.trim()).filter(Boolean);
  const out = [];
  for (const line of lines) {
    if (line.startsWith("#")) continue;
    if (/^(正确答案|参考答案)[:：]/.test(line)) {
      out.push(line.replace(/^(正确答案|参考答案)[:：]\s*/, ""));
      continue;
    }
    if (/^(cat|uname|history|ls|find|head|more|rm|rmdir|touch|mv|df|who|man|useradd|passwd|visudo|su|sudo|groupadd|chmod|chown|cp|mkdir|mount|fdisk|mkfs|blkid|rpm|yum|grep|cut|awk|sort|tail|file|id|echo|read|line=|sum=|product=|if |elif |\[ |#!\/bin\/bash|\$)/.test(line)) {
      out.push(line);
    } else if (lines.length === 1) {
      out.push(line);
    }
  }
  return out.length ? out : [raw];
}

function stripChoicePrefix(text) {
  return String(text || "").replace(/^[A-D][.、]\s*/, "").trim();
}

function normalize(text) {
  return String(text)
    .replace(/^正确答案[:：]?/g, "")
    .replace(/^[A-D][.、]\s*/g, "")
    .replace(/[`"'“”‘’；;]/g, "")
    .replace(/\s+/g, " ")
    .replace(/\s*([|<>(){}[\]=+\-*/:,.$])\s*/g, "$1")
    .trim()
    .toLowerCase();
}

function markOptions(q, user) {
  els.answer.querySelectorAll(".option").forEach(item => {
    const key = item.dataset.key;
    item.classList.toggle("correct", key === q.answerKey);
    item.classList.toggle("wrong", key === user && key !== q.answerKey);
  });
}

function markOptionsMulti(q, user) {
  const correctKeys = (q.answerKey || "").split("");
  const userKeys = user.split("");
  els.answer.querySelectorAll(".option").forEach(item => {
    const key = item.dataset.key;
    const isCorrect = correctKeys.includes(key);
    const isUserSelected = userKeys.includes(key);
    item.classList.toggle("correct", isCorrect);
    if (isUserSelected && !isCorrect) {
      item.classList.toggle("wrong", true);
    }
  });
}

function recordAnswer(id, ok, reason = "answered", userAnswer = "") {
  const rec = state.records[id] || { attempts: 0, correct: 0, wrong: 0, revealed: 0 };
  rec.revealed = rec.revealed || 0;
  rec.history = Array.isArray(rec.history) ? rec.history : [];
  rec.attempts += 1;
  if (ok) {
    rec.correct += 1;
    rec.last = "ok";
  } else if (reason === "revealed") {
    rec.revealed += 1;
    rec.last = "revealed";
  } else {
    rec.wrong += 1;
    rec.last = "bad";
  }
  rec.reason = reason;
  rec.updatedAt = Date.now();
  rec.history.push({
    at: rec.updatedAt,
    result: reason === "revealed" ? "revealed" : ok ? "correct" : "wrong",
    answer: String(userAnswer || "").slice(0, 160),
  });
  if (rec.history.length > 30) rec.history = rec.history.slice(-30);
  state.records[id] = rec;
  if (!state.roundAnswered.includes(id)) state.roundAnswered.push(id);
  saveState();
}

function showAnswer(kind, user = "") {
  const q = pool[index];
  const prefix = kind === "ok" ? "答对了。" : kind === "bad" ? "答错了。" : "参考答案（已按不熟加入错题本）";
  const answerText = q.answer || (q.answers || []).join("\n");
  const coreAnswer = getDisplayAnswer(q);
  const userText = user ? `你的答案：${user}\n\n` : "";
  els.result.className = `result ${kind}`;
  els.result.innerHTML = `
    <div class="result-title">${escapeHtml(prefix)}</div>
    <div class="result-block correct-answer"><b>正确答案</b><pre>${escapeHtml(coreAnswer)}</pre></div>
    ${userText ? `<div class="result-block"><b>你的答案</b><pre>${escapeHtml(user)}</pre></div>` : ""}
    <div class="result-block source-answer"><b>原答案/解析</b><pre>${escapeHtml(cleanDisplay(answerText))}</pre></div>
    <div class="result-block analysis"><b>说明</b><pre>${escapeHtml(buildLocalAnalysis(q, user))}</pre></div>
    <button class="analysis-ai" type="button">让 AI 继续讲这题</button>
  `;
  els.result.querySelector(".analysis-ai").addEventListener("click", () => {
    els.aiInput.value = buildQuestionPrompt("请在我已经看过答案后，继续解释这道题。重点讲为什么、易错点、考试怎么记，并给一个相似例子。");
    els.aiInput.focus();
  });
}

function getDisplayAnswer(q) {
  if (q.type === "choice") {
    const options = getChoiceOptions(q);
    const correct = options.find(opt => opt.key === q.answerKey);
    return correct ? `${q.answerKey}. ${cleanDisplay(correct.text)}` : cleanDisplay(q.answer || (q.answers || []).join("\n"));
  }
  if (q.type === "multi") {
    const options = getChoiceOptions(q);
    const correctKeys = (q.answerKey || "").split("");
    return correctKeys.map(key => {
      const correct = options.find(opt => opt.key === key);
      return correct ? `${key}. ${cleanDisplay(correct.text)}` : key;
    }).join("\n");
  }
  if (q.type === "judge") return q.answerKey === "T" ? "对" : "错";
  if (q.type === "fill") {
    const answers = (q.answers || []).map(ans => cleanDisplay(ans)).filter(Boolean);
    if (answers.length > 1) return answers.map((ans, i) => `${i + 1}. ${ans}`).join("\n");
    return answers[0] || cleanDisplay(q.answer || "");
  }
  const candidates = getGradingCandidates(q);
  return candidates.length ? candidates.slice(0, 3).join("\n") : cleanDisplay(q.answer || (q.answers || []).join("\n"));
}

function revealCurrentAnswer() {
  if (!pool.length) return;
  const q = pool[index];
  recordAnswer(q.id, false, "revealed", "直接看答案");
  showAnswer("show", "直接看答案");
  updateStats();
  renderList();
  renderWrongHistory();
}

function clearResult() {
  els.result.className = "result hidden";
  els.result.innerHTML = "";
}

function buildLocalAnalysis(q, user = "") {
  const question = cleanDisplay(q.question);
  const answer = cleanDisplay(q.answer || (q.answers || []).join("\n"));
  const answerLine = cleanOptionText(
    q.type === "fill" && (q.answers || []).length > 1
      ? (q.answers || []).join(" / ")
      : (q.answers || [])[0] || answer
  );
  const parts = [];

  parts.push(explainAnswer(answerLine, question));
  
  if (user && user !== "直接看答案") {
    parts.push(`你刚才写的是：${user}。`);
  }
  return parts.join("\n");
}

function explainAnswer(answerLine, text) {
  if (/对|错/.test(answerLine)) return `这题判断为“${answerLine}”。判断题不要只背结论，要抓题干里的绝对化说法，比如“只有、任何、无需”等经常是考点。`;
  return `这题答案是“${answerLine || "见上方"}”。`;
}

function move(delta) {
  if (!pool.length) return;
  index = (index + delta + pool.length) % pool.length;
  render();
}

function renderWrongHistory() {
  const rows = getWrongRows();
  const totalDebt = rows.reduce((sum, row) => sum + row.debt, 0);
  const revealed = rows.reduce((sum, row) => sum + (row.rec.revealed || 0), 0);
  const wrong = rows.reduce((sum, row) => sum + (row.rec.wrong || 0), 0);
  const correct = rows.reduce((sum, row) => sum + (row.rec.correct || 0), 0);
  els.wrongHistorySummary.textContent = rows.length
    ? `${rows.length} 题｜累计 ${totalDebt} 次｜看答案 ${revealed} 次`
    : "暂无错题";
  if (!rows.length) {
    els.wrongHistoryList.innerHTML = `<div class="wrong-empty">${viewMode === "wrongbook" ? "当前是错题记录视图。" : ""}答错或直接看答案后，这里会记录错题次数、看答案次数和最近状态。</div>`;
    return;
  }
  const visibleRows = viewMode === "wrongbook" ? rows : rows.slice(0, 3);
  const byType = summarizeWrongBy(row => TYPE_LABELS[row.q.type] || row.q.type, rows);
  const byChapter = summarizeWrongBy(row => cleanDisplay(row.q.chapter), rows).slice(0, 5);
  const cards = visibleRows.map(row => {
    const q = row.q;
    const rec = row.rec;
    const last = getLastHistoryItem(rec);
    const trail = buildHistoryTrail(rec);
    const answer = cleanDisplay(q.answer || (q.answers || []).join(" / "));
    return `<button class="wrong-card" data-id="${escapeAttr(q.id)}" type="button">
      <span class="wrong-main">
        <b>${escapeHtml(cleanDisplay(q.question).replace(/\n/g, " ").slice(0, 54))}</b>
        <em>${escapeHtml(cleanDisplay(q.chapter))} · ${TYPE_LABELS[q.type] || q.type}</em>
      </span>
      <span class="wrong-counts">
        <i>错 ${rec.wrong || 0}</i>
        <i>看 ${rec.revealed || 0}</i>
        <i>对 ${rec.correct || 0}</i>
      </span>
      <span class="wrong-last">${escapeHtml(formatHistoryItem(last, rec))}</span>
      <span class="wrong-answer">${escapeHtml(answer.slice(0, 42))}</span>
      <span class="wrong-trail">${trail}</span>
    </button>`;
  }).join("");
  els.wrongHistoryList.innerHTML = viewMode === "wrongbook"
    ? `<div class="wrong-visual">
        <div class="wrong-metrics">
          <span><b>${rows.length}</b><em>错题数</em></span>
          <span><b>${wrong}</b><em>答错</em></span>
          <span><b>${revealed}</b><em>看答案</em></span>
          <span><b>${correct}</b><em>后续答对</em></span>
        </div>
        <div class="wrong-bars">
          <b>题型分布</b>
          ${renderWrongBars(byType, Math.max(...byType.map(item => item.count), 1))}
        </div>
        <div class="wrong-bars">
          <b>薄弱章节</b>
          ${renderWrongBars(byChapter, Math.max(...byChapter.map(item => item.count), 1))}
        </div>
      </div>
      <div class="wrong-section-title">错题记录</div>
      ${cards}`
    : cards;
  els.wrongHistoryList.querySelectorAll(".wrong-card").forEach(card => {
    card.addEventListener("click", () => jumpToWrongQuestion(card.dataset.id));
  });
}

function summarizeWrongBy(getKey, rows) {
  const map = new Map();
  rows.forEach(row => {
    const key = getKey(row) || "未分类";
    map.set(key, (map.get(key) || 0) + row.debt);
  });
  return [...map.entries()]
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count);
}

function renderWrongBars(items, max) {
  return items.map(item => `
    <span class="wrong-bar-row">
      <em>${escapeHtml(item.label)}</em>
      <i><strong style="width:${Math.max(8, item.count / max * 100)}%"></strong></i>
      <b>${item.count}</b>
    </span>
  `).join("");
}

function getWrongRows() {
  return Object.entries(state.records)
    .map(([id, rec]) => {
      const q = window.BIOLOGY_QUESTIONS.find(item => item.id === id);
      return q ? { q, rec, debt: getDebt(rec), updatedAt: rec.updatedAt || getLastHistoryItem(rec)?.at || 0 } : null;
    })
    .filter(Boolean)
    .filter(row => row.debt > 0)
    .sort((a, b) => b.debt - a.debt || b.updatedAt - a.updatedAt);
}

function getLastHistoryItem(rec) {
  const history = Array.isArray(rec?.history) ? rec.history : [];
  return history.length ? history[history.length - 1] : null;
}

function formatHistoryItem(item, rec) {
  if (!item) return rec.last === "revealed" ? "最近：看答案" : rec.last === "bad" ? "最近：答错" : rec.last === "ok" ? "最近：答对" : "历史记录";
  const label = item.result === "revealed" ? "看答案" : item.result === "wrong" ? "答错" : "答对";
  return `最近：${label} · ${formatTime(item.at)}`;
}

function buildHistoryTrail(rec) {
  const history = Array.isArray(rec?.history) ? rec.history.slice(-4) : [];
  if (!history.length) return `<i>${rec.last === "revealed" ? "看答案" : rec.last === "bad" ? "答错" : "历史记录"}</i>`;
  return history.map(item => {
    const cls = item.result === "correct" ? "ok" : item.result === "revealed" ? "show" : "bad";
    const label = item.result === "correct" ? "对" : item.result === "revealed" ? "看" : "错";
    return `<i class="${cls}">${label} ${escapeHtml(formatTime(item.at))}</i>`;
  }).join("");
}

function formatTime(ms) {
  const date = new Date(ms);
  if (Number.isNaN(date.getTime())) return "";
  const pad = n => String(n).padStart(2, "0");
  return `${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function jumpToWrongQuestion(id) {
  els.chapter.value = "all";
  els.type.value = "all";
  viewMode = "practice";
  document.body.classList.remove("view-wrongbook");
  document.body.classList.add("view-practice");
  mode = "wrong";
  pool = window.BIOLOGY_QUESTIONS.filter(q => isWrong(q.id));
  index = Math.max(0, pool.findIndex(q => q.id === id));
  updateModeButtons();
  render();
  document.querySelector(".quiz")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderList() {
  els.listCount.textContent = pool.length;
  els.list.innerHTML = pool.map((q, i) => {
    const rec = state.records[q.id];
    const debt = rec ? getDebt(rec) : 0;
    const favoriteMark = isFavorite(q.id) ? "★" : "";
    const recordMark = rec ? getRecordMark(rec) : "";
    const mark = [favoriteMark, recordMark].filter(Boolean).join(" ");
    const markClass = rec ? (debt > 0 ? "bad" : "ok") : "";
    return `<button class="qitem ${i === index ? "current" : ""}" data-index="${i}">
      <span>${i + 1}</span>
      <span class="tiny">${escapeHtml(cleanDisplay(q.question).replace(/\n/g, " ").slice(0, 36))}</span>
      <span class="mark ${markClass}">${mark}</span>
    </button>`;
  }).join("");
  els.list.querySelectorAll(".qitem").forEach(btn => {
    btn.addEventListener("click", () => {
      index = Number(btn.dataset.index);
      render();
    });
  });
}

function updateStats() {
  const records = Object.values(state.records);
  const attempts = records.reduce((sum, rec) => sum + rec.attempts, 0);
  const correct = records.reduce((sum, rec) => sum + rec.correct, 0);
  const wrongIds = Object.entries(state.records).filter(([id]) => isWrong(id)).length;
  const roundTotal = filteredAll().length;
  const roundDone = filteredAll().filter(q => state.roundAnswered.includes(q.id)).length;
  const rate = attempts ? Math.round(correct / attempts * 100) : 0;
  els.statTotal.textContent = window.BIOLOGY_QUESTIONS.length;
  els.statDone.textContent = records.length;
  els.statWrong.textContent = wrongIds;
  els.statFavorite.textContent = (state.favorites || []).length;
  els.statRate.textContent = `${rate}%`;
  els.roundText.textContent = `${roundDone} / ${roundTotal}`;
  els.roundBar.style.width = `${roundTotal ? roundDone / roundTotal * 100 : 0}%`;
}

function filteredAll() {
  const chapter = els.chapter.value || "all";
  const type = els.type.value || "all";
  return window.BIOLOGY_QUESTIONS.filter(q => {
    if (chapter !== "all" && q.chapter !== chapter) return false;
    if (type !== "all" && q.type !== type) return false;
    if (mode === "wrong" && !isWrong(q.id)) return false;
    if (mode === "favorite" && !isFavorite(q.id)) return false;
    return true;
  });
}

function isWrong(id) {
  return getDebt(state.records[id]) > 0;
}

function getDebt(rec) {
  if (!rec) return 0;
  return (rec.wrong || 0) + (rec.revealed || 0);
}

function getRecordMark(rec) {
  const wrong = rec.wrong || 0;
  const revealed = rec.revealed || 0;
  if (revealed && wrong) return `看${revealed}/错${wrong}`;
  if (revealed) return `看${revealed}`;
  if (wrong) return `错${wrong}`;
  if (rec.correct) return "✓";
  return "";
}

function updateModeButtons() {
  for (const [name, el] of [["sequential", els.sequential], ["random", els.random], ["favorite", els.favoriteMode], ["wrong", els.wrong]]) {
    el.classList.toggle("active", name === "wrong" ? viewMode === "wrongbook" || mode === "wrong" : viewMode !== "wrongbook" && mode === name);
  }
}

function buildQuestionPrompt(instruction) {
  const q = pool[index];
  const userAnswer = document.querySelector("#freeAnswer")?.value?.trim()
    || els.answer.querySelector("input[name=answer]:checked")?.value
    || "";
  if (!q) return instruction;
  const options = (q.options || []).map(opt => `${opt.key}. ${cleanDisplay(opt.text)}`).join("\n");
  return [
    "你是我的高中生物复习助教。请只围绕这道题目讲解，目标是让我考试拿分，吃透这类题。",
    "",
    `要求：${instruction}`,
    "",
    `章节：${cleanDisplay(q.chapter)}`,
    `题型：${TYPE_LABELS[q.type] || q.type}`,
    "",
    "题目：",
    cleanDisplay(q.question),
    options ? `\n选项：\n${options}` : "",
    userAnswer ? `\n我的答案：${userAnswer}` : "",
    "",
    "参考答案：",
    cleanDisplay(q.answer || (q.answers || []).join("\n")),
    "",
    "请输出：1. 这题考点；2. 正确答案为什么对；3. 易错点；4. 一句话记忆法。",
  ].filter(Boolean).join("\n");
}

async function sendAiQuestion() {
  const prompt = els.aiInput.value.trim();
  if (!prompt) {
    addAiMessage("error", "先输入问题，或点“问 AI / 讲懂本题”。");
    return;
  }
  aiConfig = {
    baseUrl: els.aiBaseUrl.value.trim() || aiConfig.baseUrl,
    model: els.aiModel.value.trim() || aiConfig.model,
    apiKey: els.aiKey.value.trim() || aiConfig.apiKey,
  };
  saveAiConfig();

  if (!aiConfig.apiKey) {
    addAiMessage("error", "请先在配置中输入API Key。");
    return;
  }

  addAiMessage("user", prompt);
  setAiBusy(true);
  try {
    const answer = await callDoubaoApi(prompt);
    addAiMessage("ai", answer);
  } catch (error) {
    addAiMessage("error", `请求失败：${error.message}\n\n如遇跨域/CORS限制，请点“复制提示词”后粘到豆包平台使用。`);
  } finally {
    setAiBusy(false);
  }
}

async function callDoubaoApi(prompt) {
  const url = `${aiConfig.baseUrl}/responses`;
  
  const payload = {
    model: aiConfig.model,
    input: [
      {
        role: 'system',
        content: [
          {
            type: 'input_text',
            text: '你是一个面向考试的高中生物助教。回答要短、准、偏拿分，优先解释解题思路和记忆方法。请使用标准LaTeX格式输出数学公式，所有数学表达式必须用$符号包裹（如$x^2$）。'
          }
        ]
      },
      {
        role: 'user',
        content: [
          {
            type: 'input_text',
            text: prompt
          }
        ]
      }
    ]
  };

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${aiConfig.apiKey}`,
    },
    body: JSON.stringify(payload),
  });
  
  const data = await response.json().catch(() => ({}));
  
  if (!response.ok) {
    throw new Error(data.error?.message || `${response.status} ${response.statusText}`);
  }
  
  if (data.output && Array.isArray(data.output)) {
    const messageOutput = data.output.find(o => o.type === 'message');
    if (messageOutput && messageOutput.content && Array.isArray(messageOutput.content)) {
      const textContent = messageOutput.content.find(c => c.type === 'output_text');
      if (textContent && textContent.text) {
        return textContent.text.trim();
      }
    }
  }
  
  return data.output?.text?.trim() || data.choices?.[0]?.message?.content?.trim() || data.answer || "没有拿到模型回复。";
}

async function copyAiPrompt() {
  const prompt = els.aiInput.value.trim() || buildQuestionPrompt("请讲懂这道题。");
  try {
    await navigator.clipboard.writeText(prompt);
    addAiMessage("ai", "提示词已复制。");
  } catch {
    els.aiInput.value = prompt;
    els.aiInput.select();
    addAiMessage("error", "浏览器不允许自动复制，已经把提示词放到输入框里，请手动复制。");
  }
}

function addAiMessage(kind, text) {
  const empty = els.aiMessages.querySelector(".ai-empty");
  if (empty) empty.remove();
  const item = document.createElement("div");
  item.className = `msg ${kind}`;
  const title = kind === "user" ? "你" : kind === "error" ? "提示" : "AI";
  const content = kind === "user" ? `<pre>${escapeHtml(text)}</pre>` : renderAiText(text);
  item.innerHTML = `<b>${title}</b><div class="msg-content">${content}</div>`;
  els.aiMessages.appendChild(item);
  els.aiMessages.scrollTop = els.aiMessages.scrollHeight;
}

function renderAiText(text) {
  const raw = cleanDisplay(text);
  const lines = raw.split("\n");
  const blocks = [];
  let buffer = [];
  let list = [];
  let code = [];
  let inCode = false;

  const flushParagraph = () => {
    const content = buffer.join(" ").trim();
    if (content) blocks.push(`<p>${inlineAiMarkup(content)}</p>`);
    buffer = [];
  };
  const flushList = () => {
    if (list.length) blocks.push(`<ul>${list.map(item => `<li>${inlineAiMarkup(item)}</li>`).join("")}</ul>`);
    list = [];
  };
  const flushCode = () => {
    if (code.length) blocks.push(`<pre class="ai-code"><code>${escapeHtml(code.join("\n"))}</code></pre>`);
    code = [];
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (/^```/.test(line)) {
      if (inCode) {
        flushCode();
        inCode = false;
      } else {
        flushParagraph();
        flushList();
        inCode = true;
      }
      continue;
    }
    if (inCode) {
      code.push(rawLine);
      continue;
    }
    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }
    const headingMatch = line.match(/^(#{1,3})\s+(.+)$/);
    if (headingMatch) {
      flushParagraph();
      flushList();
      const level = headingMatch[1].length;
      const tag = level === 1 ? "h3" : level === 2 ? "h4" : "h5";
      blocks.push(`<${tag}>${inlineAiMarkup(headingMatch[2])}</${tag}>`);
      continue;
    }
    const numbered = line.match(/^(\d+[.、]|[一二三四五六七八九十]+[、.])\s*(.+)$/);
    if (numbered) {
      flushParagraph();
      list.push(numbered[2]);
      continue;
    }
    const heading = line.match(/^(#{1,3}\s*)?(考点|答案|原因|为什么|易错点|记忆|模板|例子|总结|解析|命令)([:：、].*)?$/);
    if (heading) {
      flushParagraph();
      flushList();
      blocks.push(`<h4>${inlineAiMarkup(line.replace(/^#{1,3}\s*/, ""))}</h4>`);
      continue;
    }
    const bullet = line.match(/^[-*•]\s+(.+)$/);
    if (bullet) {
      flushParagraph();
      list.push(bullet[1]);
      continue;
    }
    if (/^`[^`]+`/.test(line) || /^(cat|ls|grep|chmod|chown|find|awk|sed|yum|rpm|mount|fdisk|mkfs|uname|history|echo|if|for|while)\b/.test(line)) {
      flushParagraph();
      flushList();
      blocks.push(`<pre class="ai-code"><code>${escapeHtml(rawLine)}</code></pre>`);
      continue;
    }
    buffer.push(line);
  }
  flushParagraph();
  flushList();
  flushCode();
  return blocks.join("") || `<p>${escapeHtml(raw)}</p>`;
}

function renderMath(text) {
  try {
    if (window.katex) {
      return katex.renderToString(text, {
        throwOnError: false,
        displayMode: false
      });
    }
  } catch (e) {}
  return escapeHtml(text);
}

function renderMathBlock(text) {
  try {
    if (window.katex) {
      return katex.renderToString(text, {
        throwOnError: false,
        displayMode: true
      });
    }
  } catch (e) {}
  return `<span class="math-block">${escapeHtml(text)}</span>`;
}

function inlineAiMarkup(text) {
  const escaped = escapeHtml(text);
  return escaped
    .replace(/\$\$([^$]+)\$\$/g, (_, math) => renderMathBlock(math.trim()))
    .replace(/\$([^$]+)\$/g, (_, math) => renderMath(math.trim()))
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
}

function setAiBusy(isBusy) {
  els.sendAi.disabled = isBusy;
  els.sendAi.textContent = isBusy ? "发送中" : "发送";
}

function shuffle(items) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

function cleanDisplay(text) {
  return String(text || "")
    .replace(/\uFFFD/g, "")
    .replace(/俓n/g, "\n")
    .replace(/\\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}

function escapeAttr(text) {
  return escapeHtml(text).replace(/`/g, "&#96;");
}

init();
