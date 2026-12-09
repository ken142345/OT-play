(function () {
"use strict";

/* ========== 基本工具 ========== */
const $ = id => document.getElementById(id);
const content = $("content");
const toastEl = $("toast");
const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
const rnd = n => Math.floor(Math.random() * n);
const pick = a => a[rnd(a.length)];
const between = (a, b) => a + Math.random() * (b - a);
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function sample(arr, n) { return shuffle(arr).slice(0, n); }
function btn(text, cls) {
  const b = document.createElement("button");
  b.type = "button";
  if (cls) b.className = cls;
  b.textContent = text;
  return b;
}
function flash(el) { el.classList.add("wrong"); setTimeout(() => el.classList.remove("wrong"), 300); }
let toastTimer = null;
function notify(t) {
  toastEl.textContent = t;
  toastEl.style.display = "block";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toastEl.style.display = "none"; }, 1800);
}
function rules(title, list) {
  let o = '<div class="rules"><div class="rules-title">📌 ' + esc(title) + ' 玩法說明</div>';
  list.forEach((t, i) => { o += '<div class="rule"><div class="rnum">' + (i + 1) + '</div><div>' + esc(t) + '</div></div>'; });
  return o + '</div>';
}
const LEVEL_NAMES = ["Level 1", "Level 2", "Level 3"];
const parseLevel = s => Math.min(3, Math.max(1, parseInt(String(s || "").replace(/\D/g, ""), 10) || 1));

/* ========== 資料 ========== */
const GOALS = [
  ["Visual Tracking", "視覺跟隨", "訓練眼睛跟隨移動目標"],
  ["Saccadic Eye Movement", "眼球快速跳動", "訓練眼睛快速在不同目標間移動"],
  ["Visual Scanning", "視覺掃視", "訓練有系統地尋找目標"],
  ["Visual Discrimination", "視覺辨識", "訓練辨別圖形差異"],
  ["Figure-Ground", "圖底辨識", "訓練在複雜背景中找出目標"],
  ["Visual Perception", "視覺知覺", "訓練空間關係與視覺記憶"],
  ["Eye-Hand Coordination", "手眼協調", "訓練眼睛引導手部操作"],
  ["Finger Isolation", "手指獨立", "訓練單一手指獨立控制"],
  ["Finger Dexterity", "手指靈巧", "訓練手指靈活與精細動作"],
  ["Fine Motor Control", "精細動作控制", "訓練手指精準控制"],
  ["Bilateral Coordination", "雙側協調", "訓練左右配合與序列"],
  ["Motor Planning / Praxis", "動作計劃", "訓練多步驟動作排序"],
  ["Attention", "注意力", "訓練專注完成任務"],
  ["Sustained Attention", "持續注意力", "訓練持續投入活動"],
  ["Inhibitory Control", "抑制控制", "訓練控制衝動反應"],
  ["Working Memory", "工作記憶", "訓練短暫記憶與重現"],
  ["Cognitive Flexibility", "認知彈性", "訓練按規則轉換而變通"],
  ["Pencil Control", "控筆能力", "訓練線條控制與視覺動作"],
  ["Chinese Handwriting", "中文書寫", "訓練中文字結構與書寫"],
  ["English Handwriting", "英文書寫", "訓練英文字母及單字書寫"],
  ["Trunk Control", "軀幹控制", "訓練坐姿穩定、重心轉移及平衡"],
  ["Upper Limb Control & Grasp", "上肢控制及抓握", "訓練肩肘控制、抓握及放手"],
  ["Sensory / Sensorimotor", "感覺／感覺動作", "以安全的感覺動作遊戲調節及組織身體"],
  ["Finger Strength", "手指力量", "訓練捏握、擠壓及手內肌力量"],
  ["Pre-writing Skills", "前書寫能力", "訓練描線、迷宮、圖形及控筆準備"],
  ["Self-care", "自理能力", "把精細動作及雙側協調應用於日常生活"]
];
const A3 = ["K1", "K2", "K3"], A23 = ["K2", "K3"];
const RAW = [
  ["g01", "火箭追蹤", "Visual Tracking", "🚀", "跟隨移動火箭，看到後點擊。", "tracking", A3],
  ["g02", "森林兔兔", "Saccadic Eye Movement", "🐰", "由左至右找出指定兔兔。", "saccadic", A3],
  ["g03", "星星排排站", "Visual Scanning", "⭐", "由左至右找出所有星星。", "scanning", A3],
  ["g04", "一樣嗎？", "Visual Discrimination", "🔷", "找出完全相同的圖案。", "match", A3],
  ["g05", "找找藏起來", "Figure-Ground", "🔎", "在畫面中找出目標。", "figure", A23],
  ["g06", "形狀拼拼樂", "Visual Perception", "🧩", "把圖形放回正確位置。", "perception", A3],
  ["g07", "接住星星", "Eye-Hand Coordination", "⭐", "點擊移動中的星星。", "catch", A3],
  ["g08", "彩色大合照", "Eye-Hand Coordination (Rhythm)", "🌈", "看準時機按下對應顏色按鈕。", "rhythm", A3],
  ["g09", "點點果園", "Finger Isolation", "🍎", "用一隻手指點擊指定食物。", "finger", A3],
  ["g10", "小珠找家", "Finger Dexterity", "🟣", "把小珠依序放進指定位置。", "dexterity", A23],
  ["g11", "偵探找不同", "Visual Discrimination", "🕵️", "找出兩張相似圖片中的不同。", "difference", A3],
  ["g12", "機器人按鈕", "Working Memory / Sequence", "🤖", "依照提示逐個按鈕。", "sequence", A3],
  ["g13", "左右小路", "Bilateral Coordination", "↔️", "按照左右交替順序完成。", "bilateral", A3],
  ["g14", "機器人組裝", "Motor Planning / Praxis", "🤖", "按照步驟組裝機器人。", "planning", A3],
  ["g15", "迷宮小探險", "Motor Planning / Praxis", "🗺️", "選擇路線到達終點。", "maze", A23],
  ["g16", "找對才按", "Attention", "🎯", "專心找出指定的動物。", "attention", A3],
  ["g17", "長時間小任務", "Sustained Attention", "⏱️", "完成連續小任務。", "sustain", A3],
  ["g18", "紅綠燈", "Inhibitory Control", "🚦", "綠燈按，紅燈停。", "inhibit", A3],
  ["g19", "記憶燈號", "Working Memory", "💡", "記住圖案並配對。", "memory", A3],
  ["g20", "規則變變變", "Cognitive Flexibility", "🔄", "規則改變後跟著改。", "flex", A23],
  ["g21", "開車走馬路", "Pencil Control", "🏎️", "沿著道路畫到終點。", "trace", A3],
  ["g22", "中文字體小屋", "Chinese Handwriting", "中", "跟著提示完成中文字。", "chinese", A3],
  ["g23", "English Letter Road", "English Handwriting", "ABC", "沿路寫英文字母。", "english", A3],
  ["g24", "海底找寶物", "Visual Scanning + Figure-Ground", "🐠", "找出指定海洋生物。", "ocean", A3],
  ["g25", "恐龍配對記憶", "Visual Perception + Working Memory", "🦕", "記住圖案位置並配對。", "dino", A3]
];
const HOME = [
  ["h01", "搖船冒險", "Trunk Control", "⛵", "跟手機節奏前後左右搖動。", "physical", A3, ["坐在地墊上，家長播放節奏動畫。", "跟著『前、後、左、右』指示慢慢搖動。"]],
  ["h02", "單腳英雄", "Trunk Control", "🦸", "在安全位置練習單腳平衡。", "physical", A3, ["家長在旁保護，孩子站在穩固平面。", "看倒數，維持單腳站立。"]],
  ["h03", "投球入桶", "Upper Limb Control & Grasp", "🏀", "瞄準、投擲及放手。", "physical", A3, ["把桶放在孩子前方，選軟球。", "看目標後投球入桶。"]],
  ["h04", "杯塔挑戰", "Upper Limb Control & Grasp", "🥤", "疊杯並控制手部動作。", "physical", A3, ["準備6至10個不易破的膠杯。", "一手穩住、另一手疊杯。"]],
  ["h05", "光影追逐", "Sensory / Sensorimotor", "✨", "追視並拍打牆上的光影。", "physical", A3, ["家長用手電筒照向安全、空白的牆面。", "孩子用手拍到光點；避免直射眼睛。"]],
  ["h06", "尋寶遊戲", "Sensory / Sensorimotor", "🔍", "在米／豆袋中找指定玩具。", "physical", A3, ["使用大件、安全物品；小物及米豆需成人全程看顧。", "看手機目標圖，找出同一件物品。"]],
  ["h07", "衣夾挑戰", "Finger Strength", "📌", "以拇指及食指夾起衣夾。", "physical", A3, ["把衣夾夾在紙盒邊緣。", "每次夾一個，完成後數數。"]],
  ["h08", "撕紙螺旋", "Finger Strength", "🌀", "沿著線路撕紙，訓練雙手配合。", "physical", A3, ["在紙上畫粗線螺旋。", "一手穩紙，一手以拇食指慢慢撕。"]],
  ["h09", "手指舞蹈", "Finger Isolation", "🕺", "按節奏做指定手指動作。", "physical", A3, ["手機播放慢節奏。", "跟著畫面伸出指定手指。"]],
  ["h10", "雙手拍氣球", "Bilateral Coordination", "🎈", "兩手交替拍氣球。", "physical", A3, ["使用輕氣球，清空周圍障礙。", "左右手輪流拍，盡量不讓氣球落地。"]],
  ["h11", "小蟹運送", "Bilateral Coordination", "🦀", "雙手協調搬運物件。", "physical", A3, ["準備小籃子及不易破物件。", "以雙手拿籃子，橫向走到終點。"]],
  ["h12", "迷宮挑戰", "Pre-writing Skills", "✏️", "以手指或筆沿路徑前往出口。", "maze", A3, ["可先在手機描線，再轉用紙筆。", "從起點慢慢走到出口。"]],
  ["h13", "圖形拼畫", "Pre-writing Skills", "🔺", "補上缺失圖形。", "perception", A3, ["家長準備半完成的圖形紙。", "看清線條後補畫。"]],
  ["h14", "自理小幫手", "Self-care", "👕", "練習拉鍊、扣鈕或穿脫的一小步。", "physical", A3, ["只選一個孩子目前可挑戰的自理步驟。", "家長先示範，再由孩子完成。"]]
];
const ACTS = RAW.concat(HOME).map(a => ({ id: a[0], name: a[1], goal: a[2], icon: a[3], desc: a[4], mode: a[5], levels: a[6], steps: a[7] || [] }));
const ACT = id => ACTS.find(a => a.id === id);

/* ========== 狀態（v2，會自動由 v1 轉換） ========== */
const KEY = "ot_play_state_v2", OLD_KEY = "ot_play_state_v1";
function newStudent(name, level, week) {
  return { name: name || "未命名學童", level: level || "K1", goals: [1, 2, 3], week: week || [], levels: {}, done: {} };
}
function defState() {
  return { v: 2, adminCode: "1234", uberCode: "UBER-OT-999",
    students: { "OT-4826": newStudent("小宇", "K3", ["g02", "g08", "g16"]) }, records: [], notes: [] };
}
function migrate(o) {
  const s = defState();
  s.students = {};
  const codes = new Set([].concat(o.issuedCodes || [], [o.accessCode]).filter(Boolean).map(c => String(c).trim().toUpperCase()));
  codes.forEach(c => {
    const dir = o.codeDirectory && o.codeDirectory[c];
    const isMain = c === String(o.accessCode || "").toUpperCase();
    const st = newStudent((dir && dir.name) || (isMain && o.student && o.student.name) || "未命名學童", (o.student && o.student.level) || "K1");
    st.goals = Array.isArray(o.goalIds) ? o.goalIds.slice() : [1, 2, 3];
    st.week = Array.isArray(o.weekActivities) ? o.weekActivities.slice() : [];
    st.levels = Object.assign({}, o.activityLevels);
    st.done = Object.assign({}, (o.doneByCode || {})[c]);
    s.students[c] = st;
  });
  if (!Object.keys(s.students).length) s.students = defState().students;
  s.records = Array.isArray(o.records) ? o.records : [];
  s.notes = Array.isArray(o.parentNotes) ? o.parentNotes : [];
  if (o.adminCode) s.adminCode = String(o.adminCode);
  if (o.uberCode) s.uberCode = String(o.uberCode);
  return s;
}
function validState(o) {
  return o && typeof o === "object" && o.students && typeof o.students === "object" && Object.keys(o.students).length && Array.isArray(o.records) && Array.isArray(o.notes);
}
function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) { const p = JSON.parse(raw); if (validState(p)) return Object.assign(defState(), p); }
    const old = localStorage.getItem(OLD_KEY);
    if (old) return migrate(JSON.parse(old));
  } catch (e) { /* 使用預設 */ }
  return defState();
}
const S = load();
let view = "child";
let recFilter = "*";
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { notify("⚠️ 儲存失敗（瀏覽器空間不足？）"); } }

/* ========== 登入（只存在 sessionStorage，關閉分頁即登出） ========== */
const ss = {
  get: k => { try { return sessionStorage.getItem(k) || ""; } catch (e) { return ""; } },
  set: (k, v) => { try { if (v) sessionStorage.setItem(k, v); else sessionStorage.removeItem(k); } catch (e) { /* ignore */ } }
};
const role = () => ss.get("ot_role");
const isAdmin = () => role() === "admin";
const isStaff = () => role() === "admin" || role() === "therapist";
function curCode() {
  const c = ss.get("ot_code");
  if (c && S.students[c]) return c;
  if (isStaff()) return Object.keys(S.students)[0] || "";
  return "";
}
const loggedIn = () => isStaff() || !!curCode();
function curStudent() { return S.students[curCode()] || null; }

/* ========== 遊戲執行環境（自動清除計時器、防止重複完成、支援 3 級難度） ========== */
let run = null;
function stopRun() {
  if (!run) return;
  const r = run; run = null;
  r.dead = true;
  r.timers.forEach(clearTimeout);
  r.intervals.forEach(clearInterval);
  r.cleanups.forEach(f => { try { f(); } catch (e) { /* ignore */ } });
}
function makeCtx(area, act, lv) {
  const c = {
    area, act, lv, dead: false, fin: false, timers: [], intervals: [], cleanups: [],
    v: (a, b, d) => [a, b, d][lv - 1],
    q: sel => area.querySelector(sel),
    html: h => { area.innerHTML = h; },
    later(fn, ms) { const t = setTimeout(() => { if (!c.dead) fn(); }, ms); c.timers.push(t); return t; },
    every(fn, ms) { const t = setInterval(() => { if (!c.dead) fn(); }, ms); c.intervals.push(t); return t; },
    onStop(f) { c.cleanups.push(f); },
    fb(id, text) { const e = area.querySelector("#" + id); if (e) e.textContent = text; },
    finish(detail) {
      if (c.dead || c.fin) return;
      c.fin = true;
      c.later(() => complete(act.id, (detail || "已完成任務") + "（Level " + lv + "）"), 350);
    }
  };
  return c;
}

function complete(aid, detail) {
  stopRun();
  const a = ACT(aid);
  const st = curStudent();
  const preview = isStaff();
  if (!preview && st) {
    st.done[aid] = true;
    S.records.unshift({ t: Date.now(), date: new Date().toLocaleString("zh-HK", { hour12: false }), code: curCode(), name: st.name, aid, activity: a.name, goal: a.goal, detail: detail || "已完成任務" });
    if (S.records.length > 3000) S.records.length = 3000;
    save();
  }
  content.innerHTML = '<div class="panel center"><div class="success">🎉</div><h2>太棒了！完成「' + esc(a.name) + '」</h2>' +
    '<p class="muted">' + esc(detail || "已記錄本次訓練進度。") + '</p>' +
    (preview ? '<p class="muted">（治療師試玩，不會寫入學童紀錄）</p>' : '') +
    '<div class="row center-row"><button class="btn" type="button" id="bkHome">返回今日任務</button><button class="btn secondary" type="button" id="bkRec">查看訓練紀錄</button></div></div>';
  $("bkHome").addEventListener("click", () => setView("child"));
  $("bkRec").addEventListener("click", () => setView("records"));
}

function launch(aid, lvOverride) {
  const st = curStudent();
  const a = ACT(aid);
  if (!a) { notify("❌ 找不到此訓練活動"); return; }
  if (!isStaff() && !(st && st.week.includes(aid))) { notify("🔒 此活動尚未由治療師指派"); return; }
  const lv = lvOverride ? parseLevel(lvOverride) : parseLevel(st && st.levels[aid]);
  stopRun();
  content.innerHTML = '<div class="panel"><div class="row"><div><span class="badge">' + esc(a.goal) + '</span> <span class="pill">Level ' + lv + '</span><h2 class="h-tight">' + esc(a.icon) + ' ' + esc(a.name) + '</h2></div>' +
    '<button class="btn secondary" type="button" id="exitGame">← 返回列表</button></div><div id="gameArea" class="game"></div></div>';
  $("exitGame").addEventListener("click", () => { stopRun(); render(); });
  const area = $("gameArea");
  const ctx = makeCtx(area, a, lv);
  run = ctx;
  const fn = GAMES[a.mode] || GAMES.physical;
  try { fn(ctx, a); } catch (e) { console.error(e); area.innerHTML = '<div class="status">⚠️ 這個遊戲載入失敗，請返回再試。</div>'; }
}

/* ========== 遊戲：每款都有 Level 1 / 2 / 3，並且每次開始都會隨機 ========== */
const GAMES = {};

function randPos(prev, xr, yr, minDist) {
  let p;
  for (let i = 0; i < 30; i++) {
    p = { x: between(xr[0], xr[1]), y: between(yr[0], yr[1]) };
    if (!prev || Math.hypot(p.x - prev.x, p.y - prev.y) >= minDist) break;
  }
  return p;
}

/* 1 視覺跟隨：L1 大火箭、5 次；L2 中、7 次；L3 小、9 次且距離更遠 */
GAMES.tracking = c => {
  const N = c.v(5, 7, 9), fs = c.v(60, 48, 36), md = c.v(22, 30, 40);
  c.html('<div class="status">用眼睛跟著火箭，看到後再點擊。</div>' +
    rules("火箭追蹤", ["先用眼睛跟隨火箭。", "看到火箭後點擊。", "每次成功後火箭移動到新位置。", "完成" + N + "次後，遊戲立即結束。"]) +
    '<div class="track-row" id="tr"></div><div class="status">進度：<span id="n">0</span> / ' + N + '</div>');
  let n = 0, prev = null;
  const r = btn("🚀", "rocket");
  r.style.fontSize = fs + "px";
  c.q("#tr").appendChild(r);
  const move = () => {
    const p = randPos(prev, [6, 86], [26, 74], md);
    prev = p;
    r.style.left = p.x + "%"; r.style.top = p.y + "%";
  };
  move();
  r.addEventListener("click", () => {
    if (n >= N) return;
    n++;
    c.q("#n").textContent = n;
    if (n >= N) c.finish("火箭追蹤完成 " + N + " 次"); else move();
  });
};

/* 2 眼球跳動：L1 3 排×6 格；L2 4 排×8 格；L3 5 排×8 格、每排目標更多 */
GAMES.saccadic = c => {
  const rows = c.v(3, 4, 5), cols = c.v(6, 8, 8);
  const T = pick(["🐰", "🐱", "🐶", "🐼"]);
  const D = ["🐶", "🐱", "🦊", "🐼", "🐸", "🐻", "🐨", "🐵", "🐰"].filter(x => x !== T);
  const need = [], got = new Array(rows).fill(0), data = [];
  let total = 0, found = 0;
  for (let r = 0; r < rows; r++) {
    const k = c.v(2, 2 + rnd(2), 2 + rnd(3));
    need.push(k); total += k;
    const row = [];
    for (let i = 0; i < cols; i++) row.push(i < k ? T : pick(D));
    data.push(shuffle(row));
  }
  c.html('<div class="status">由左至右、上至下找出所有 ' + T + '。</div>' +
    rules("森林動物", ["請從最上面那一排開始找。", "每一排有 2 至 " + c.v(2, 3, 4) + " 個 " + T + "。", "必須找出上一排所有的目標，才可以選下一排。", "全部找齊才會完成。"]) +
    '<div class="cgrid" style="--cols:' + cols + ';--mw:760px;gap:4px" id="g"></div><div id="fb" class="status">請從第一排開始。</div>' +
    '<div class="status">已找到：<span id="cnt">0</span> / ' + total + '</div>');
  const g = c.q("#g");
  data.forEach((row, r) => row.forEach(icon => {
    const b = btn(icon, "cell small");
    b.addEventListener("click", () => {
      if (b.dataset.done) return;
      for (let i = 0; i < r; i++) if (got[i] < need[i]) { c.fb("fb", "👀 請先完成第 " + (i + 1) + " 排。"); flash(b); return; }
      if (icon === T) {
        b.dataset.done = "1"; b.classList.add("ok"); b.textContent = "✅";
        found++; got[r]++;
        c.fb("cnt", found);
        c.fb("fb", "✅ 找到了！繼續找。");
        if (found === total) { c.fb("fb", "🎉 全部找到！"); c.finish("找出全部 " + total + " 個 " + T); }
      } else { c.fb("fb", "這不是 " + T + " 喔。"); flash(b); }
    });
    g.appendChild(b);
  }));
};

/* 3 視覺掃視：格數 9 / 12 / 16，目標數 3-4 / 4-6 / 5-8 */
GAMES.scanning = c => {
  const themes = [
    { t: "⭐", l: "金色星星", title: "星星排排站：左至右掃視", d: ["🚗", "🌳", "🐶", "🚙", "🌲", "🚕", "🚌"] },
    { t: "🍎", l: "紅蘋果", title: "果園找找看：左至右掃視", d: ["🍌", "🍇", "🍊", "🥕", "🌽", "🥦", "🍞"] },
    { t: "🐶", l: "小狗", title: "動物排排隊：左至右掃視", d: ["🐱", "🐸", "🦋", "🐢", "🐥", "🐟", "🐞"] },
    { t: "🚗", l: "紅色汽車", title: "公路找找看：左至右掃視", d: ["🚲", "🚌", "✈️", "🚂", "🛵", "🚁", "⛵"] }
  ];
  const th = pick(themes), size = c.v(9, 12, 16), cols = c.v(3, 4, 4);
  const total = c.v(3 + rnd(2), 4 + rnd(3), 5 + rnd(4));
  const items = [];
  for (let i = 0; i < size; i++) items.push(i < total ? { icon: th.t, hit: true } : { icon: pick(th.d), hit: false });
  c.html('<div class="status">由左至右找出全部' + th.l + '（共 ' + total + ' 個）。</div>' +
    rules(th.title, ["由最左邊開始，一格一格向右找。", "找到一個目標後，再繼續向右掃視。", "所有圖片外觀相同，不會提示正確答案。", "找到全部 " + total + " 個目標後，遊戲立即結束。"]) +
    '<div class="cgrid" style="--cols:' + cols + ';--mw:' + (cols * 150) + 'px" id="g"></div><div id="fb" class="status">請由最左邊開始掃視。</div><div class="status">已找到：<span id="cnt">0</span> / ' + total + '</div>');
  let found = 0;
  shuffle(items).forEach(it => {
    const b = btn(it.icon, "cell");
    b.addEventListener("click", () => {
      if (b.dataset.done) return;
      if (!it.hit) { c.fb("fb", "再找一找，目標是" + th.l + "。"); flash(b); return; }
      b.dataset.done = "1"; b.classList.add("ok"); b.textContent = "✓";
      found++; c.fb("cnt", found);
      if (found >= total) { c.fb("fb", "🎉 全部找到！"); c.finish("找出全部 " + total + " 個" + th.l); }
      else c.fb("fb", "很好！繼續由左至右掃視。");
    });
    c.q("#g").appendChild(b);
  });
};

/* 4 視覺辨識：L1 3 關 9 選項；L2 4 關 16 選項；L3 5 關 16 個相似圖案 */
GAMES.match = c => {
  const pool = ["🔷", "🔶", "♦️", "🔹", "💠", "🔺", "🔻", "🟦", "🟧", "🟨", "🟩", "🟪", "🔴", "🔵", "🟢", "🟡"];
  const similar = ["🔷", "🔹", "💠", "🟦", "🔵", "🔶", "🟧", "🟠"];
  const total = c.v(3, 4, 5), nopt = c.v(9, 16, 16), cols = c.v(3, 4, 4);
  let round = 0, locked = false;
  function show() {
    locked = false;
    const src = c.lv === 3 ? similar : pool;
    const target = pick(src);
    let opts = [target];
    if (c.lv === 3) { while (opts.length < nopt) { const d = pick(src); if (d !== target) opts.push(d); } }
    else opts = opts.concat(sample(src.filter(x => x !== target), nopt - 1));
    c.html('<div class="status">目標圖案：<span class="big-emoji">' + target + '</span></div>' +
      rules("一樣嗎？", ["在下方 " + nopt + " 個圖案中，找出唯一 1 個與上方目標完全一樣的圖案。", "每一關只有 1 個正確答案" + (c.lv === 3 ? "，其他圖案會很相似。" : "。"), "共有 " + total + " 關。"]) +
      '<div class="cgrid" style="--cols:' + cols + ';--mw:' + (cols * 150) + 'px" id="g"></div><div class="status">第 ' + (round + 1) + ' / ' + total + ' 關</div>');
    shuffle(opts).forEach(icon => {
      const b = btn(icon, "cell light");
      b.addEventListener("click", () => {
        if (locked) return;
        if (icon === target) {
          locked = true; b.classList.add("correct"); b.textContent = "✅"; round++;
          if (round >= total) c.finish("完成 " + total + " 關視覺辨識"); else c.later(show, 450);
        } else flash(b);
      });
      c.q("#g").appendChild(b);
    });
  }
  show();
};

/* 5 圖底辨識：格數 12 / 15 / 20；L3 加入相似的干擾動物 */
GAMES.figure = c => {
  const SIM = { "🐰": "🐇", "🐱": "🐈", "🐶": "🐕", "🐼": "🐻" };
  const T = pick(Object.keys(SIM));
  let others = ["🌳", "🐶", "🍎", "🚗", "🐱", "🌸", "🍌", "🦊", "🌼", "🐼", "🐰", "🍓", "🌲", "🚌"].filter(x => x !== T);
  if (c.lv === 3) others = others.concat([SIM[T], SIM[T], SIM[T], SIM[T]]);
  const size = c.v(12, 15, 20), cols = c.v(4, 5, 5);
  const total = c.v(3, 4 + rnd(3), 6 + rnd(3));
  const items = shuffle(new Array(total).fill(T).concat(new Array(size - total).fill(0).map(() => pick(others))));
  let found = 0;
  c.html('<div class="status">在畫面中找出所有藏起來的 ' + T + '。</div>' +
    rules("找找藏起來", ["由左至右慢慢掃視。", "必須把畫面內全部 " + total + " 個 " + T + " 都找出來，才會通關。" + (c.lv === 3 ? "注意有相似的干擾動物。" : ""), "按錯可以再試。"]) +
    '<div class="cgrid field" style="--cols:' + cols + ';--mw:' + (cols * 125) + 'px" id="g"></div><div id="fb" class="status">已找到：0 / ' + total + '</div>');
  items.forEach(icon => {
    const b = btn(icon, "cell light");
    b.addEventListener("click", () => {
      if (b.dataset.done) return;
      if (icon === T) {
        b.dataset.done = "1"; b.classList.add("correct"); b.textContent = "✅"; found++;
        c.fb("fb", "已找到：" + found + " / " + total);
        if (found === total) c.finish("找出全部 " + total + " 個隱藏目標");
      } else flash(b);
    });
    c.q("#g").appendChild(b);
  });
};

/* 6 視覺知覺：L1 2×2 三關；L2 2×2→3×3 四關；L3 3×3→4×4 四關 */
GAMES.perception = c => {
  const P = shuffle(["#ef4444", "#3b82f6", "#22c55e", "#eab308", "#a855f7", "#f97316"]);
  const levels = c.lv === 1
    ? [{ size: 2, colors: P.slice(0, 2), count: 2 }, { size: 2, colors: P.slice(0, 2), count: 3 }, { size: 2, colors: P.slice(0, 3), count: 3 }]
    : c.lv === 2
      ? [{ size: 2, colors: P.slice(0, 2), count: 2 }, { size: 2, colors: P.slice(0, 3), count: 3 }, { size: 3, colors: P.slice(0, 3), count: 4 }, { size: 3, colors: P.slice(0, 4), count: 5 }]
      : [{ size: 3, colors: P.slice(0, 4), count: 5 }, { size: 3, colors: P.slice(0, 4), count: 6 }, { size: 4, colors: P.slice(0, 5), count: 8 }, { size: 4, colors: P.slice(0, 5), count: 10 }];
  let round = 0;
  const dot = col => '<div class="dot" style="background:' + col + '"></div>';
  function show() {
    const L = levels[round], n = L.size * L.size;
    const target = new Array(n).fill(null), user = new Array(n).fill(null);
    const cs = shuffle(L.colors);
    shuffle(Array.from({ length: n }, (_, i) => i)).slice(0, L.count).forEach((p, i) => { target[p] = cs[i % cs.length]; });
    let sel = L.colors[0];
    c.html('<div class="status">🧩 形狀拼拼樂</div>' +
      rules("空間位置模仿", ["觀察左邊的目標圖案。", "在右邊空白的格子中，點選下方顏色，畫出完全一樣的圖案。", "完成後按「檢查答案」。"]) +
      '<div class="two pair"><div class="center"><h4>目標</h4><div class="pgrid" style="--cols:' + L.size + '">' +
      target.map(col => '<div class="pcell">' + (col ? dot(col) : "") + '</div>').join("") + '</div></div>' +
      '<div class="center"><h4>你的畫板</h4><div class="pgrid mine" style="--cols:' + L.size + '" id="ug"></div></div></div>' +
      '<div class="center"><div>選擇顏色：</div><div id="pal" class="palette"></div></div>' +
      '<button class="btn block" type="button" id="chk">檢查答案</button><div id="fb" class="status">第 ' + (round + 1) + ' / ' + levels.length + ' 關</div>');
    const ug = c.q("#ug");
    for (let i = 0; i < n; i++) {
      const cell = document.createElement("div");
      cell.className = "pcell click";
      cell.addEventListener("click", () => {
        if (user[i] === sel) { user[i] = null; cell.innerHTML = ""; }
        else { user[i] = sel; cell.innerHTML = dot(sel); }
      });
      ug.appendChild(cell);
    }
    const pal = c.q("#pal");
    shuffle(L.colors).forEach(col => {
      const b = btn("", "swatch" + (col === sel ? " on" : ""));
      b.style.background = col;
      b.setAttribute("aria-label", "顏色");
      b.addEventListener("click", () => {
        sel = col;
        Array.from(pal.children).forEach(x => x.classList.remove("on"));
        b.classList.add("on");
      });
      pal.appendChild(b);
    });
    c.q("#chk").addEventListener("click", () => {
      if (target.every((t, i) => t === user[i])) {
        round++;
        if (round >= levels.length) c.finish("完成全部 " + levels.length + " 關空間位置模仿"); else show();
      } else c.fb("fb", "❌ 有些位置或顏色不對喔，再檢查看看。");
    });
  }
  show();
};

/* 7 手眼協調：L1 5 次大目標；L2 7 次；L3 9 次、目標較小且不點會自己跳走 */
GAMES.catch = c => {
  const N = c.v(5, 7, 9), fs = c.v(64, 50, 38);
  const T = pick(["⭐", "🌟", "🎈", "🦋"]);
  c.html('<div class="status">' + T + ' 找到並點擊。完成' + N + '次。</div>' +
    rules("接住目標", ["先用眼睛追蹤目標。", "目標會清楚顯示在遊戲區。" + (c.lv === 3 ? "不點的話，目標會自己跳走。" : ""), "看到後點擊。", "完成" + N + "次後，遊戲立即結束。"]) +
    '<div class="stage" id="st"></div><div id="fb" class="status">請先找到目標。</div><div class="status">進度：<span id="cnt">0</span> / ' + N + '</div>');
  const star = btn(T, "star");
  star.style.fontSize = fs + "px";
  c.q("#st").appendChild(star);
  let n = 0, prev = null;
  const place = () => {
    const p = randPos(prev, [4, 82], [6, 70], 30);
    prev = p;
    star.style.left = p.x + "%"; star.style.top = p.y + "%";
  };
  place();
  if (c.lv === 3) c.every(() => { if (n < N) place(); }, 2400);
  star.addEventListener("click", () => {
    if (n >= N) return;
    n++; c.fb("cnt", n);
    if (n < N) { c.fb("fb", "很好！繼續追蹤。"); place(); }
    else { c.fb("fb", "🎉 完成！"); c.finish("接住目標完成 " + N + " 次"); }
  });
};

/* 8 節拍：L1 40 秒慢速；L2 60 秒；L3 75 秒快速、判定更嚴 */
GAMES.rhythm = c => {
  const DUR = c.v(40, 60, 75), SPEED = c.v(90, 120, 160), GAP = c.v(1000, 700, 450), WIN = c.v(55, 45, 35);
  const W = 400, H = 360, hitY = 290;
  const cols = [50, 150, 250, 350], colors = ["#ef4444", "#3b82f6", "#22c55e", "#eab308"], icons = ["🔴", "🔵", "🟢", "🟡"];
  c.html('<div class="status">🎵 音樂節拍：方塊掉落到圓圈時按按鈕。</div>' +
    rules("彩色大合照（節拍版）", ["方塊會從上方掉落。", "當方塊剛好落入圓圈時，按下下方對應顏色的按鈕。", "遊戲持續 " + DUR + " 秒。"]) +
    '<div class="row narrow"><b>⏱️ 剩餘：<span id="tm">' + DUR + '</span> 秒</b><b>⭐ 得分：<span id="sc">0</span></b></div>' +
    '<div class="rhythm"><canvas id="rc" width="' + W + '" height="' + H + '"></canvas><div class="rbtns" id="rb"></div></div>');
  const x = c.q("#rc").getContext("2d");
  let score = 0, left = DUR, over = false, lastCol = -1;
  const notes = [], pops = [];
  function spawn() {
    if (over) return;
    let col = rnd(4);
    if (col === lastCol && Math.random() < 0.6) col = (col + 1 + rnd(3)) % 4;
    lastCol = col;
    notes.push({ col, y: -20 });
    c.later(spawn, GAP + Math.random() * GAP * 0.9);
  }
  c.later(spawn, 800);
  let prev = performance.now(), raf = 0;
  function loop(t) {
    if (c.dead) return;
    const dt = Math.min(0.05, (t - prev) / 1000); prev = t;
    x.clearRect(0, 0, W, H);
    x.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      x.strokeStyle = "rgba(255,255,255,.12)"; x.beginPath(); x.moveTo(cols[i], 0); x.lineTo(cols[i], H); x.stroke();
      x.strokeStyle = colors[i]; x.beginPath(); x.arc(cols[i], hitY, 35, 0, Math.PI * 2); x.stroke();
    }
    for (let i = notes.length - 1; i >= 0; i--) {
      const n = notes[i];
      n.y += SPEED * dt;
      if (n.y > H + 30) { notes.splice(i, 1); continue; }
      x.fillStyle = colors[n.col];
      x.fillRect(cols[n.col] - 25, n.y - 12, 50, 24);
    }
    for (let i = pops.length - 1; i >= 0; i--) {
      const p = pops[i];
      p.life -= dt; p.y -= 30 * dt;
      if (p.life <= 0) { pops.splice(i, 1); continue; }
      x.globalAlpha = Math.min(1, p.life * 2);
      x.fillStyle = "#fff"; x.font = "bold 22px sans-serif"; x.textAlign = "center";
      x.fillText("Perfect!", p.x, p.y);
      x.globalAlpha = 1;
    }
    raf = requestAnimationFrame(loop);
  }
  raf = requestAnimationFrame(loop);
  c.onStop(() => cancelAnimationFrame(raf));
  function hit(i, b) {
    if (over) return;
    b.classList.add("lit");
    setTimeout(() => b.classList.remove("lit"), 150);
    let best = -1, bd = 1e9;
    notes.forEach((n, k) => { if (n.col === i) { const d = Math.abs(n.y - hitY); if (d < WIN && d < bd) { bd = d; best = k; } } });
    if (best >= 0) { notes.splice(best, 1); score += 10; c.fb("sc", score); pops.push({ x: cols[i], y: hitY - 45, life: 0.7 }); }
  }
  const rb = c.q("#rb");
  icons.forEach((ic, i) => {
    const b = btn(ic, "rbtn");
    b.style.borderColor = colors[i];
    b.addEventListener("pointerdown", e => { e.preventDefault(); hit(i, b); });
    rb.appendChild(b);
  });
  c.every(() => {
    left--; c.fb("tm", Math.max(0, left));
    if (left <= 0 && !over) { over = true; c.finish("節拍遊戲得分：" + score); }
  }, 1000);
};

/* 9 手指獨立：L1 6 個；L2 8 個；L3 10 個且要按提示次序點 */
GAMES.finger = c => {
  const pool = [["🍎", "蘋果"], ["🍌", "香蕉"], ["🍇", "提子"], ["🍓", "士多啤梨"], ["🥕", "紅蘿蔔"], ["🍪", "曲奇"], ["🍉", "西瓜"], ["🍐", "梨"], ["🍊", "橙"], ["🍒", "車厘子"], ["🌽", "粟米"], ["🍞", "麵包"]];
  const N = c.v(6, 8, 10), cols = c.v(3, 4, 5), ordered = c.lv === 3;
  const foods = sample(pool, N);
  const seq = shuffle(foods);
  c.html('<div class="status">用一隻手指點一下食物。</div>' +
    rules("單指點擊", ["一次點一個食物。", ordered ? "按上方提示的食物，一個接一個點。" : "每個食物只算一次。", "完成" + N + "個食物後，遊戲立即結束。"]) +
    (ordered ? '<div class="status big-emoji" id="fp"></div>' : '') +
    '<div class="cgrid" style="--cols:' + cols + ';--mw:' + (cols * 110) + 'px" id="g"></div><div class="status">已點：<span id="cnt">0</span> / ' + N + '</div>');
  let n = 0;
  const showNext = () => { const e = c.q("#fp"); if (e && seq[n]) e.textContent = "請點：" + seq[n][0] + " " + seq[n][1]; };
  showNext();
  foods.forEach(f => {
    const b = btn("", "cell light food-btn");
    b.innerHTML = '<span>' + f[0] + '</span><small>' + f[1] + '</small>';
    b.addEventListener("click", () => {
      if (b.classList.contains("faded")) return;
      if (ordered && seq[n] !== f) { flash(b); return; }
      b.classList.add("faded"); n++; c.fb("cnt", n);
      if (n >= N) c.finish("完成 " + N + " 個食物單指點擊"); else showNext();
    });
    c.q("#g").appendChild(b);
  });
};

/* 10 手指靈巧：3 / 4 / 5 組配對 */
GAMES.dexterity = c => {
  const N = c.v(3, 4, 5);
  const cl = shuffle(["#ef4444", "#3b82f6", "#22c55e", "#eab308", "#a855f7", "#f97316", "#ec4899"]).slice(0, N);
  const shapes = shuffle(["⬟", "◆", "⬢", "★", "♥", "▲", "●"]).slice(0, N);
  c.html('<div class="status">把彩色小圓球拖（或先點圓球，再點目標）到相同顏色的圖形。</div>' +
    rules("小珠找家", ["不需要閱讀顏色名稱，只看顏色。", "把每個彩色圓球拖到相同顏色的目標圖形；也可以先點圓球，再點目標。", N + "個顏色全部配對後，遊戲立即結束。"]) +
    '<div class="two pair"><div class="card"><h3>🔵 彩色小圓球</h3><div class="five" style="grid-template-columns:repeat(' + Math.min(N, 5) + ',1fr)" id="beads"></div></div><div class="card"><h3>🎯 目標圖形</h3><div class="five" style="grid-template-columns:repeat(' + Math.min(N, 5) + ',1fr)" id="slots"></div></div></div>' +
    '<div id="fb" class="status">完成：0 / ' + N + '</div>');
  const beads = [], slots = [];
  let sel = null, placed = 0;
  function put(src, dst) {
    if (slots[dst].dataset.done) return;
    if (src !== dst) { flash(slots[dst]); c.fb("fb", "再看看顏色。"); return; }
    beads[src].disabled = true; beads[src].classList.remove("sel"); beads[src].style.opacity = ".2";
    slots[dst].dataset.done = "1"; slots[dst].textContent = "✓"; slots[dst].classList.add("filled");
    sel = null; placed++;
    c.fb("fb", "完成：" + placed + " / " + N);
    if (placed >= N) c.finish("完成 " + N + " 色小珠配對");
  }
  const mkBead = i => {
    const b = btn("●", "bead");
    b.style.background = cl[i]; b.draggable = true;
    b.addEventListener("dragstart", e => e.dataTransfer.setData("text/plain", String(i)));
    b.addEventListener("click", () => { beads.forEach(x => x.classList.remove("sel")); sel = i; b.classList.add("sel"); });
    beads[i] = b;
    return b;
  };
  const mkSlot = i => {
    const s = document.createElement("div");
    s.className = "slot"; s.textContent = shapes[i]; s.style.borderColor = cl[i]; s.style.color = cl[i];
    s.addEventListener("dragover", e => e.preventDefault());
    s.addEventListener("drop", e => { e.preventDefault(); put(Number(e.dataTransfer.getData("text/plain")), i); });
    s.addEventListener("click", () => { if (sel !== null) put(sel, i); });
    slots[i] = s;
    return s;
  };
  const idx = Array.from({ length: N }, (_, i) => i);
  shuffle(idx).forEach(i => c.q("#beads").appendChild(mkBead(i)));
  shuffle(idx).forEach(i => c.q("#slots").appendChild(mkSlot(i)));
};

/* 11 找不同：L1 1 關 3 處、5 條命；L2 2 關 4 處；L3 2 關 5 處、2 條命、判定更嚴 */
GAMES.difference = c => {
  const pool = [
    { bg: "linear-gradient(#a9e1ff 0 61%,#9fda83 61%)",
      items: [["left:12%;top:10%;font-size:42px", "☀️", "🌙"], ["right:12%;top:13%;font-size:33px", "🌤️", "☁️"], ["left:16%;bottom:9%;font-size:68px", "🏠", "🏡"], ["left:52%;bottom:13%;font-size:60px", "🌳", "🌲"], ["right:12%;bottom:11%;font-size:54px", "🚗", "🚌"]],
      diffs: [[15, 18], [85, 18], [20, 73], [55, 71], [84, 73]] },
    { bg: "linear-gradient(#1e1e3f 0 70%,#4b5320 70%)",
      items: [["left:10%;top:15%;font-size:42px", "🌟", "⭐"], ["right:10%;top:20%;font-size:33px", "🚀", "🛸"], ["left:40%;bottom:35%;font-size:60px", "🌕", "🌙"], ["right:20%;bottom:10%;font-size:54px", "👽", "👾"], ["left:20%;bottom:15%;font-size:68px", "🏕️", "⛺"]],
      diffs: [[12, 20], [88, 25], [45, 60], [75, 80], [25, 75]] },
    { bg: "linear-gradient(#fde68a 0 55%,#86efac 55%)",
      items: [["left:8%;top:12%;font-size:42px", "🦅", "🕊️"], ["right:10%;top:18%;font-size:36px", "🎈", "🪁"], ["left:44%;bottom:30%;font-size:60px", "🐄", "🐑"], ["right:14%;bottom:12%;font-size:54px", "🚜", "🚲"], ["left:18%;bottom:10%;font-size:64px", "🏚️", "⛪"]],
      diffs: [[12, 20], [86, 26], [49, 54], [78, 72], [23, 73]] }
  ];
  const NEED = c.v(3, 4, 5), SC = c.v(1, 2, 2), LIVES = c.v(5, 3, 2), TOL = c.v(60, 42, 30);
  const scenes = sample(pool, SC).map(s => ({ s, active: sample([0, 1, 2, 3, 4], NEED) }));
  const swap = Math.random() < 0.5;
  let lv = 0, lives = LIVES, found = 0, locked = false, marks = [];
  const hearts = () => lives > 0 ? "❤️".repeat(lives) : "💔";
  function scene(o, right) {
    let h = '<div class="diff-scene" style="background:' + o.s.bg + '">';
    o.s.items.forEach((it, i) => { h += '<div style="position:absolute;' + it[0] + '">' + (right && o.active.includes(i) ? it[2] : it[1]) + '</div>'; });
    return h + '</div>';
  }
  function start() {
    const o = scenes[lv];
    lives = LIVES; found = 0; locked = false; marks = o.active.map(() => false);
    c.html('<div class="status">🕵️ 找出兩張相似圖片的 ' + NEED + ' 個不同之處。</div>' +
      rules("偵探找不同", ["比較左、右兩張圖片。", "直接點按不同的位置附近。", "找到全部 " + NEED + " 個不同之處才會完成本關。", "共有 " + SC + " 關；生命用完會重新開始本關。"]) +
      '<div class="row narrow wide"><b id="life">生命：' + hearts() + '</b><b id="cnt">第 ' + (lv + 1) + ' 關 - 找到：0 / ' + NEED + '</b></div>' +
      '<div class="two pair wide"><div class="card a"><b>圖片 A</b>' + scene(o, swap) + '</div><div class="card b"><b>圖片 B</b>' + scene(o, !swap) + '</div></div>' +
      '<div id="fb" class="status">仔細比較，再點按不同的位置。</div>');
    c.area.querySelectorAll(".diff-scene").forEach(sc => sc.addEventListener("pointerdown", e => tap(e, sc)));
  }
  function tap(e, sc) {
    if (locked) return;
    const o = scenes[lv], r = sc.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width * 100, py = (e.clientY - r.top) / r.height * 100;
    let hitI = -1;
    o.active.forEach((ai, i) => {
      if (marks[i]) return;
      const d = o.s.diffs[ai];
      const dist = Math.hypot((d[0] - px) / 100 * r.width, (d[1] - py) / 100 * r.height);
      if (dist < TOL && hitI < 0) hitI = i;
    });
    if (hitI >= 0) {
      marks[hitI] = true; found++;
      const d = o.s.diffs[o.active[hitI]];
      c.area.querySelectorAll(".diff-scene").forEach(s => {
        const m = document.createElement("span");
        m.className = "mark"; m.textContent = "✓";
        m.style.left = d[0] + "%"; m.style.top = d[1] + "%";
        s.appendChild(m);
      });
      c.fb("cnt", "第 " + (lv + 1) + " 關 - 找到：" + found + " / " + NEED);
      c.fb("fb", "✅ 找到了！繼續找其他不同。");
      if (found === NEED) {
        locked = true;
        if (lv < SC - 1) { c.fb("fb", "🎉 本關完成！準備進入下一關。"); c.later(() => { lv++; start(); }, 1500); }
        else { c.fb("fb", "🎉 全部完成！"); c.finish("完成 " + SC + " 關找不同挑戰"); }
      }
    } else {
      lives--; c.fb("life", "生命：" + hearts());
      if (lives > 0) c.fb("fb", "再看清楚一點，剩下 " + lives + " 格生命。");
      else { c.fb("fb", "💔 生命用完，這關重新開始。"); locked = true; c.later(start, 1000); }
    }
  }
  start();
};

/* 12 序列記憶：L1 5 關、燈慢；L2 8 關；L3 10 關、起始 3 個、燈快 */
GAMES.sequence = c => {
  const MAX = c.v(5, 8, 10), START = c.v(2, 2, 3), STEP = c.v(1100, 800, 550), ON = Math.round(STEP * 0.6);
  const colors = ["#ef4444", "#22c55e", "#eab308", "#3b82f6"], icons = ["🔴", "🟢", "🟡", "🔵"];
  c.html('<div class="status">先看機器人按鈕亮起的順序，然後按回相同順序。</div>' +
    rules("機器人按鈕", ["按鈕會逐一亮起，請先用眼睛記住。", "燈光熄滅後才可以作答。", "答錯會重新觀看同一輪的順序。", "共 " + MAX + " 關，難度慢慢升級。"]) +
    '<div class="cgrid" style="--cols:4;--mw:440px" id="g"></div><div id="fb" class="status">準備中…</div><div class="status">第 <span id="rd">1</span> / ' + MAX + ' 關</div>');
  const pads = [];
  let round = 0, seq = [], step = 0;
  const lock = v => pads.forEach(p => { p.disabled = v; });
  const lit = (i, on) => { pads[i].style.background = on ? colors[i] : ""; pads[i].style.boxShadow = on ? "0 0 0 6px " + colors[i] + "66, 0 0 28px " + colors[i] : ""; };
  function play() {
    step = 0; lock(true);
    c.fb("fb", "👀 請看清楚亮起的順序。");
    seq.forEach((p, k) => {
      c.later(() => lit(p, true), 500 + k * STEP);
      c.later(() => lit(p, false), 500 + k * STEP + ON);
    });
    c.later(() => { lock(false); c.fb("fb", "現在請按回相同順序。"); }, 650 + seq.length * STEP);
  }
  function next() {
    seq = [];
    const L = START + Math.floor(round / 2);
    for (let i = 0; i < L; i++) {
      let p = rnd(4);
      if (i > 0 && p === seq[i - 1] && Math.random() < 0.7) p = (p + 1 + rnd(3)) % 4;
      seq.push(p);
    }
    c.fb("rd", round + 1);
    play();
  }
  function press(i) {
    if (i !== seq[step]) { c.fb("fb", "再看一次這個順序。"); lock(true); c.later(play, 900); return; }
    lit(i, true); c.later(() => lit(i, false), 250);
    step++;
    if (step === seq.length) {
      round++; lock(true);
      if (round >= MAX) c.finish("完成全部 " + MAX + " 關序列記憶");
      else { c.fb("fb", "✅ 正確！下一關準備中。"); c.later(next, 900); }
    }
  }
  shuffle([0, 1, 2, 3]).forEach(i => {
    const b = btn(icons[i], "cell");
    b.disabled = true;
    b.addEventListener("click", () => press(i));
    c.q("#g").appendChild(b); pads[i] = b;
  });
  next();
};

/* 13 雙側協調：L1 3 關×3 步；L2 4 關×4 步；L3 5 關×6 步 */
GAMES.bilateral = c => {
  const MAX = c.v(3, 4, 5), LEN = c.v(3, 4, 6);
  let round = 0, step = 0, seq = [];
  function show() {
    seq = []; step = 0;
    for (let i = 0; i < LEN; i++) seq.push(i > 0 && Math.random() < 0.65 ? 1 - seq[i - 1] : rnd(2));
    c.html('<div class="status">👐 左手按紅色，右手按藍色。</div>' +
      rules("左右小路", ["左手代表紅色 🔴。", "右手代表藍色 🔵。", "每一關會出現" + LEN + "個顏色組合。", "請按照畫面由左至右的順序，使用對應的手按顏色。", "完成" + MAX + "關後，遊戲立即結束。"]) +
      '<div class="pill">第 ' + (round + 1) + ' / ' + MAX + ' 關</div><div class="combo" id="cb"></div><div id="hp" class="status"></div>' +
      '<div class="hands"><button type="button" class="hand red" id="hl">🔴<br>左手</button><button type="button" class="hand blue" id="hr">🔵<br>右手</button></div>' +
      '<div class="status">本關進度：<span id="bs">0</span> / ' + LEN + '</div>');
    seq.forEach(v => { const s = document.createElement("span"); s.textContent = v === 0 ? "🔴" : "🔵"; c.q("#cb").appendChild(s); });
    prompt();
    c.q("#hl").addEventListener("click", () => press(0));
    c.q("#hr").addEventListener("click", () => press(1));
  }
  function prompt() { c.fb("hp", "下一步：用" + (seq[step] === 0 ? "左手 🔴" : "右手 🔵")); }
  function press(side) {
    if (step >= LEN) return;
    if (side !== seq[step]) { c.fb("hp", side === 0 ? "❌ 這一步要用右手按藍色。" : "❌ 這一步要用左手按紅色。"); return; }
    const sp = c.q("#cb").children[step];
    sp.textContent = "✅"; sp.classList.add("done");
    step++; c.fb("bs", step);
    if (step >= LEN) {
      round++;
      if (round >= MAX) c.finish("完成全部 " + MAX + " 關雙側協調");
      else { c.fb("hp", "✅ 關卡完成！下一關。"); c.later(show, 800); }
    } else prompt();
  }
  show();
};

/* 14 動作計劃：3 / 4 / 5 關 */
GAMES.planning = c => {
  const N = c.v(3, 4, 5);
  const levels = shuffle([
    ["伸高高", "雙手向上伸直", ["🧍", "🙋", "🙆"], "像機械人一樣雙手伸高，停住 3 秒。"],
    ["飛機手", "雙手平舉張開", ["🧍", "🤸", "✈️"], "雙手張開像飛機，慢慢數 3 下。"],
    ["機械人深蹲", "雙手向前、屈膝", ["🧍", "🧎", "🧍"], "雙手向前，慢慢蹲下再站起。"],
    ["左右轉轉", "雙手叉腰、向左右轉", ["⬅️", "➡️", "🕺"], "身體向左、向右各轉一次。"],
    ["單腳站", "雙手叉腰、單腳站", ["🧍", "🦩", "🧍"], "單腳站穩，慢慢數 3 下。"],
    ["拍拍手", "拍手、拍腿、拍手", ["👏", "🦵", "👏"], "拍手、拍腿、再拍手。"]
  ]).slice(0, N);
  let lv = 0;
  function show() {
    const L = levels[lv];
    let step = 0;
    c.html('<div class="status">🤖 模仿三個機械人動作，每做完一個動作就按一下。</div>' +
      rules("機器人組裝／動作模仿", ["先看清楚 3 幅機械人示範圖。", "跟著做相同動作；家長可協助確認安全及姿勢。", "按次序完成三個動作，再按『我完成了』。", "共有 " + N + " 關。"]) +
      '<div class="pill">第 ' + (lv + 1) + ' / ' + N + ' 關：' + L[0] + '</div><div class="cgrid" style="--cols:3;--mw:560px" id="g"></div>' +
      '<div class="note">🎯 ' + L[3] + '</div><button class="btn block" type="button" id="ok" disabled>我完成了 ' + (lv === N - 1 ? "🎉" : "▶") + '</button>');
    const cards = [];
    for (let i = 0; i < 3; i++) {
      const b = btn("", "cell light pose");
      b.innerHTML = '<span>' + L[2][i] + '</span><small>動作 ' + (i + 1) + '</small>';
      b.disabled = i !== 0;
      b.addEventListener("click", () => {
        b.classList.add("correct"); b.disabled = true; step++;
        if (cards[step]) cards[step].disabled = false; else c.q("#ok").disabled = false;
      });
      c.q("#g").appendChild(b); cards.push(b);
    }
    c.q("#ok").addEventListener("click", () => {
      lv++;
      if (lv >= N) c.finish("完成 " + N + " 關動作模仿"); else show();
    });
  }
  show();
};

/* 15 迷宮：L1 小迷宮（闊通道、5 命）；L2 中；L3 大迷宮（窄通道、2 命） */
function makeMaze(COLS, ROWS) {
  const g = [];
  for (let r = 0; r < ROWS; r++) g.push(new Array(COLS).fill("#"));
  const seen = {};
  const stack = [[1, 1]];
  g[1][1] = " "; seen["1,1"] = true;
  while (stack.length) {
    const [x, y] = stack[stack.length - 1];
    const nb = shuffle([[2, 0], [-2, 0], [0, 2], [0, -2]]).map(d => [x + d[0], y + d[1], d]).filter(n => n[0] > 0 && n[0] < COLS - 1 && n[1] > 0 && n[1] < ROWS - 1 && !seen[n[0] + "," + n[1]]);
    if (!nb.length) { stack.pop(); continue; }
    const n = nb[0];
    g[y + n[2][1] / 2][x + n[2][0] / 2] = " ";
    g[n[1]][n[0]] = " ";
    seen[n[0] + "," + n[1]] = true;
    stack.push([n[0], n[1]]);
  }
  g[1][1] = "S"; g[ROWS - 2][COLS - 2] = "E";
  return g.map(r => r.join(""));
}
GAMES.maze = c => {
  const COLS = c.v(9, 13, 17), ROWS = c.v(5, 7, 9), CS = c.v(72, 50, 38), LIVES = c.v(5, 3, 2);
  const L = makeMaze(COLS, ROWS);
  const EX = COLS - 2, EY = ROWS - 2;
  let hp = LIVES, tracing = false, done = false, locked = false, last = null;
  c.html('<div class="status">🧭 從入口走到出口，不要碰牆。</div>' +
    rules("迷宮小探險", ["由綠色入口 🟢 開始。", "用手指沿著白色通道畫路線。", "碰到藍色牆壁會失去1點生命。", "共有" + LIVES + "點生命。生命用完要重新開始。", "成功走到終點 🏁 後完成遊戲。"]) +
    '<div class="row narrow"><b>❤️ 生命：<span id="hp">' + LIVES + '</span> / ' + LIVES + '</b><span class="pill">🟢 入口 → 🏁 出口</span></div>' +
    '<canvas id="mz" class="mazecv" width="' + (COLS * CS) + '" height="' + (ROWS * CS) + '"></canvas><div id="fb" class="status">從 🟢 入口開始。</div><button type="button" class="btn secondary" id="rs">重新開始</button>');
  const cv = c.q("#mz"), x = cv.getContext("2d");
  function draw() {
    x.save();
    x.clearRect(0, 0, cv.width, cv.height);
    x.lineWidth = 1; x.lineCap = "butt"; x.strokeStyle = "#cbd5e1";
    for (let r = 0; r < ROWS; r++) for (let q = 0; q < COLS; q++) {
      const ch = L[r][q];
      x.fillStyle = ch === "#" ? "#315384" : "#fff";
      x.fillRect(q * CS, r * CS, CS, CS);
      x.strokeRect(q * CS, r * CS, CS, CS);
      if (ch === "S" || ch === "E") {
        x.fillStyle = "#000"; x.font = Math.round(CS * 0.56) + "px sans-serif"; x.textAlign = "center"; x.textBaseline = "middle";
        x.fillText(ch === "S" ? "🟢" : "🏁", q * CS + CS / 2, r * CS + CS / 2);
      }
    }
    x.restore();
  }
  const pt = e => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * cv.width / r.width, y: (e.clientY - r.top) * cv.height / r.height }; };
  const cell = p => ({ x: Math.floor(p.x / CS), y: Math.floor(p.y / CS) });
  const wall = p => { const k = cell(p); return k.x < 0 || k.x >= COLS || k.y < 0 || k.y >= ROWS || L[k.y][k.x] === "#"; };
  function reset() { hp = LIVES; tracing = false; done = false; locked = false; c.fb("hp", LIVES); c.fb("fb", "從 🟢 入口開始。"); draw(); }
  function lose() {
    hp--; tracing = false; c.fb("hp", hp); draw();
    if (hp <= 0) { locked = true; c.fb("fb", "💔 生命用完，請重新開始。"); c.later(reset, 800); }
    else c.fb("fb", "💥 撞牆！失去1點生命，請回到入口再試。");
  }
  draw();
  cv.addEventListener("pointerdown", e => {
    if (done || locked) return;
    const p = pt(e), k = cell(p);
    if (k.x === 1 && k.y === 1) { tracing = true; last = p; try { cv.setPointerCapture(e.pointerId); } catch (er) { /* ignore */ } c.fb("fb", "很好！沿著白色通道走。"); }
    else c.fb("fb", "請從 🟢 入口開始。");
  });
  cv.addEventListener("pointermove", e => {
    if (!tracing || done) return;
    const p = pt(e), d = Math.hypot(p.x - last.x, p.y - last.y), n = Math.max(1, Math.ceil(d / 6));
    for (let i = 1; i <= n; i++) {
      const q = { x: last.x + (p.x - last.x) * i / n, y: last.y + (p.y - last.y) * i / n };
      if (wall(q)) { lose(); return; }
    }
    x.save();
    x.strokeStyle = "#ff7a00"; x.lineWidth = Math.max(5, CS * 0.16); x.lineCap = "round";
    x.beginPath(); x.moveTo(last.x, last.y); x.lineTo(p.x, p.y); x.stroke();
    x.restore();
    last = p;
    const k = cell(p);
    if (k.x === EX && k.y === EY) { done = true; tracing = false; c.fb("fb", "🎉 成功找到 🏁 出口！"); c.finish("成功通過迷宮"); }
  });
  const stop = () => { tracing = false; };
  cv.addEventListener("pointerup", stop);
  cv.addEventListener("pointercancel", stop);
  c.q("#rs").addEventListener("click", reset);
};

const ANIMALS = {
  lion: f => '<svg viewBox="0 0 100 100" style="transform:scaleX(' + f + ')"><circle cx="50" cy="50" r="40" fill="#d99b58" stroke="#5c3a21" stroke-width="8"/><circle cx="50" cy="50" r="28" fill="#f4d0a9"/><circle cx="40" cy="45" r="5"/><circle cx="60" cy="45" r="5"/><polygon points="45,55 55,55 50,62"/><circle cx="18" cy="30" r="8" fill="#5c3a21"/></svg>',
  cat: f => '<svg viewBox="0 0 100 100" style="transform:scaleX(' + f + ')"><rect x="25" y="35" width="50" height="45" rx="8" fill="#7d8085" stroke="#000" stroke-width="4"/><polygon points="25,35 35,35 25,15" fill="#7d8085" stroke="#000" stroke-width="3"/><polygon points="75,35 65,35 75,15" fill="#7d8085" stroke="#000" stroke-width="3"/><circle cx="40" cy="55" r="4"/><circle cx="60" cy="55" r="4"/><path d="M 25 55 L 10 50 M 25 60 L 10 60 M 25 65 L 10 70" stroke="#000" stroke-width="2"/></svg>',
  tiger: f => '<svg viewBox="0 0 100 100" style="transform:scaleX(' + f + ')"><rect x="15" y="30" width="70" height="40" rx="10" fill="#f98e1d" stroke="#000" stroke-width="4"/><circle cx="30" cy="45" r="4"/><rect x="70" y="35" width="15" height="4"/><rect x="70" y="48" width="15" height="4"/><rect x="70" y="61" width="15" height="4"/><rect x="11" y="45" width="4" height="10" fill="#fcd34d"/></svg>',
  fish: f => '<svg viewBox="0 0 100 100" style="transform:scaleX(' + f + ')"><circle cx="55" cy="50" r="25" fill="#00b4ff" stroke="#000" stroke-width="4"/><polygon points="30,50 10,35 10,65" fill="#00b4ff" stroke="#000" stroke-width="4"/><circle cx="70" cy="45" r="4"/></svg>',
  dog: f => '<svg viewBox="0 0 100 100" style="transform:scaleX(' + f + ')"><rect x="25" y="35" width="60" height="35" rx="12" fill="#8b5a2b" stroke="#000" stroke-width="4"/><rect x="15" y="35" width="15" height="25" rx="7" fill="#5c3a21" stroke="#000" stroke-width="3"/><circle cx="35" cy="50" r="4"/><circle cx="25" cy="65" r="3"/></svg>'
};
/* 16 注意力：L1 4 題 4 選項；L2 6 題 6 選項；L3 8 題 9 選項（要分辨左右方向） */
GAMES.attention = c => {
  const MAX = c.v(4, 6, 8), NO = c.v(4, 6, 9), cols = c.v(2, 3, 3), keys = Object.keys(ANIMALS);
  let round = 0, locked = false, lastT = "";
  function show() {
    locked = false;
    let tt = pick(keys);
    if (tt === lastT) tt = pick(keys.filter(k => k !== lastT));
    lastT = tt;
    const tf = Math.random() < 0.5 ? 1 : -1;
    const opts = [{ t: tt, f: tf, ok: true }], seen = new Set([tt + tf]);
    while (opts.length < NO) {
      const t = c.lv === 1 ? pick(keys.filter(k => k !== tt)) : pick(keys), f = c.lv === 1 ? tf : (Math.random() < 0.5 ? 1 : -1);
      if (!seen.has(t + f)) { seen.add(t + f); opts.push({ t, f, ok: false }); }
    }
    c.html('<div class="status">🎯 找對才按：找出與上方完全一樣的動物。</div>' +
      rules("動物找對才按", ["仔細觀察上方目標動物的形狀和面向。", "在下方 " + NO + " 個選項中，只有 1 個完全一樣。", "答對 " + MAX + " 題完成遊戲。"]) +
      '<div class="target-box">' + ANIMALS[tt](tf) + '</div><div class="cgrid" style="--cols:' + cols + ';--mw:' + (cols * 180) + 'px" id="g"></div><div id="fb" class="status">第 ' + (round + 1) + ' / ' + MAX + ' 題</div>');
    shuffle(opts).forEach(o => {
      const b = btn("", "cell light animal");
      b.innerHTML = ANIMALS[o.t](o.f);
      b.addEventListener("click", () => {
        if (locked) return;
        if (o.ok) {
          locked = true; b.classList.add("correct"); round++;
          if (round >= MAX) c.finish("完成全部 " + MAX + " 題注意力辨識"); else c.later(show, 450);
        } else { flash(b); c.fb("fb", "再看清楚方向和形狀。"); }
      });
      c.q("#g").appendChild(b);
    });
  }
  show();
};

/* 17 持續注意力：L1 2 輪 12 個；L2 3 輪 16 個；L3 4 輪 20 個、數量更大 */
GAMES.sustain = c => {
  const ROUNDS = c.v(2, 3, 4), SIZE = c.v(12, 16, 20), cols = c.v(4, 4, 5);
  const lo = c.v(2, 3, 4), hi = c.v(5, 6, 9);
  const pool = shuffle(["🔴", "🔵", "🟢", "🟡", "🟣", "🟠"]).slice(0, 4);
  const order = shuffle(pool);
  let round = 0, lives = 3, locked = false;
  const hearts = () => lives > 0 ? "❤️".repeat(lives) : "💔";
  function show() {
    locked = false;
    const tg = order[round % order.length], cnt = lo + rnd(hi - lo + 1);
    const items = [];
    for (let i = 0; i < cnt; i++) items.push(tg);
    while (items.length < SIZE) { const o = pick(pool); if (o !== tg) items.push(o); }
    c.html('<div class="status">請數一數有幾個 ' + tg + '。</div>' +
      rules("長時間小任務", ["看清楚上方要數的顏色。", "數出畫面中有多少個，按下對應數字。", "共 " + ROUNDS + " 輪，答錯會失去生命。"]) +
      '<div class="row narrow"><b id="lf">' + hearts() + '</b><b>第 ' + (round + 1) + ' / ' + ROUNDS + ' 輪</b></div>' +
      '<div class="cgrid field" style="--cols:' + cols + ';--mw:' + (cols * 125) + 'px">' + shuffle(items).map(i => '<div class="cell-static">' + i + '</div>').join("") + '</div>' +
      '<div id="fb" class="status">這輪要數：' + tg + '</div><div class="row center-row" id="ans"></div>');
    for (let n = lo; n <= hi; n++) {
      const b = btn(String(n), "btn");
      b.addEventListener("click", () => {
        if (locked) return;
        if (n === cnt) {
          locked = true; round++;
          if (round >= ROUNDS) c.finish("完成 " + ROUNDS + " 輪持續注意力任務");
          else { c.fb("fb", "✅ 正確！"); c.later(show, 700); }
        } else {
          lives--; c.fb("lf", hearts());
          if (lives <= 0) { locked = true; c.fb("fb", "💔 生命用完，這輪重新開始。"); lives = 3; c.later(show, 1000); }
          else { c.fb("fb", "再數一次。"); flash(b); }
        }
      });
      c.q("#ans").appendChild(b);
    }
  }
  show();
};

/* 18 抑制控制：L1 30 分、燈慢；L2 50 分；L3 70 分、燈快且紅燈較多 */
GAMES.inhibit = c => {
  const WIN = c.v(30, 50, 70), PG = c.v(0.6, 0.5, 0.4), BASE = c.v(1800, 1000, 700), VAR = c.v(600, 900, 600);
  c.html('<div class="status">綠燈按，紅燈停。</div>' +
    rules("紅綠燈", ["綠燈亮時按按鈕，加 10 分。", "紅燈亮時不要按；按了會扣 10 分。", "每次燈號只計算第一次按下。", "拿到 " + WIN + " 分過關。"]) +
    '<div class="tl" id="lt">🛑</div><button type="button" class="btn block wide-btn" id="go">按！</button><div id="fb" class="status"></div><div class="status">得分：<span id="sc">0</span> / ' + WIN + '</div>');
  const lt = c.q("#lt");
  let green = false, pressed = false, score = 0, streak = 0;
  function change() {
    let g = Math.random() < PG;
    if (streak >= 2 && g === green) g = !g;
    streak = g === green ? streak + 1 : 1;
    green = g; pressed = false;
    lt.className = "tl " + (green ? "green" : "red");
    lt.textContent = green ? "✅" : "🛑";
  }
  change();
  (function schedule() { c.later(() => { change(); schedule(); }, BASE + rnd(VAR)); })();
  c.q("#go").addEventListener("click", () => {
    if (pressed || c.fin) return;
    pressed = true;
    if (green) { score += 10; c.fb("fb", "👍 +10"); }
    else { score = Math.max(0, score - 10); c.fb("fb", "紅燈要停喔 -10"); }
    c.fb("sc", score);
    if (score >= WIN) c.finish("紅綠燈得分 " + score);
  });
};

/* 19 / 25 記憶配對：配對數、版面和翻錯後的停留時間按難度調整 */
function memoryGame(c, symbols, cols, title) {
  const cards = shuffle(symbols.concat(symbols));
  const pairs = symbols.length, DELAY = c.v(1200, 800, 500);
  c.html('<div class="status">' + esc(title) + '</div>' + rules(title, ["點開卡片，記住圖案。", "每次翻開兩張，相同就配對成功。", "全部配對完成後遊戲結束。"]) +
    '<div class="cgrid" style="--cols:' + cols + ';--mw:' + (cols * 120) + 'px" id="g"></div><div class="status">已配對：<span id="cnt">0</span> / ' + pairs + '</div>');
  let open = [], matched = 0, lock = false;
  cards.forEach(sym => {
    const b = btn("", "cell memcard");
    b.addEventListener("click", () => {
      if (lock || open.includes(b) || b.classList.contains("matched")) return;
      b.classList.add("reveal"); b.textContent = sym; b.dataset.s = sym; open.push(b);
      if (open.length === 2) {
        const [a, d] = open;
        if (a.dataset.s === d.dataset.s) {
          a.classList.add("matched"); d.classList.add("matched"); open = []; matched++; c.fb("cnt", matched);
          if (matched >= pairs) c.finish("完成 " + pairs + " 對配對");
        } else {
          lock = true;
          c.later(() => { [a, d].forEach(x => { x.classList.remove("reveal"); x.textContent = ""; }); open = []; lock = false; }, DELAY);
        }
      }
    });
    c.q("#g").appendChild(b);
  });
}
GAMES.memory = c => memoryGame(c, sample(["🍎", "🚗", "⭐", "🐶", "🍌", "🚀", "🎈", "🐱", "🌳", "⚽"], c.v(3, 4, 6)), c.v(3, 4, 4), "記憶燈號：找出相同圖案");
GAMES.dino = c => memoryGame(c, sample(["🦕", "🦖", "🥚", "🌋", "🌿", "🐊", "🦴", "🐢"], c.v(2, 3, 5)), c.v(2, 3, 5), "恐龍配對記憶");

/* 20 認知彈性：L1 只看顏色（不轉換）3 次；L2 顏色／形狀轉換 4 次；L3 加入綠色、6 個選項、6 次 */
GAMES.flex = c => {
  const GOAL = c.v(3, 4, 6), switching = c.lv > 1;
  let OPT = [
    { i: "🔴", color: "red", shape: "circle" }, { i: "🔵", color: "blue", shape: "circle" },
    { i: "🟥", color: "red", shape: "square" }, { i: "🟦", color: "blue", shape: "square" }
  ];
  let colors = ["red", "blue"];
  if (c.lv === 3) { OPT = OPT.concat([{ i: "🟢", color: "green", shape: "circle" }, { i: "🟩", color: "green", shape: "square" }]); colors = ["red", "blue", "green"]; }
  const NAMES = { red: "紅色", blue: "藍色", green: "綠色", circle: "圓形", square: "方形" };
  let score = 0, mode = switching && Math.random() < 0.5 ? "shape" : "color", first = true;
  function show() {
    if (!first && switching) mode = mode === "color" ? "shape" : "color";
    first = false;
    const want = mode === "color" ? pick(colors) : pick(["circle", "square"]);
    c.html('<div class="status">' + (switching ? "規則會轉換，睇清楚再選！" : "睇清楚顏色再選！") + '</div>' +
      rules("規則變變變", ["上方會顯示今次要找的" + (switching ? "「顏色」或「形狀」。" : "顏色。"), switching ? "規則會一輪「顏色」、一輪「形狀」輪流轉換。" : "這個級別只看顏色，不會轉換規則。", "答對 " + GOAL + " 次完成。"]) +
      '<div class="rule-card ' + mode + '">找出 <b>' + NAMES[want] + '</b>' + (mode === "color" ? "（看顏色）" : "（看形狀）") + '</div>' +
      '<div class="cgrid" style="--cols:' + (OPT.length > 4 ? 3 : 2) + ';--mw:' + (OPT.length > 4 ? 480 : 400) + 'px" id="g"></div><div class="status">已答對：' + score + ' / ' + GOAL + '</div>');
    let locked = false;
    shuffle(OPT).forEach(o => {
      const b = btn(o.i, "cell light");
      b.addEventListener("click", () => {
        if (locked) return;
        if (o[mode] === want) {
          locked = true; b.classList.add("correct"); score++;
          if (score >= GOAL) c.finish("完成規則轉換 " + GOAL + " 次"); else c.later(show, 500);
        } else flash(b);
      });
      c.q("#g").appendChild(b);
    });
  }
  show();
};

/* 21-23 描線／書寫：道路闊度、覆蓋要求和容許距離按難度調整 */
function tracer(c, o) {
  c.html('<div class="trace"><div class="status"><b>' + esc(o.status) + '</b></div>' + rules(o.title, o.rules) +
    '<canvas class="tracecanvas" id="tc" width="600" height="260"></canvas><div id="fb" class="status">沿著淺色提示描一描。</div>' +
    '<div class="row center-row"><button class="btn secondary" type="button" id="clr">重新開始</button><button class="btn" type="button" id="ok">完成</button></div></div>');
  const cv = c.q("#tc"), x = cv.getContext("2d"), W = cv.width, H = cv.height;
  const NEED = c.v(50, 60, 70), R = c.v(38, 30, 24);
  let pts = [], drawing = false, last = null;
  const samples = o.samples(W, H);
  const base = () => { x.clearRect(0, 0, W, H); o.guide(x, W, H); pts = []; };
  base();
  const pt = e => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; };
  cv.addEventListener("pointerdown", e => { drawing = true; last = pt(e); pts.push(last); try { cv.setPointerCapture(e.pointerId); } catch (er) { /* ignore */ } });
  cv.addEventListener("pointermove", e => {
    if (!drawing) return;
    const p = pt(e);
    x.strokeStyle = o.color; x.lineWidth = 10; x.lineCap = "round";
    x.beginPath(); x.moveTo(last.x, last.y); x.lineTo(p.x, p.y); x.stroke();
    last = p; pts.push(p);
  });
  const up = () => { drawing = false; };
  cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
  c.q("#clr").addEventListener("click", base);
  c.q("#ok").addEventListener("click", () => {
    const R2 = R * R;
    let cov = 0;
    samples.forEach(s => { for (let i = 0; i < pts.length; i++) { const dx = pts[i].x - s.x, dy = pts[i].y - s.y; if (dx * dx + dy * dy < R2) { cov++; break; } } });
    const pct = samples.length ? Math.round(cov / samples.length * 100) : 100;
    if (pct >= NEED) { c.fb("fb", "🎉 描得很好！"); c.finish(o.detail + "（覆蓋 " + pct + "%）"); }
    else c.fb("fb", "再沿著提示多描一點（目前 " + pct + "%，需要 " + NEED + "%）。");
  });
}
function glyphSamples(ch, font, W, H) {
  const oc = document.createElement("canvas"); oc.width = W; oc.height = H;
  const g = oc.getContext("2d");
  g.font = font; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#000";
  g.fillText(ch, W / 2, H / 2 + 10);
  const d = g.getImageData(0, 0, W, H).data, out = [];
  for (let y = 0; y < H; y += 6) for (let x = 0; x < W; x += 6) if (d[(y * W + x) * 4 + 3] > 128) out.push({ x, y });
  const step = Math.max(1, Math.ceil(out.length / 300));
  return out.filter((_, i) => i % step === 0);
}
GAMES.trace = c => {
  const amp = c.v(25, 65, 85), freq = c.v(1, 1.5, 2.5), roadW = c.v(60, 44, 30), ph = Math.random() * Math.PI * 2;
  const flip = Math.random() < 0.5, car = pick(["🏎️", "🚗", "🚕", "🚙"]);
  const bez = t0 => {
    const t = flip ? 1 - t0 : t0;
    return { x: 40 + 520 * t, y: 130 + amp * Math.sin(ph + freq * Math.PI * 2 * t) * (c.lv === 1 ? 0.6 : 1) };
  };
  tracer(c, {
    title: "開車走馬路", status: car + " 沿著道路畫到終點 🏁", color: "#ff7a00", detail: "完成沿路描線",
    rules: ["用手指或滑鼠沿著灰色道路，由 " + car + " 畫到 🏁。", "盡量留在道路中間。", "完成後按「完成」。"],
    guide: (x) => {
      x.lineCap = "round"; x.lineJoin = "round"; x.strokeStyle = "#e2e8f0"; x.lineWidth = roadW;
      x.beginPath(); for (let i = 0; i <= 80; i++) { const p = bez(i / 80); if (i) x.lineTo(p.x, p.y); else x.moveTo(p.x, p.y); } x.stroke();
      x.font = "30px sans-serif"; x.textAlign = "center"; x.textBaseline = "middle";
      const a = bez(0), z = bez(1);
      x.fillText(car, a.x + (flip ? 14 : -14), a.y); x.fillText("🏁", z.x + (flip ? -14 : 14), z.y);
    },
    samples: () => Array.from({ length: 50 }, (_, i) => bez(i / 49))
  });
};
GAMES.chinese = c => {
  const pools = [
    ["一", "二", "三", "十", "口", "人", "大", "小", "上", "工"],
    ["中", "山", "日", "木", "水", "火", "手", "月", "田", "雨"],
    ["學", "愛", "馬", "龍", "鳥", "魚", "樂", "雲", "蘋", "窗"]
  ];
  const ch = pick(pools[c.lv - 1]);
  tracer(c, {
    title: "中文字體小屋", status: "請描寫「" + ch + "」字", color: "#3b82f6", detail: "完成描寫「" + ch + "」字",
    rules: ["看清楚淺色的字。", "跟著字的筆劃慢慢描。", "完成後按「完成」。"],
    guide: (x, W, H) => { x.font = "bold 200px sans-serif"; x.fillStyle = "#e2e8f0"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(ch, W / 2, H / 2 + 10); },
    samples: (W, H) => glyphSamples(ch, "bold 200px sans-serif", W, H)
  });
};
GAMES.english = c => {
  const pools = [
    "ILTOCVHEFU".split(""),
    "ABDGJKMNPQRSWXYZ".split(""),
    ["cat", "dog", "sun", "bag", "hat", "pen", "cup", "bed"]
  ];
  const ch = pick(pools[c.lv - 1]);
  const font = c.lv === 3 ? "bold 130px sans-serif" : "bold 200px sans-serif";
  tracer(c, {
    title: "English Letter Road", status: c.lv === 3 ? "Write the word: " + ch : "Write the letter " + ch, color: "#10b981", detail: "完成描寫 " + ch,
    rules: ["Follow the outline to write " + (c.lv === 3 ? "the word." : "the letter."), "Click complete when finished."],
    guide: (x, W, H) => { x.font = font; x.fillStyle = "#e2e8f0"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(ch, W / 2, H / 2 + 10); },
    samples: (W, H) => glyphSamples(ch, font, W, H)
  });
};

/* 24 海底找寶物：L1 10 格找 2 個；L2 15 格找 3-4 個；L3 20 格找 5-6 個且有相似魚類干擾 */
GAMES.ocean = c => {
  const sea = ["🐠", "🐟", "🐙", "🦀", "🐢", "🐬", "🦑", "🐡", "🦈", "🐚"];
  const fish = ["🐠", "🐟", "🐡"];
  const SIZE = c.v(10, 15, 20), total = c.v(2, 3 + rnd(2), 5 + rnd(2));
  const T = c.lv === 3 ? pick(fish) : pick(sea);
  const others = sea.filter(s => s !== T);
  const similar = fish.filter(s => s !== T);
  const items = [];
  for (let i = 0; i < SIZE; i++) items.push(i < total ? T : (c.lv === 3 && Math.random() < 0.6 ? pick(similar) : pick(others)));
  let found = 0;
  c.html('<div class="status">找出所有 ' + T + '。</div>' +
    rules("海底找寶物", ["看清楚要找的海洋生物 " + T + "。", "在海底找出全部 " + total + " 個。" + (c.lv === 3 ? "小心相似的魚。" : ""), "按錯可以再試。"]) +
    '<div class="cgrid sea" style="--cols:5;--mw:620px" id="g"></div><div class="status">已找到：<span id="cnt">0</span> / ' + total + '</div>');
  shuffle(items).forEach(icon => {
    const b = btn(icon, "cell clear");
    b.addEventListener("click", () => {
      if (b.dataset.done) return;
      if (icon === T) {
        b.dataset.done = "1"; b.classList.add("correct"); found++; c.fb("cnt", found);
        if (found >= total) c.finish("找出全部 " + total + " 個 " + T);
      } else flash(b);
    });
    c.q("#g").appendChild(b);
  });
};

/* 家居活動：Level 決定建議次數 */
GAMES.physical = (c, a) => {
  const reps = c.v(3, 5, 8);
  const steps = (a.steps && a.steps.length ? a.steps : ["跟著活動說明完成練習。"]).concat(["建議次數：" + reps + " 次（Level " + c.lv + "）。"]);
  c.html('<div class="status">' + esc(a.desc) + '</div>' + rules(a.name, steps) +
    '<div class="center"><div class="big-emoji huge">' + esc(a.icon) + '</div><button class="btn big" type="button" id="done">我們完成了 ✅</button></div>');
  c.q("#done").addEventListener("click", () => c.finish("完成家居活動：" + a.name + "（" + reps + " 次）"));
};

/* ========== 介面 ========== */
function picker() {
  if (!isStaff()) return "";
  const o = Object.keys(S.students).map(k => '<option value="' + esc(k) + '"' + (k === curCode() ? " selected" : "") + '>' + esc(S.students[k].name) + '（' + esc(k) + '）</option>').join("");
  return '<div class="row picker"><label class="muted" for="stuSel">目前學童</label><select id="stuSel">' + o + '</select></div>';
}
function bindPicker() {
  const s = $("stuSel");
  if (s) s.addEventListener("change", () => { ss.set("ot_code", s.value); render(); });
}
function syncShell() {
  const on = loggedIn();
  $("mainTabs").style.display = on ? "flex" : "none";
  const tt = document.querySelector('.tab[data-view="therapist"]');
  if (tt) tt.style.display = isStaff() ? "inline-flex" : "none";
  $("logoutBtn").style.display = on ? "inline-flex" : "none";
  document.querySelectorAll(".tab").forEach(t => t.classList.toggle("active", t.dataset.view === view));
}
function setView(v) {
  if (v === "therapist" && !isStaff()) { notify("🔒 此專區僅限治療師或管理員進入"); v = "child"; }
  view = v;
  render();
}
function render() {
  stopRun();
  if (!loggedIn()) { view = "child"; gate(); syncShell(); return; }
  if (view === "therapist" && !isStaff()) view = "child";
  syncShell();
  if (view === "child") childHome();
  else if (view === "therapist") therapist();
  else if (view === "records") records();
  else if (view === "parent") parent();
}

function gate() {
  content.innerHTML = '<div class="panel gate"><div class="gate-icon">🗝️</div><span class="badge">家長／學童登入</span><h2>輸入你的訓練碼</h2>' +
    '<p class="muted">請向治療師取得專屬訓練碼；登入後可開始本週遊戲。</p>' +
    '<input id="accessCode" class="code-input" autocomplete="off" placeholder="例如 OT-4826" aria-label="訓練碼">' +
    '<button class="btn block" id="accessBtn" type="button">進入我的訓練 ▶</button><p id="accessHint" class="muted">此示範資料只存在這部裝置，不會連接真實病歷。</p>' +
    '<hr><div class="left"><div class="muted"><b>🛠️ 治療師／管理員</b></div><div class="row nowrap"><input id="staffCode" class="flex1" type="password" placeholder="治療師碼或管理員密碼" aria-label="治療師碼或管理員密碼"><button class="btn secondary" type="button" id="staffBtn">登入</button></div></div></div>';
  const childLogin = () => {
    const v = $("accessCode").value.trim().toUpperCase();
    const hit = Object.keys(S.students).find(k => k.toUpperCase() === v);
    if (v && hit) { ss.set("ot_role", ""); ss.set("ot_code", hit); view = "child"; render(); }
    else { const h = $("accessHint"); h.textContent = "訓練碼不正確，請向治療師或家長確認。"; h.classList.add("err"); }
  };
  const staffLogin = () => {
    const v = $("staffCode").value.trim();
    if (v && v === S.adminCode) { ss.set("ot_role", "admin"); view = "therapist"; render(); notify("🔓 已進入管理員模式"); }
    else if (v && v.toUpperCase() === S.uberCode.toUpperCase()) { ss.set("ot_role", "therapist"); view = "therapist"; render(); notify("👁️ 已進入治療師模式"); }
    else notify("❌ 密碼或治療師碼不正確");
  };
  $("accessBtn").addEventListener("click", childLogin);
  $("accessCode").addEventListener("keydown", e => { if (e.key === "Enter") childLogin(); });
  $("staffBtn").addEventListener("click", staffLogin);
  $("staffCode").addEventListener("keydown", e => { if (e.key === "Enter") staffLogin(); });
}

function childHome() {
  const st = curStudent();
  if (!st) { content.innerHTML = '<div class="panel"><div class="note">未有學童資料，請先在治療師專區新增訓練碼。</div></div>'; return; }
  const ids = st.week.filter(id => ACT(id));
  const doneN = ids.filter(id => st.done[id]).length;
  const pct = ids.length ? Math.round(doneN / ids.length * 100) : 0;
  let h = picker() + '<div class="panel"><div class="row"><div><span class="badge">👦 ' + esc(st.name) + ' 的本週任務</span><h2 class="h-tight">本週指派訓練活動</h2>' +
    '<div class="muted">已完成 ' + doneN + ' / ' + ids.length + ' 項（' + pct + '%）</div></div>' +
    (isStaff() ? '<button class="btn secondary" type="button" id="tryAll">🎮 試玩全部 ' + ACTS.length + ' 個活動</button>' : '') + '</div>' +
    '<div class="progress"><span style="width:' + pct + '%"></span></div>';
  if (!ids.length) h += '<div class="note">目前治療師尚未指派本週活動，請先到治療師專區勾選活動並按「儲存方案設定」。</div>';
  else {
    h += '<div class="cards">';
    ids.forEach((id, i) => {
      const a = ACT(id), d = !!st.done[id];
      h += '<div class="card accent' + (i % 3 + 1) + '"><div class="card-icon">' + esc(a.icon) + '</div><h3>' + esc(a.name) + '</h3><div class="muted">' + esc(a.goal) + '</div>' +
        '<span class="pill">Level ' + parseLevel(st.levels[id]) + ' · 約5分鐘</span><button class="btn block ' + (d ? "secondary" : "") + '" type="button" data-play="' + id + '">' + (d ? "再玩一次" : "開始遊戲") + ' ▶</button></div>';
    });
    h += '</div><div class="note">🌟 完成全部 ' + ids.length + ' 個指派活動後，即可解鎖新的主題獎勵！</div>';
  }
  content.innerHTML = h + '</div>';
  bindPicker();
  content.querySelectorAll("[data-play]").forEach(b => b.addEventListener("click", () => launch(b.dataset.play)));
  const t = $("tryAll");
  if (t) t.addEventListener("click", showAll);
}
function showAll() {
  let h = '<div class="panel"><div class="row"><h2>全部 ' + ACTS.length + ' 個活動（試玩不記錄）</h2><button class="btn secondary" type="button" id="bkH">返回</button></div><div class="cards">';
  ACTS.forEach(a => {
    h += '<div class="card"><div class="card-icon">' + esc(a.icon) + '</div><h3>' + esc(a.name) + '</h3><div class="muted">' + esc(a.goal) + '</div><div class="muted">' + esc(a.levels.join(" / ")) + '</div>' +
      '<select class="field" data-lvsel="' + a.id + '" aria-label="難度"><option value="1">Level 1（入門）</option><option value="2">Level 2（標準）</option><option value="3">Level 3（挑戰）</option></select>' +
      '<button class="btn block" type="button" data-allplay="' + a.id + '">試玩 ▶</button></div>';
  });
  content.innerHTML = h + '</div></div>';
  $("bkH").addEventListener("click", render);
  content.querySelectorAll("[data-allplay]").forEach(b => b.addEventListener("click", () => {
    const sel = content.querySelector('[data-lvsel="' + b.dataset.allplay + '"]');
    launch(b.dataset.allplay, sel ? sel.value : 1);
  }));
}

function newCode() {
  let c;
  do { c = "OT-" + (1000 + rnd(9000)); } while (S.students[c]);
  return c;
}
function adminHtml() {
  return '<div class="note admin"><div class="row"><b>🛠️ 管理員工具</b></div>' +
    (S.adminCode === "1234" ? '<p class="warn">⚠️ 管理員密碼仍是預設值 1234，請立即更改。</p>' : '') +
    '<div class="two"><div><label class="muted" for="admPwd">新管理員密碼</label><input id="admPwd" type="password" class="field" placeholder="留空＝不更改"></div>' +
    '<div><label class="muted" for="admUber">治療師碼</label><input id="admUber" class="field" value="' + esc(S.uberCode) + '"></div></div>' +
    '<div class="row left-row"><button class="btn" type="button" id="admSave">儲存</button><button class="btn secondary" type="button" id="admExport">匯出備份</button>' +
    '<label class="btn secondary file-btn">匯入備份<input type="file" id="admImport" accept="application/json" hidden></label>' +
    '<button class="btn secondary" type="button" id="admClear">清空所有紀錄</button></div></div>';
}
function bindAdmin() {
  if (!isAdmin()) return;
  $("admSave").addEventListener("click", () => {
    const p = $("admPwd").value.trim(), u = $("admUber").value.trim();
    if (p) { if (p.length < 4) { notify("密碼至少 4 個字元"); return; } S.adminCode = p; }
    if (u) S.uberCode = u;
    save(); notify("✅ 已儲存"); render();
  });
  $("admExport").addEventListener("click", () => download("ot_play_backup_" + new Date().toISOString().slice(0, 10) + ".json", JSON.stringify(S, null, 2), "application/json"));
  $("admImport").addEventListener("change", e => {
    const f = e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const o = JSON.parse(r.result);
        if (!validState(o)) throw new Error("bad");
        if (!confirm("匯入會覆蓋目前所有資料，確定？")) return;
        Object.keys(S).forEach(k => delete S[k]);
        Object.assign(S, defState(), o);
        save(); ss.set("ot_code", ""); notify("✅ 已匯入"); render();
      } catch (er) { notify("❌ 備份檔格式不正確"); }
    };
    r.readAsText(f);
  });
  $("admClear").addEventListener("click", () => {
    if (!confirm("確定清空所有訓練紀錄及家長留言？此動作無法還原。")) return;
    S.records = []; S.notes = [];
    Object.keys(S.students).forEach(k => { S.students[k].done = {}; });
    save(); notify("✅ 已清空"); render();
  });
}
function download(name, text, type) {
  const blob = new Blob([text], { type: type + ";charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}

function therapist() {
  const code = curCode(), st = curStudent();
  const LV_LABEL = ["Level 1（入門）", "Level 2（標準）", "Level 3（挑戰）"];
  let h = '<div class="panel">' + (isAdmin() ? adminHtml() : '') + '<h2>治療師專區</h2>' + picker();
  h += '<div class="note"><div class="two"><div><label class="muted" for="stName">學童姓名</label><input id="stName" class="field" value="' + esc(st.name) + '"></div>' +
    '<div><label class="muted" for="stLevel">年級</label><select id="stLevel" class="field">' + A3.map(l => '<option' + (st.level === l ? " selected" : "") + '>' + l + '</option>').join("") + '</select></div></div>' +
    '<div class="muted">訓練碼：<b>' + esc(code) + '</b></div>' +
    '<div class="row left-row"><button class="btn secondary" type="button" id="newCode">➕ 新增學童／訓練碼</button><button class="btn secondary" type="button" id="resetDone">重設完成進度</button>' +
    (Object.keys(S.students).length > 1 ? '<button class="btn secondary" type="button" id="delCode">刪除此訓練碼</button>' : '') + '</div></div>';
  h += '<div class="two top"><div><h3>1. 訓練目標</h3><div class="scroll">' + GOALS.map((g, i) =>
    '<label class="goal"><input type="checkbox" class="goal-check" data-gid="' + i + '"' + (st.goals.includes(i) ? " checked" : "") + '><b>' + esc(g[0]) + ' ' + esc(g[1]) + '</b><small>' + esc(g[2]) + '</small></label>').join("") + '</div></div>';
  h += '<div><h3>2. 本週指派活動及難度</h3><div class="scroll">' + ACTS.map(a =>
    '<div class="activity"><label><input type="checkbox" class="act-check" data-aid="' + a.id + '"' + (st.week.includes(a.id) ? " checked" : "") + '> ' + esc(a.icon) + ' <b>' + esc(a.name) + '</b></label>' +
    '<div class="muted">' + esc(a.goal) + ' · ' + esc(a.levels.join("/")) + '</div>' +
    '<select class="act-level" data-aid="' + a.id + '">' + LV_LABEL.map((l, i) => '<option value="Level ' + (i + 1) + '"' + (parseLevel(st.levels[a.id]) === i + 1 ? " selected" : "") + '>' + l + '</option>').join("") + '</select></div>').join("") + '</div></div></div>';
  h += '<div class="right"><button class="btn" type="button" id="savePlan">儲存方案設定</button></div></div>';
  content.innerHTML = h;
  bindPicker(); bindAdmin();
  $("savePlan").addEventListener("click", () => {
    st.name = $("stName").value.trim() || "未命名學童";
    st.level = $("stLevel").value;
    st.goals = Array.from(content.querySelectorAll(".goal-check:checked")).map(x => parseInt(x.dataset.gid, 10));
    st.week = Array.from(content.querySelectorAll(".act-check:checked")).map(x => x.dataset.aid);
    content.querySelectorAll(".act-level").forEach(s => { st.levels[s.dataset.aid] = s.value; });
    save(); notify("✅ 已儲存方案"); render();
  });
  $("newCode").addEventListener("click", () => {
    const name = prompt("新學童姓名：");
    if (name === null) return;
    const c = newCode();
    S.students[c] = newStudent(name.trim() || "未命名學童", "K1");
    ss.set("ot_code", c); save(); notify("✅ 已建立訓練碼 " + c); render();
  });
  $("resetDone").addEventListener("click", () => { if (confirm("重設「" + st.name + "」的完成進度？")) { st.done = {}; save(); notify("✅ 已重設"); render(); } });
  const d = $("delCode");
  if (d) d.addEventListener("click", () => {
    if (!confirm("刪除「" + st.name + "（" + code + "）」？其訓練紀錄會保留。")) return;
    delete S.students[code]; ss.set("ot_code", ""); save(); notify("已刪除"); render();
  });
}

function parent() {
  const code = curCode(), st = curStudent();
  const notes = S.notes.filter(n => n.code === code);
  const recent = S.records.filter(r => r.code === code).slice(0, 5);
  let h = picker() + '<div class="panel"><h2>家長專區</h2><div class="note"><b>' + esc(st.name) + '</b>（' + esc(code) + '）· ' + esc(st.level) + '</div>';
  h += '<h3>最近訓練</h3>' + (recent.length ? '<ul>' + recent.map(r => '<li>' + esc(r.date) + ' — ' + esc(r.activity) + '（' + esc(r.detail) + '）</li>').join("") + '</ul>' : '<p class="muted">暫時未有訓練紀錄。</p>');
  h += '<h3>留言</h3><select id="nRole" class="field short"><option>家長</option><option>治療師</option></select>' +
    '<textarea id="nText" class="field" rows="3" placeholder="寫下觀察或問題…"></textarea><button class="btn" type="button" id="nSave">送出留言</button>';
  h += notes.map(n => '<div class="note"><div class="row"><span class="pill">' + esc(n.senderRole) + '</span><span class="muted">' + esc(n.date) + '</span></div><div class="pre">' + esc(n.text) + '</div></div>').join("");
  content.innerHTML = h + '</div>';
  bindPicker();
  $("nSave").addEventListener("click", () => {
    const t = $("nText").value.trim();
    if (!t) { notify("請先輸入內容"); return; }
    S.notes.unshift({ date: new Date().toLocaleString("zh-HK", { hour12: false }), code, studentName: st.name, senderRole: $("nRole").value, text: t });
    save(); notify("✅ 已送出"); render();
  });
}

function records() {
  const staff = isStaff();
  const code = curCode();
  let list = S.records;
  if (!staff) list = list.filter(r => r.code === code);
  else if (recFilter !== "*") list = list.filter(r => r.code === recFilter);
  let h = '<div class="panel"><div class="row"><h2>訓練紀錄</h2>';
  if (staff) {
    h += '<div class="row nowrap"><select id="recSel" class="field short"><option value="*">全部學童</option>' + Object.keys(S.students).map(k => '<option value="' + esc(k) + '"' + (recFilter === k ? " selected" : "") + '>' + esc(S.students[k].name) + '（' + esc(k) + '）</option>').join("") +
      '</select><button class="btn secondary" type="button" id="csv">匯出 CSV</button></div>';
  } else h += '<span class="pill">' + esc(S.students[code].name) + ' · ' + esc(code) + '</span>';
  h += '</div>';
  if (!list.length) h += '<p class="muted">暫時未有訓練紀錄。</p>';
  else {
    h += '<div class="scroll-x"><table class="table"><thead><tr><th>時間</th>' + (staff ? '<th>學童</th>' : '') + '<th>活動</th><th>目標</th><th>內容</th></tr></thead><tbody>' +
      list.slice(0, 300).map(r => '<tr><td>' + esc(r.date) + '</td>' + (staff ? '<td>' + esc(r.name || r.studentName) + '<br><small>' + esc(r.code) + '</small></td>' : '') + '<td>' + esc(r.activity) + '</td><td>' + esc(r.goal) + '</td><td>' + esc(r.detail) + '</td></tr>').join("") +
      '</tbody></table></div>' + (list.length > 300 ? '<p class="muted">只顯示最近 300 筆，完整資料請匯出。</p>' : '');
  }
  content.innerHTML = h + '</div>';
  const s = $("recSel");
  if (s) s.addEventListener("change", () => { recFilter = s.value; records(); });
  const csv = $("csv");
  if (csv) csv.addEventListener("click", () => {
    const q = v => '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"';
    const rows = [["時間", "訓練碼", "學童", "活動", "目標", "內容"]].concat(list.map(r => [r.date, r.code, r.name || r.studentName, r.activity, r.goal, r.detail]));
    download("ot_play_records.csv", "\ufeff" + rows.map(r => r.map(q).join(",")).join("\r\n"), "text/csv");
  });
}

/* ========== 啟動 ========== */
document.querySelectorAll(".tab").forEach(t => t.addEventListener("click", () => setView(t.dataset.view)));
$("logoutBtn").addEventListener("click", () => {
  stopRun(); ss.set("ot_role", ""); ss.set("ot_code", "");
  view = "child"; render(); notify("👋 已登出");
});
render();
})();
