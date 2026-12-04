(function () {
  "use strict";

  const content = document.getElementById("content");
  const toast = document.getElementById("toast");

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
    ["Sensory / Sensorimotor", "感覺／感覺動作", "以安全的感覺動作遊戲調節及組織身体"],
    ["Finger Strength", "手指力量", "訓練捏握、擠壓及手內肌力量"],
    ["Pre-writing Skills", "前書寫能力", "訓練描線、迷宮、圖形及控筆準備"],
    ["Self-care", "自理能力", "把精細動作及雙側協調應用於日常生活"]
  ];

  const ACTIVITIES = [
    ["g01", "火箭追蹤", "Visual Tracking", "🚀", "跟隨移動火箭，看到後點擊。", "tracking", ["K1", "K2", "K3"]],
    ["g02", "森林兔兔", "Saccadic Eye Movement", "🐰", "由左至右找出指定兔兔。", "saccadic", ["K1", "K2", "K3"]],
    ["g03", "星星排排站", "Visual Scanning", "⭐", "由左至右找出所有星星。", "scanning", ["K1", "K2", "K3"]],
    ["g04", "一樣嗎？", "Visual Discrimination", "🔷", "找出完全相同的圖案。", "match", ["K1", "K2", "K3"]],
    ["g05", "找找藏起來", "Figure-Ground", "🔎", "在畫面中找出目標。", "figure", ["K2", "K3"]],
    ["g06", "形狀拼拼樂", "Visual Perception", "🧩", "把圖形放回正確位置。", "perception", ["K1", "K2", "K3"]],
    ["g07", "接住星星", "Eye-Hand Coordination", "⭐", "點擊移動中的星星。", "catch", ["K1", "K2", "K3"]],
    ["g08", "彩色大合照", "Eye-Hand Coordination (Rhythm)", "🌈", "看準時機按下對應顏色按鈕。", "rhythm", ["K1", "K2", "K3"]],
    ["g09", "點點果園", "Finger Isolation", "🍎", "用一隻手指點擊指定食物。", "finger", ["K1", "K2", "K3"]],
    ["g10", "小珠找家", "Finger Dexterity", "🟣", "把小珠依序放進指定位置。", "dexterity", ["K2", "K3"]],
    ["g11", "偵探找不同", "Visual Discrimination", "🕵️", "找出兩張相似圖片中的不同。", "difference", ["K1", "K2", "K3"]],
    ["g12", "機器人按鈕", "Working Memory / Sequence", "🤖", "依照提示逐個按鈕。", "sequence", ["K1", "K2", "K3"]],
    ["g13", "左右小路", "Bilateral Coordination", "↔️", "按照左右交替順序完成。", "bilateral", ["K1", "K2", "K3"]],
    ["g14", "機器人組裝", "Motor Planning / Praxis", "🤖", "按照步驟組裝機器人。", "planning", ["K1", "K2", "K3"]],
    ["g15", "迷宮小探險", "Motor Planning / Praxis", "🗺️", "選擇路線到達終點。", "maze", ["K2", "K3"]],
    ["g16", "找對才按", "Attention", "🎯", "專心找出指定的動物。", "attention", ["K1", "K2", "K3"]],
    ["g17", "長時間小任務", "Sustained Attention", "⏱️", "完成連續小任務。", "sustain", ["K1", "K2", "K3"]],
    ["g18", "紅綠燈", "Inhibitory Control", "🚦", "綠燈按，紅燈停。", "inhibit", ["K1", "K2", "K3"]],
    ["g19", "記憶燈號", "Working Memory", "💡", "記住圖案並配對。", "memory", ["K1", "K2", "K3"]],
    ["g20", "規則變變變", "Cognitive Flexibility", "🔄", "規則改變後跟著改。", "flex", ["K2", "K3"]],
    ["g21", "開車走馬路", "Pencil Control", "🏎️", "沿著道路畫到終點。", "trace", ["K1", "K2", "K3"]],
    ["g22", "中文字體小屋", "Chinese Handwriting", "中", "跟著提示完成中文字。", "chinese", ["K1", "K2", "K3"]],
    ["g23", "English Letter Road", "English Handwriting", "ABC", "沿路寫英文字母。", "english", ["K1", "K2", "K3"]],
    ["g24", "海底找寶物", "Visual Scanning + Figure-Ground", "🐠", "找出指定海洋生物。", "ocean", ["K1", "K2", "K3"]],
    ["g25", "恐龍配對記憶", "Visual Perception + Working Memory", "🦕", "記住圖案位置並配對。", "dino", ["K1", "K2", "K3"]]
  ];

  const HOME_ACTIVITIES = [
    ["h01", "搖船冒險", "Trunk Control", "⛵", "跟手機節奏前後左右搖動。", "physical", ["K1", "K2", "K3"], ["坐在地墊上，家長播放節奏動畫。", "跟著『前、後、左、右』指示慢慢搖動。"]],
    ["h02", "單腳英雄", "Trunk Control", "🦸", "在安全位置練習單腳平衡。", "physical", ["K1", "K2", "K3"], ["家長在旁保護，孩子站在穩固平面。", "看倒數，維持單腳站立。"]],
    ["h03", "投球入桶", "Upper Limb Control & Grasp", "🏀", "瞄準、投擲及放手。", "physical", ["K1", "K2", "K3"], ["把桶放在孩子前方，選軟球。", "看目標後投球入桶。"]],
    ["h04", "杯塔挑戰", "Upper Limb Control & Grasp", "🥤", "疊杯並控制手部動作。", "physical", ["K1", "K2", "K3"], ["準備6至10個不易破的膠杯。", "一手穩住、另一手疊杯。"]],
    ["h05", "光影追逐", "Sensory / Sensorimotor", "✨", "追視並拍打牆上的光影。", "physical", ["K1", "K2", "K3"], ["家長用手電筒照向安全、空白的牆面。", "孩子用手拍到光點；避免直射眼睛。"]],
    ["h06", "尋寶遊戲", "Sensory / Sensorimotor", "🔍", "在米／豆袋中找指定玩具。", "physical", ["K1", "K2", "K3"], ["使用大件、安全物品；小物及米豆需成人全程看顧。", "看手機目標圖，找出同一件物品。"]],
    ["h07", "衣夾挑戰", "Finger Strength", "📌", "以拇指及食指夾起衣夾。", "physical", ["K1", "K2", "K3"], ["把衣夾夾在紙盒邊緣。", "每次夾一個，完成後數數。"]],
    ["h08", "撕紙螺旋", "Finger Strength", "🌀", "沿著線路撕紙，訓練雙手配合。", "physical", ["K1", "K2", "K3"], ["在紙上畫粗線螺旋。", "一手穩紙，一手以拇食指慢慢撕。"]],
    ["h09", "手指舞蹈", "Finger Isolation", "🕺", "按節奏做指定手指動作。", "physical", ["K1", "K2", "K3"], ["手機播放慢節奏。", "跟著畫面伸出指定手指。"]],
    ["h10", "雙手拍氣球", "Bilateral Coordination", "🎈", "兩手交替拍氣球。", "physical", ["K1", "K2", "K3"], ["使用輕氣球，清空周圍障礙。", "左右手輪流拍，盡量不讓氣球落地。"]],
    ["h11", "小蟹運送", "Bilateral Coordination", "🦀", "雙手協調搬運物件。", "physical", ["K1", "K2", "K3"], ["準備小籃子及不易破物件。", "以雙手拿籃子，橫向走到終點。"]],
    ["h12", "迷宮挑戰", "Pre-writing Skills", "✏️", "以手指或筆沿路徑前往出口。", "physical", ["K1", "K2", "K3"], ["可先在手機描線，再轉用紙筆。", "從起點慢慢走到出口。"]],
    ["h13", "圖形拼畫", "Pre-writing Skills", "🔺", "補上缺失圖形。", "physical", ["K1", "K2", "K3"], ["家長準備半完成的圖形紙。", "看清線條後補畫。"]],
    ["h14", "自理小幫手", "Self-care", "👕", "練習拉鍊、扣鈕或穿脫的一小步。", "physical", ["K1", "K2", "K3"], ["只選一個孩子目前可挑戰的自理步驟。", "家長先示範，再由孩子完成。"]]
  ];

  HOME_ACTIVITIES.forEach(a => ACTIVITIES.push(a));

  const STORAGE_KEY = "ot_play_state_v1";

  const defaultState = {
    view: "child",
    student: { name: "小宇", level: "K3", theme: "Cars" },
    done: {},
    goalIds: [1, 2, 3],
    weekActivities: ["g02", "g08", "g16"],
    activityLevels: { g02: "Level 1", g08: "Level 1", g16: "Level 1" },
    accessCode: "OT-4826",
    uberCode: "UBER-OT-999",
    adminCode: "1234",
    issuedCodes: ["OT-4826"],
    childUnlocked: false,
    therapistViewUnlocked: false,
    adminUnlocked: false,
    records: [],
    parentNotes: []
  };

  function cloneDefaultState() {
    return JSON.parse(JSON.stringify(defaultState));
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefaultState();
      const parsed = JSON.parse(raw);
      const base = cloneDefaultState();
      return {
        ...base,
        ...parsed,
        student: { ...base.student, ...(parsed.student || {}) },
        done: parsed.done && typeof parsed.done === "object" ? parsed.done : {},
        goalIds: Array.isArray(parsed.goalIds) ? parsed.goalIds : [...base.goalIds],
        weekActivities: Array.isArray(parsed.weekActivities) ? parsed.weekActivities : [...base.weekActivities],
        activityLevels: { ...base.activityLevels, ...(parsed.activityLevels || {}) },
        issuedCodes: Array.isArray(parsed.issuedCodes) ? parsed.issuedCodes : [...base.issuedCodes],
        records: Array.isArray(parsed.records) ? parsed.records : [],
        parentNotes: Array.isArray(parsed.parentNotes) ? parsed.parentNotes : []
      };
    } catch (e) {
      return cloneDefaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // 忽略儲存空間限制錯誤
    }
  }

  const state = loadState();
  let gameCleanup = null;

  function notify(text) {
    toast.textContent = text;
    toast.style.display = "block";
    clearTimeout(notify.timer);
    notify.timer = setTimeout(() => {
      toast.style.display = "none";
    }, 1800);
  }

  function isStaffOrAdmin() {
  return Boolean(state.adminUnlocked || state.therapistViewUnlocked);
}

function syncTabsBar() {
  const isLoggedIn = Boolean(
    state.childUnlocked || state.therapistViewUnlocked || state.adminUnlocked
  );
  const tabsEl = document.getElementById("mainTabs") || document.querySelector(".tabs");
  if (tabsEl) {
    tabsEl.style.display = isLoggedIn ? "flex" : "none";
  }

  // 只有 Admin 或治療師碼登入時，才顯示「治療師專區」分頁
  const therapistTab = document.querySelector('.tab[data-view="therapist"]');
  if (therapistTab) {
    therapistTab.style.display = isStaffOrAdmin() ? "inline-flex" : "none";
  }

  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.style.display = isLoggedIn ? "inline-flex" : "none";
  }
}

function setView(viewName) {
  // 防止一般 OT-code 登入者進入治療師專區
  if (viewName === "therapist" && !isStaffOrAdmin()) {
    notify("🔒 此專區僅限治療師或管理員進入");
    viewName = "child";
  }

  state.view = viewName;
  document.querySelectorAll(".tab").forEach(tab => {
    tab.classList.toggle("active", tab.dataset.view === viewName);
  });
  saveState();
  render();
}

  function rules(titleText, itemsList) {
    let out = '<div class="rules"><div style="font-weight:900;margin-bottom:8px">📌 ' + titleText + ' 玩法說明</div>';
    itemsList.forEach((txt, idx) => {
      out += '<div class="rule"><div class="rnum">' + (idx + 1) + '</div><div>' + txt + '</div></div>';
    });
    out += '</div>';
    return out;
  }

function getActiveCodeForRecord() {
    // 1. 若目前是學童／家長登入階段，優先使用登入時驗證通過的 code
    if (typeof isStaffOrAdmin === "function" && !isStaffOrAdmin()) {
      if (state.activeChildCode && String(state.activeChildCode).trim()) {
        return String(state.activeChildCode).trim().toUpperCase();
      }
      const sessionCode = sessionStorage.getItem("ot_active_child_code");
      if (sessionCode && sessionCode.trim()) {
        return sessionCode.trim().toUpperCase();
      }
    }

    // 2. 治療師／管理員，或尚未設定 activeChildCode 時的預設值
    if (state.accessCode && String(state.accessCode).trim()) {
      return String(state.accessCode).trim().toUpperCase();
    }
    return "DEFAULT";
  }

  function getStudentNameForCode(code) {
    if (state.codeDirectory && state.codeDirectory[code] && state.codeDirectory[code].name) {
      return state.codeDirectory[code].name;
    }
    if (state.student && state.student.name && state.student.name.trim()) {
      return state.student.name.trim();
    }
    return "未命名學童";
  }

  function getVisibleRecords() {
    const activeCode = getActiveCodeForRecord();
    const allRecords = Array.isArray(state.records) ? state.records : [];

    // 治療師或管理員可看全部紀錄；Client 只能看自己目前登入碼的紀錄
    if (typeof isStaffOrAdmin === "function" && isStaffOrAdmin()) {
      return allRecords;
    }

    return allRecords.filter(r => r && r.code === activeCode);
  }

  function finish(activityId, detailText) {
    if (gameCleanup) {
      gameCleanup();
      gameCleanup = null;
    }

    const act = ACTIVITIES.find(x => x[0] === activityId);
    const actName = act ? act[1] : activityId;
    const actGoal = act ? act[2] : "一般訓練";

    const activeCode = getActiveCodeForRecord();
    const studentName = getStudentNameForCode(activeCode);

    if (!state.doneByCode || typeof state.doneByCode !== "object") {
      state.doneByCode = {};
    }
    if (!state.doneByCode[activeCode] || typeof state.doneByCode[activeCode] !== "object") {
      state.doneByCode[activeCode] = {};
    }
    state.doneByCode[activeCode][activityId] = true;
    state.done = state.doneByCode[activeCode];

    if (!Array.isArray(state.records)) {
      state.records = [];
    }

    state.records.unshift({
      date: new Date().toLocaleString("zh-HK", { hour12: false }),
      code: activeCode,
      studentName: studentName,
      activityId: activityId,
      activity: actName,
      goal: actGoal,
      detail: detailText || "已完成任務"
    });

    saveState();

    content.innerHTML =
      '<div class="panel" style="text-align:center">' +
        '<div class="success">🎉</div>' +
        '<h2>太棒了！完成「' + actName + '」</h2>' +
        '<p class="muted">' + (detailText || "已記錄本次訓練進度。") + '</p>' +
        '<div class="row" style="justify-content:center;margin-top:20px">' +
          '<button class="btn" type="button" id="backFromFinish">返回今日任務</button>' +
          '<button class="btn secondary" type="button" id="viewRecordsFromFinish">查看訓練紀錄</button>' +
        '</div>' +
      '</div>';

    const backBtn = document.getElementById("backFromFinish");
    if (backBtn) backBtn.addEventListener("click", () => setView("child"));

    const recBtn = document.getElementById("viewRecordsFromFinish");
    if (recBtn) recBtn.addEventListener("click", () => setView("records"));
  }
  function launch(activityId) {
    if (!isStaffOrAdmin() && !state.weekActivities.includes(activityId)) {
      notify("🔒 此活動尚未由治療師指派");
      return;
    }

      const act = ACTIVITIES.find(x => x[0] === activityId);
      if (!act) {
        notify("❌ 找不到此訓練活動");
        return;
      }

      content.innerHTML =
        '<div class="panel">' +
          '<div class="row" style="margin-bottom:12px">' +
            '<div>' +
              '<span class="badge">' + act[2] + '</span>' +
              '<h2 style="margin:6px 0 0">' + act[3] + ' ' + act[1] + '</h2>' +
            '</div>' +
            '<button class="btn secondary" type="button" id="exitGameBtn">← 返回列表</button>' +
          '</div>' +
          '<div id="gameArea" class="game"></div>' +
        '</div>';

      const exitBtn = document.getElementById("exitGameBtn");
      if (exitBtn) {
        exitBtn.addEventListener("click", () => {
          if (gameCleanup) {
            gameCleanup();
            gameCleanup = null;
          }
          render();
        });
      }

      const area = document.getElementById("gameArea");
      const modeMap = {
        tracking: gameTracking,
        saccadic: gameSaccadic,
        scanning: gameScanning,
        match: gameMatch,
        figure: gameFigure,
        perception: gamePerception,
        catch: gameCatch,
        rhythm: gameRhythm,
        finger: gameFinger,
        dexterity: gameDexterity,
        difference: gameDifference,
        sequence: gameSequence,
        bilateral: gameBilateral,
        planning: gamePlanning,
        maze: gameMaze,
        attention: gameAttention,
        sustain: gameSustain,
        inhibit: gameInhibit,
        memory: gameMemory,
        flex: gameFlex,
        trace: gameTrace,
        chinese: gameChinese,
        english: gameEnglish,
        ocean: gameOcean,
        dino: gameDino,
        physical: gamePhysical
      };

      const runner = modeMap[act[5]];
      if (typeof runner === "function") {
        runner(area, act);
      } else {
        gamePhysical(area, act);
      }
    }

  function render() {
    if (gameCleanup) {
      gameCleanup();
      gameCleanup = null;
    }

    // 若非 Admin/治療師，卻停留在 therapist 分頁，強制導回 child
    if (state.view === "therapist" && !isStaffOrAdmin()) {
      state.view = "child";
      saveState();
    }

    document.querySelectorAll(".tab").forEach(tab => {
      tab.classList.toggle("active", tab.dataset.view === state.view);
    });

    syncTabsBar();

    if (state.view === "child") {
      if (state.childUnlocked || isStaffOrAdmin()) {
        childHome();
      } else {
        childGate();
      }
    } else if (state.view === "therapist") {
      therapist();
    } else if (state.view === "records") {
      records();
    } else if (state.view === "parent") {
      parent();
    }

    bindShellEvents();
  }

  function bindShellEvents() {
    document.querySelectorAll(".tab").forEach(tab => {
      tab.onclick = () => setView(tab.dataset.view);
    });

    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
      logoutBtn.onclick = () => {
        state.childUnlocked = false;
        state.therapistViewUnlocked = false;
        state.adminUnlocked = false;
        state.view = "child";
        saveState();
        render();
        notify("👋 已登出");
      };
    }
  }

function childGate() {
    syncTabsBar();

    const adminPwd = String(state.adminCode || "1234").trim();

    let html = '';
    html += '<div class="panel" style="max-width:540px;margin:20px auto;text-align:center">';
    html += '<div style="font-size:64px">🗝️</div><span class="badge">家長／學童登入</span>';
    html += '<h2>輸入你的訓練碼</h2>';
    html += '<p class="muted">請向治療師取得專屬 code；登入後可開始本週遊戲及領取獎勵。</p>';
    html += '<input id="accessCode" inputmode="text" autocomplete="one-time-code" placeholder="例如 OT-4826" style="width:100%;text-align:center;letter-spacing:2px;text-transform:uppercase;padding:14px;border:2px solid var(--line);border-radius:16px;margin:10px 0;outline:none;font-weight:bold;color:var(--p2)">';
    html += '<button class="btn" id="accessBtn" style="width:100%">進入我的訓練 ▶</button>';
    html += '<p id="accessHint" class="muted">此示範資料不會連接真實病歷。</p>';

    html += '<hr style="margin:20px 0;border:0;border-top:1px solid var(--line)">';
    html += '<div style="text-align:left">';
    html += '<div class="muted" style="margin-bottom:6px"><b>🛠️ 管理員快速入口</b>（目前密碼：' + adminPwd + '）</div>';
    html += '<div style="display:flex;gap:8px">';
    html += '<input id="adminCodeInput" type="password" placeholder="輸入管理員密碼" style="flex:1;padding:10px 12px;border:2px solid var(--line);border-radius:14px">';
    html += '<button class="btn secondary" type="button" id="adminLoginBtn">Admin 登入</button>';
    html += '</div>';
    html += '</div>';
    html += '</div>';

    content.innerHTML = html;

    const handleChildLogin = () => {
      const codeInput = document.getElementById("accessCode");
      const entered = codeInput ? codeInput.value.trim().toUpperCase() : "";
      const hint = document.getElementById("accessHint");

      const validIssuedCodes = Array.isArray(state.issuedCodes)
        ? state.issuedCodes.map(c => String(c).trim().toUpperCase())
        : [];
      const isGeneratedCode = entered && validIssuedCodes.includes(entered);

      if (entered && (entered === String(state.accessCode || "").toUpperCase() || isGeneratedCode)) {
        state.childUnlocked = true;
        state.activeChildCode = entered;
        sessionStorage.setItem("ot_active_child_code", entered);

        if (!state.doneByCode || typeof state.doneByCode !== "object") {
          state.doneByCode = {};
        }
        state.done = state.doneByCode[entered] || {};

        saveState();
        render();
      } else if (entered && entered === String(state.uberCode || "").toUpperCase()) {
        state.therapistViewUnlocked = true;
        state.view = "therapist";
        saveState();
        render();
        notify("👁️ 已使用 Uber Code 進入治療師檢視模式");
      } else if (entered === adminPwd.toUpperCase()) {
        state.adminUnlocked = true;
        state.childUnlocked = true;
        state.therapistViewUnlocked = true;
        state.view = "therapist";
        saveState();
        render();
        notify("🔓 已進入最高管理員模式");
      } else if (hint) {
        hint.textContent = "Code 不正確，請向治療師或家長確認。";
        hint.style.color = "#c0365b";
      }
    };

    const accessBtn = document.getElementById("accessBtn");
    if (accessBtn) {
      accessBtn.addEventListener("click", handleChildLogin);
    }

    const codeInputEl = document.getElementById("accessCode");
    if (codeInputEl) {
      codeInputEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter") handleChildLogin();
      });
    }

    const adminLoginBtn = document.getElementById("adminLoginBtn");
    if (adminLoginBtn) {
      adminLoginBtn.addEventListener("click", () => {
        const pwdInput = document.getElementById("adminCodeInput");
        const entered = pwdInput ? pwdInput.value.trim() : "";

        if (entered === adminPwd) {
          state.adminUnlocked = true;
          state.childUnlocked = true;
          state.therapistViewUnlocked = true;
          state.view = "therapist";
          saveState();
          render();
          notify("🔓 已進入最高管理員模式");
        } else {
          notify("❌ 管理員密碼不正確");
        }
      });
    }
  }
function childHome() {
    syncTabsBar();

    const assignedIds = Array.isArray(state.weekActivities) ? state.weekActivities : [];
    const totalCount = assignedIds.length;
    const doneCount = assignedIds.filter(id => state.done[id]).length;
    const progressPercent = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

    let html = '<div class="panel">';
    html += '<div class="row">';
    html += '  <div>';
    html += '    <span class="badge">👦 ' + (state.student.name || "小朋友") + ' 的本週任務</span>';
    html += '    <h2 style="margin:6px 0 2px">本週指派訓練活動</h2>';
    html += '    <div class="muted">已完成 ' + doneCount + ' / ' + totalCount + ' 項（' + progressPercent + '%）</div>';
    html += '  </div>';
    if (typeof isStaffOrAdmin === "function" && isStaffOrAdmin()) {
      html += '  <button class="btn secondary" type="button" id="tryAll">🎮 試玩全部 ' + ACTIVITIES.length + ' 個遊戲</button>';
    }
    html += '</div>';

    if (totalCount === 0) {
      html += '<div class="note" style="margin-top:16px">目前治療師尚未指派本週活動，請先到治療師專區勾選活動並按「儲存方案設定」。</div>';
    } else {
      html += '<div class="cards" style="margin-top:16px">';
      assignedIds.forEach((id, i) => {
        const activityData = ACTIVITIES.find(x => x[0] === id);
        if (!activityData) return;

        const isDone = Boolean(state.done[id]);
        const btnClass = isDone ? "btn secondary" : "btn";
        const btnText = isDone ? "再玩一次" : "開始遊戲";
        const levelText = state.activityLevels[id] || "Level 1";

        html += '<div class="card accent' + ((i % 3) + 1) + '">';
        html += '<div style="font-size:44px">' + activityData[3] + '</div>';
        html += '<h3 style="margin:8px 0 4px">' + activityData[1] + '</h3>';
        html += '<div class="muted">' + activityData[2] + '</div>';
        html += '<div><span class="pill" style="margin-top:8px">' + levelText + ' · 約5分鐘</span></div>';
        html += '<button class="' + btnClass + '" type="button" data-play="' + id + '" style="width:100%;margin-top:12px">' + btnText + ' ▶</button>';
        html += '</div>';
      });
      html += '</div>';

      html += '<div class="note" style="margin-top:18px">🌟 完成全部 ' + totalCount + ' 個指派活動後，即可解鎖新的主題獎勵！</div>';
    }

    html += '</div>';

    content.innerHTML = html;

    content.querySelectorAll("[data-play]").forEach(btn => {
      btn.addEventListener("click", () => launch(btn.dataset.play));
    });

    const tryAllBtn = document.getElementById("tryAll");
    if (tryAllBtn) {
      tryAllBtn.addEventListener("click", showAllGames);
    }
  }
  function gameTracking(area, activityData) {
    let html = '<div class="status">用眼睛跟著火箭，看到後再點擊。</div>';
    html += rules("火箭追蹤", ["先用眼睛跟隨火箭。", "看到火箭後點擊。", "每次成功後火箭移動到新位置。", "完成5次後，遊戲立即結束。"]);
    html += '<div class="track-row" id="tr" style="position:relative;background:#121d34;border-radius:20px;padding:25px;min-height:130px"></div>';
    html += '<div class="status">進度：<span id="n">0</span> / 5</div>';

    area.innerHTML = html;

    const row = document.getElementById("tr");
    const positions = ["6%", "26%", "46%", "66%", "82%"];
    const rocket = document.createElement("button");
    rocket.type = "button";

    rocket.style.cssText = "position:absolute;top:50%;border:0;background:transparent;font-size:50px;cursor:pointer;transition:left .45s ease";
    rocket.textContent = "🚀";
    row.appendChild(rocket);

    let currentCount = 0;
    let bobOffset = 0;

    function applyRocketTransform() {
      rocket.style.transform = "translateY(calc(-50% + " + bobOffset + "px))";
    }

    let animationInterval = setInterval(() => {
      if (currentCount < 5) {
        bobOffset = (bobOffset === -8) ? 8 : -8;
        applyRocketTransform();
      }
    }, 500);

    gameCleanup = () => clearInterval(animationInterval);

    function moveRocket() {
      rocket.style.left = positions[currentCount] || "82%";
      bobOffset = 0;
      applyRocketTransform();
    }

    moveRocket();

    rocket.addEventListener("click", () => {
      if (currentCount >= 5) return;
      currentCount++;
      document.getElementById("n").textContent = currentCount;
      if (currentCount >= 5) {
        finish(activityData[0], "火箭追蹤完成 5 次");
      } else {
        moveRocket();
      }
    });
  }

  function gameSaccadic(area, activityData) {
    let found = 0;
    const rows = 4;
    const cols = 8;
    const targetIcon = "🐰";
    const distractors = ["🐶", "🐱", "🦊", "🐼", "🐸", "🐻", "🐨", "🐵"];

    let gridData = [];
    let totalTargets = 0;

    for (let r = 0; r < rows; r++) {
      let rowTargets = Math.floor(Math.random() * 2) + 2;
      totalTargets += rowTargets;

      let rowArr = [];
      for (let i = 0; i < cols; i++) {
        if (i < rowTargets) {
          rowArr.push(targetIcon);
        } else {
          const randomDistractor = distractors[Math.floor(Math.random() * distractors.length)];
          rowArr.push(randomDistractor);
        }
      }

      gridData.push(shuffleArray(rowArr));
    }

    let html = '<div class="status">由左至右、上至下找出所有兔兔。</div>';
    html += rules("森林兔兔", [
      "請從最上面那一排開始找。",
      "每一排有至少兩隻兔兔。",
      "必須找出上一排所有的兔兔，才可以選下一排。",
      "全部找齊才會完成。"
    ]);
    html += '<div style="display:grid;grid-template-columns:repeat(' + cols + ',1fr);gap:4px;max-width:760px;margin:16px auto" id="saccadicGrid"></div>';
    html += '<div id="saccadicFeedback" class="status">請從第一排開始。</div>';
    html += '<div class="status">已找到：<span id="saccadicCount">0</span> / ' + totalTargets + '</div>';

    area.innerHTML = html;

    const grid = document.getElementById("saccadicGrid");

    let targetsPerRow = [];
    gridData.forEach(row => {
      let count = 0;
      row.forEach(item => { if (item === targetIcon) count++; });
      targetsPerRow.push(count);
    });

    let foundPerRow = [0, 0, 0, 0];

    gridData.forEach((row, r) => {
      row.forEach((icon) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = icon;
        btn.style.cssText = "aspect-ratio:1;border:0;border-radius:12px;background:#26334e;color:#fff;font-size:26px;cursor:pointer";

        btn.addEventListener("click", () => {
          if (btn.dataset.done === "1") return;

          for (let i = 0; i < r; i++) {
            if (foundPerRow[i] < targetsPerRow[i]) {
              document.getElementById("saccadicFeedback").textContent = "👀 請先完成第 " + (i + 1) + " 排的兔兔。";
              btn.classList.add("wrong");
              setTimeout(() => btn.classList.remove("wrong"), 250);
              return;
            }
          }

          if (icon === targetIcon) {
            btn.dataset.done = "1";
            btn.style.background = "#22a06b";
            btn.textContent = "✅";
            found++;
            foundPerRow[r]++;

            document.getElementById("saccadicCount").textContent = found;
            document.getElementById("saccadicFeedback").textContent = "✅ 找到了！繼續找。";

            if (found === totalTargets) {
              document.getElementById("saccadicFeedback").textContent = "🎉 全部找到！";
              setTimeout(() => finish(activityData[0], "找出全部 " + totalTargets + " 隻兔兔"), 350);
            }
          } else {
            document.getElementById("saccadicFeedback").textContent = "這不是兔兔喔。";
            btn.classList.add("wrong");
            setTimeout(() => btn.classList.remove("wrong"), 250);
          }
        });
        grid.appendChild(btn);
      });
    });
  }

  function gameScanning(area, activityData) {
    let found = 0;
    const total = 5;
    const targets = [1, 3, 6, 9, 11];
    const icons = ["🚗", "⭐", "🌳", "⭐", "🐶", "🚙", "⭐", "🌲", "🚕", "⭐", "🚌", "⭐"];

    let html = '<div class="status">由左至右找出全部金色星星。</div>';
    html += rules("星星排排站：左至右掃視", [
      "由最左邊開始，一格一格向右找。",
      "找到一顆星星後，再繼續向右掃視。",
      "所有圖片一開始保持相同外觀，不會點亮正確答案或下一個位置。",
      "找到5顆星星後，遊戲立即結束。"
    ]);
    html += '<div class="scan" id="scanGrid" style="max-width:620px;margin:16px auto"></div>';
    html += '<div id="scanFeedback" class="status">請由最左邊開始掃視。</div>';
    html += '<div class="status">已找到：<span id="scanCount">0</span> / 5</div>';

    area.innerHTML = html;

    const grid = document.getElementById("scanGrid");

    icons.forEach((icon, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = icon;
      btn.style.cssText = "aspect-ratio:1;border:0;border-radius:18px;background:#26334e;color:#fff;font-size:34px;cursor:pointer;transition:.15s";

      btn.addEventListener("click", () => {
        if (btn.dataset.done === "1") return;

        if (!targets.includes(i)) {
          document.getElementById("scanFeedback").textContent = "再找一找，目標是金色星星。";
          btn.classList.add("wrong");
          setTimeout(() => btn.classList.remove("wrong"), 250);
          return;
        }

        btn.dataset.done = "1";
        btn.disabled = true;
        btn.style.background = "#22a06b";
        btn.textContent = "✓";

        found++;
        document.getElementById("scanCount").textContent = found;

        if (found >= total) {
          document.getElementById("scanFeedback").textContent = "🎉 全部找到！";
          setTimeout(() => finish(activityData[0], "找出全部 5 顆星星"), 300);
        } else {
          document.getElementById("scanFeedback").textContent = "很好！繼續由左至右掃視。";
        }
      });
      grid.appendChild(btn);
    });
  }

  function gameMatch(area, activityData) {
    let round = 0;
    const totalRounds = 4;
    const iconsPool = ["🔷", "🔶", "♦️", "🔹", "💠", "🔺", "🔻", "🟦", "🟧", "🟨", "🟩", "🟪", "🔴", "🔵", "🟢", "🟡"];

    function renderRound() {
      const target = iconsPool[Math.floor(Math.random() * iconsPool.length)];
      let options = [target];

      while (options.length < 16) {
        const dist = iconsPool[Math.floor(Math.random() * iconsPool.length)];
        if (dist !== target) {
          options.push(dist);
        }
      }
      options = shuffleArray(options);

      let html = '<div class="status">目標圖案：<span style="font-size:44px">' + target + '</span></div>';
      html += rules("一樣嗎？", [
        "在下方 16 個圖案中，找出唯一 1 個與上方目標完全一樣的圖案。",
        "每一關只有 1 個正確答案。",
        "共有 " + totalRounds + " 關。"
      ]);
      html += '<div class="choicegrid" id="cg" style="grid-template-columns:repeat(4,1fr)"></div>';
      html += '<div id="matchFeedback" class="status">第 ' + (round + 1) + ' / ' + totalRounds + ' 關</div>';

      area.innerHTML = html;

      const grid = document.getElementById("cg");

      options.forEach(icon => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = icon;

        btn.addEventListener("click", () => {
          if (icon === target) {
            btn.className = "correct";
            btn.textContent = "✅";
            round++;

            if (round === totalRounds) {
              setTimeout(() => finish(activityData[0], "完成 " + totalRounds + " 關視覺辨識"), 350);
            } else {
              setTimeout(renderRound, 400);
            }
          } else {
            btn.className = "wrong";
            setTimeout(() => btn.classList.remove("wrong"), 250);
          }
        });
        grid.appendChild(btn);
      });
    }

    renderRound();
  }

  function gameFigure(area, activityData) {
    const target = "🐰";
    const items = ["🌳", "🐶", "🍎", "🐰", "🌳", "🚗", "🐱", "🐰", "🌸", "🐰", "🍌", "🦊", "🐰", "🌼", "🐰"];

    let totalTargetCount = 0;
    items.forEach(x => { if (x === target) totalTargetCount++; });

    let found = 0;

    let html = '<div class="status">在畫面中找出所有藏起來的兔兔。</div>';
    html += rules("找找藏起來", [
      "由左至右慢慢掃視。",
      "必須把畫面內全部 " + totalTargetCount + " 隻兔兔都找出來，才會通關。",
      "按錯可以再試。"
    ]);
    html += '<div class="choicegrid" id="findGrid" style="background:#eef6ff;padding:16px;border-radius:20px;grid-template-columns:repeat(5,1fr)"></div>';
    html += '<div id="findFeedback" class="status">已找到：0 / ' + totalTargetCount + '</div>';

    area.innerHTML = html;

    const grid = document.getElementById("findGrid");

    items.forEach(icon => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = icon;
      btn.style.background = "transparent";
      btn.style.fontSize = "38px";

      btn.addEventListener("click", () => {
        if (btn.dataset.found === "1") return;

        if (icon === target) {
          btn.dataset.found = "1";
          btn.className = "correct";
          btn.style.background = "#c9f0de";
          btn.textContent = "✅";
          found++;

          document.getElementById("findFeedback").textContent = "已找到：" + found + " / " + totalTargetCount;

          if (found === totalTargetCount) {
            setTimeout(() => finish(activityData[0], "找出全部 " + totalTargetCount + " 隻隱藏兔兔"), 400);
          }
        } else {
          btn.className = "wrong";
          setTimeout(() => btn.classList.remove("wrong"), 250);
        }
      });
      grid.appendChild(btn);
    });
  }

  function gamePerception(area, activityData) {
    const levels = [
      { size: 2, colors: ["#ef4444", "#3b82f6"], count: 2 },
      { size: 2, colors: ["#22c55e", "#eab308", "#a855f7"], count: 3 },
      { size: 3, colors: ["#ef4444", "#3b82f6", "#22c55e"], count: 4 },
      { size: 3, colors: ["#eab308", "#a855f7", "#ef4444", "#3b82f6"], count: 5 }
    ];
    let round = 0;

    function renderRound() {
      const currentLevelInfo = levels[round];
      const gridDim = currentLevelInfo.size;
      const totalCells = gridDim * gridDim;

      let targetPattern = new Array(totalCells).fill(null);
      let availableCells = shuffleArray(Array.from({ length: totalCells }, (_, idx) => idx));

      for (let i = 0; i < currentLevelInfo.count; i++) {
        let colorIndex = i % currentLevelInfo.colors.length;
        targetPattern[availableCells[i]] = currentLevelInfo.colors[colorIndex];
      }

      let userPattern = new Array(totalCells).fill(null);
      let selectedColor = currentLevelInfo.colors[0];

      let html = '<div class="status">🧩 形狀拼拼樂</div>';
      html += rules("空間位置模仿", [
        "觀察左邊的目標圖案。",
        "在右邊空白的格子中，點選下方顏色，畫出完全一樣的圖案。",
        "完成後按「檢查答案」。"
      ]);

      html += '<div class="row" style="max-width:600px;margin:16px auto;align-items:flex-start">';

      html += '<div style="flex:1;text-align:center">';
      html += '<h4 style="color:#fff">目標</h4>';
      html += '<div style="display:grid;grid-template-columns:repeat(' + gridDim + ',1fr);gap:4px;background:#94a3b8;padding:6px;border-radius:12px;margin:auto;width:' + (gridDim * 75) + 'px">';

      targetPattern.forEach(c => {
        let innerHTML = c ? '<div style="width:75%;height:75%;border-radius:50%;background:' + c + '"></div>' : '';
        html += '<div style="width:100%;aspect-ratio:1;background:#fff;border-radius:6px;display:grid;place-items:center">' + innerHTML + '</div>';
      });

      html += '</div></div>';

      html += '<div style="flex:1;text-align:center">';
      html += '<h4 style="color:#fff">你的畫板</h4>';
      html += '<div id="userGrid" style="display:grid;grid-template-columns:repeat(' + gridDim + ',1fr);gap:4px;background:var(--p);padding:6px;border-radius:12px;margin:auto;width:' + (gridDim * 75) + 'px">';
      html += '</div></div>';

      html += '</div>';

      html += '<div style="text-align:center;margin-bottom:16px">';
      html += '<div style="margin-bottom:8px">選擇顏色：</div>';
      html += '<div id="palette" style="display:flex;justify-content:center;gap:16px"></div>';
      html += '</div>';

      html += '<button class="btn" type="button" id="checkPerception" style="display:block;margin:auto;min-width:220px">檢查答案</button>';
      html += '<div id="perceptionFeedback" class="status">第 ' + (round + 1) + ' / ' + levels.length + ' 關</div>';

      area.innerHTML = html;

      const uGrid = document.getElementById("userGrid");
      for (let i = 0; i < totalCells; i++) {
        const cell = document.createElement("div");
        cell.style.cssText = "width:100%;aspect-ratio:1;background:#fff;border-radius:6px;display:grid;place-items:center;cursor:pointer";

        cell.addEventListener("click", () => {
          if (userPattern[i] === selectedColor) {
            userPattern[i] = null;
            cell.innerHTML = "";
          } else {
            userPattern[i] = selectedColor;
            cell.innerHTML = '<div style="width:75%;height:75%;border-radius:50%;background:' + selectedColor + '"></div>';
          }
        });
        uGrid.appendChild(cell);
      }

      const palette = document.getElementById("palette");
      currentLevelInfo.colors.forEach((c) => {
        const btn = document.createElement("button");
        btn.type = "button";
        const isSelected = (c === selectedColor);
        const bColor = isSelected ? "#fff" : "transparent";
        const shadowColor = isSelected ? c : "transparent";

        btn.style.cssText = "width:50px;height:50px;border-radius:50%;background:" + c + ";border:5px solid " + bColor + ";box-shadow:0 0 0 2px " + shadowColor + ";cursor:pointer;transition:all .2s";

        btn.addEventListener("click", () => {
          selectedColor = c;
          Array.from(palette.children).forEach(b => {
            b.style.borderColor = "transparent";
            b.style.boxShadow = "none";
          });
          btn.style.borderColor = "#fff";
          btn.style.boxShadow = "0 0 0 2px " + c;
        });
        palette.appendChild(btn);
      });

      document.getElementById("checkPerception").addEventListener("click", () => {
        let correct = true;
        for (let i = 0; i < totalCells; i++) {
          if (targetPattern[i] !== userPattern[i]) correct = false;
        }

        if (correct) {
          round++;
          if (round === levels.length) {
            finish(activityData[0], "完成全部 " + levels.length + " 關空間位置模仿");
          } else {
            renderRound();
          }
        } else {
          document.getElementById("perceptionFeedback").textContent = "❌ 有些位置或顏色不對喔，再檢查看看。";
        }
      });
    }

    renderRound();
  }

  function gameCatch(area, activityData) {
    let hitCount = 0;

    let html = '<div class="status">⭐ 找到並點擊星星。完成5次。</div>';
    html += rules("接住星星", [
      "先用眼睛追蹤星星。",
      "星星會清楚顯示在遊戲區。",
      "看到星星後點擊。",
      "完成5次後，遊戲立即結束。"
    ]);

    html += '<div id="starStage" style="position:relative;max-width:760px;height:300px;margin:15px auto;border-radius:22px;background:linear-gradient(180deg,#213765,#11192c);border:2px solid #344568;overflow:hidden">';
    html += '<div style="position:absolute;left:6%;top:10%;font-size:20px;opacity:.45">●</div>';
    html += '<div style="position:absolute;right:8%;top:20%;font-size:18px;opacity:.4">●</div>';
    html += '<button id="movingStar" type="button" style="position:absolute;left:8%;top:12%;border:0;background:transparent;font-size:58px;cursor:pointer;transition:all .55s ease">⭐</button>';
    html += '</div>';

    html += '<div id="starFeedback" class="status">請先找到星星。</div>';
    html += '<div class="status">進度：<span id="starCount">0</span> / 5</div>';

    area.innerHTML = html;

    const star = document.getElementById("movingStar");
    const positions = [
      ["8%", "12%"],
      ["38%", "62%"],
      ["68%", "18%"],
      ["78%", "65%"],
      ["48%", "38%"]
    ];

    function applyPosition() {
      if (hitCount < 5) {
        star.style.left = positions[hitCount][0];
        star.style.top = positions[hitCount][1];
      }
    }

    applyPosition();

    star.addEventListener("click", () => {
      if (hitCount >= 5) return;

      hitCount++;
      document.getElementById("starCount").textContent = hitCount;

      if (hitCount < 5) {
        document.getElementById("starFeedback").textContent = "很好！繼續追蹤。";
        applyPosition();
      } else {
        document.getElementById("starFeedback").textContent = "🎉 完成！";
        setTimeout(() => finish(activityData[0], "接住星星完成 5 次"), 300);
      }
    });
  }

  function gameRhythm(area, activityData) {
    let html = '<div class="status">🎵 音樂節拍：方塊掉落到圓圈時按按鈕。</div>';
    html += rules("彩色大合照 (節拍版)", [
      "方塊會從上方掉落。",
      "當方塊剛好落入底部的對應圓圈時，按下對應顏色的按鈕。",
      "遊戲持續 2 分鐘。"
    ]);
    html += '<div class="row" style="max-width:400px;margin:0 auto 8px"><b>⏱️ 剩餘時間：<span id="rhythmTime">120</span> 秒</b> <b>⭐ 得分：<span id="rhythmScore">0</span></b></div>';
    html += '<div style="position:relative;max-width:400px;margin:0 auto;background:#1a1025;border-radius:12px;overflow:hidden;height:400px;box-shadow:inset 0 0 40px #000a">';
    html += '<canvas id="rhythmCanvas" width="400" height="400" style="display:block;width:100%;height:100%"></canvas>';
    html += '<div style="position:absolute;bottom:0;width:100%;display:flex;justify-content:space-around;padding-bottom:15px">';
    html += '<button type="button" id="btn0" style="width:70px;height:70px;border-radius:50%;border:4px solid #ef4444;background:#ef444444;color:#fff;font-size:24px;cursor:pointer;touch-action:manipulation;transition:.1s">🔴</button>';
    html += '<button type="button" id="btn1" style="width:70px;height:70px;border-radius:50%;border:4px solid #3b82f6;background:#3b82f644;color:#fff;font-size:24px;cursor:pointer;touch-action:manipulation;transition:.1s">🔵</button>';
    html += '<button type="button" id="btn2" style="width:70px;height:70px;border-radius:50%;border:4px solid #22c55e;background:#22c55e44;color:#fff;font-size:24px;cursor:pointer;touch-action:manipulation;transition:.1s">🟢</button>';
    html += '<button type="button" id="btn3" style="width:70px;height:70px;border-radius:50%;border:4px solid #eab308;background:#eab30844;color:#fff;font-size:24px;cursor:pointer;touch-action:manipulation;transition:.1s">🟡</button>';
    html += '</div></div>';

    area.innerHTML = html;

    const c = document.getElementById("rhythmCanvas");
    const ctx = c.getContext("2d");

    let score = 0;
    let timeLeft = 120;
    let gameActive = true;
    let notesArray = [];
    let spawnTimer = null;
    let rafId = null;

    const colors = ["#ef4444", "#3b82f6", "#22c55e", "#eab308"];
    const columns = [50, 150, 250, 350];
    const targetHitY = 325;

    function generateNote() {
      if (!gameActive) return;
      const colIndex = Math.floor(Math.random() * 4);
      notesArray.push({ col: colIndex, y: -20, active: true });

      const nextSpawnTime = 800 + (Math.random() * 800);
      spawnTimer = setTimeout(generateNote, nextSpawnTime);
    }

    let previousTime = Date.now();

    function updateLoop() {
      if (!gameActive) return;

      const currentTime = Date.now();
      const deltaTime = (currentTime - previousTime) / 1000;
      previousTime = currentTime;

      ctx.clearRect(0, 0, c.width, c.height);
      ctx.lineWidth = 2;

      for (let i = 0; i < 4; i++) {
        ctx.strokeStyle = "#ffffff15";
        ctx.beginPath();
        ctx.moveTo(columns[i], 0);
        ctx.lineTo(columns[i], c.height);
        ctx.stroke();

        ctx.strokeStyle = colors[i];
        ctx.beginPath();
        ctx.arc(columns[i], targetHitY, 35, 0, Math.PI * 2);
        ctx.stroke();
      }

      const fallSpeed = 120;

      notesArray.forEach(noteObj => {
        if (noteObj.active) {
          noteObj.y += fallSpeed * deltaTime;

          ctx.fillStyle = colors[noteObj.col];
          ctx.beginPath();

          if (ctx.roundRect) {
            ctx.roundRect(columns[noteObj.col] - 25, noteObj.y - 12, 50, 24, 6);
          } else {
            ctx.rect(columns[noteObj.col] - 25, noteObj.y - 12, 50, 24);
          }
          ctx.fill();

          if (noteObj.y > c.height) {
            noteObj.active = false;
          }
        }
      });

      rafId = requestAnimationFrame(updateLoop);
    }

    function processHit(colIdx) {
      if (!gameActive) return;

      const btnElement = document.getElementById("btn" + colIdx);
      if (btnElement) {
        btnElement.style.background = colors[colIdx];
        setTimeout(() => {
          if (btnElement) btnElement.style.background = colors[colIdx] + "44";
        }, 150);
      }

      for (let i = 0; i < notesArray.length; i++) {
        const noteItem = notesArray[i];
        if (noteItem.active && noteItem.col === colIdx) {
          const distance = Math.abs(noteItem.y - targetHitY);
          if (distance < 45) {
            noteItem.active = false;
            score += 10;
            const scoreEl = document.getElementById("rhythmScore");
            if (scoreEl) scoreEl.textContent = score;

            ctx.fillStyle = "#fff";
            ctx.font = "22px Arial";
            ctx.fillText("Perfect!", columns[colIdx] - 35, targetHitY - 50);
            break;
          }
        }
      }
    }

    document.getElementById("btn0").addEventListener("pointerdown", () => processHit(0));
    document.getElementById("btn1").addEventListener("pointerdown", () => processHit(1));
    document.getElementById("btn2").addEventListener("pointerdown", () => processHit(2));
    document.getElementById("btn3").addEventListener("pointerdown", () => processHit(3));

    spawnTimer = setTimeout(generateNote, 1000);
    rafId = requestAnimationFrame(updateLoop);

    const timerInterval = setInterval(() => {
      timeLeft--;
      const timeEl = document.getElementById("rhythmTime");
      if (timeEl) timeEl.textContent = timeLeft;

      if (timeLeft <= 0) {
        gameActive = false;
        clearInterval(timerInterval);
        clearTimeout(spawnTimer);
        if (rafId) cancelAnimationFrame(rafId);
        finish(activityData[0], "節拍遊戲得分：" + score);
      }
    }, 1000);

    gameCleanup = () => {
      gameActive = false;
      clearInterval(timerInterval);
      clearTimeout(spawnTimer);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }

  function gameDexterity(area, activityData) {
    let placedCount = 0;
    let activeDragIndex = null;

    const items = [
      ["🔴", "#ef4444"],
      ["🔵", "#3b82f6"],
      ["🟢", "#22c55e"],
      ["🟡", "#eab308"],
      ["🟣", "#a855f7"]
    ];
    const shapes = ["⬟", "◆", "⬢", "★", "♥"];

    let html = '<div class="status">把彩色小圓球拖到相同顏色的圖形。</div>';
    html += rules("小珠找家", [
      "不需要閱讀顏色名稱，只看顏色。",
      "把每個彩色圓球拖到相同顏色的目標圖形。",
      "5個顏色全部配對後，遊戲立即結束。"
    ]);

    html += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;max-width:760px;margin:18px auto">';

    html += '<div class="card" style="background:#f8fafc">';
    html += '<h3 style="margin:0 0 12px;color:#333">🔵 彩色小圓球</h3>';
    html += '<div id="dragItems" style="display:grid;grid-template-columns:repeat(5,1fr);gap:9px"></div>';
    html += '</div>';

    html += '<div class="card" style="background:#f8fafc">';
    html += '<h3 style="margin:0 0 12px;color:#333">🎯 目標圖形</h3>';
    html += '<div id="dropTargets" style="display:grid;grid-template-columns:repeat(5,1fr);gap:9px"></div>';
    html += '</div>';

    html += '</div>';
    html += '<div id="dragFeedback" class="status">完成：0 / 5</div>';

    area.innerHTML = html;

    const itemsBox = document.getElementById("dragItems");
    const targetsBox = document.getElementById("dropTargets");

    function processPlacement(sourceIndex, targetIndex, targetElement) {
      if (sourceIndex !== targetIndex) {
        targetElement.style.animation = "shake .25s";
        setTimeout(() => { targetElement.style.animation = ""; }, 260);
        document.getElementById("dragFeedback").textContent = "再看看顏色。";
        return;
      }

      if (targetElement.dataset.done === "1") return;

      const beadElement = itemsBox.querySelector('[data-color="' + sourceIndex + '"]');
      if (!beadElement || beadElement.disabled) return;

      beadElement.disabled = true;
      beadElement.style.opacity = ".2";

      targetElement.dataset.done = "1";
      targetElement.style.borderStyle = "solid";
      targetElement.style.background = "#f1f5f9";
      targetElement.textContent = "✓";

      placedCount++;
      activeDragIndex = null;

      document.getElementById("dragFeedback").textContent = "完成：" + placedCount + " / 5";

      if (placedCount >= 5) {
        setTimeout(() => finish(activityData[0], "完成 5 色小珠配對"), 300);
      }
    }

    items.forEach((itemTuple, i) => {
      const color = itemTuple[1];

      const bead = document.createElement("button");
      bead.type = "button";
      bead.draggable = true;
      bead.dataset.color = i;
      bead.textContent = "●";
      bead.style.cssText = "height:66px;border:0;border-radius:50%;background:" + color + ";color:white;font-size:38px;cursor:grab;box-shadow:0 6px 14px #0002";

      bead.addEventListener("dragstart", e => e.dataTransfer.setData("text/plain", String(i)));
      bead.addEventListener("pointerdown", () => { activeDragIndex = i; });
      itemsBox.appendChild(bead);

      const targetDiv = document.createElement("div");
      targetDiv.dataset.color = i;
      targetDiv.style.cssText = "height:66px;border:4px dashed " + color + ";border-radius:18px;background:white;color:" + color + ";display:flex;align-items:center;justify-content:center;font-size:36px;font-weight:900;cursor:pointer";
      targetDiv.textContent = shapes[i];

      targetDiv.addEventListener("dragover", e => e.preventDefault());

      targetDiv.addEventListener("drop", e => {
        e.preventDefault();
        const droppedIndex = Number(e.dataTransfer.getData("text/plain"));
        processPlacement(droppedIndex, i, targetDiv);
      });

      targetDiv.addEventListener("click", () => {
        if (activeDragIndex !== null) {
          processPlacement(activeDragIndex, i, targetDiv);
        }
      });

      targetsBox.appendChild(targetDiv);
    });
  }

  function gameFinger(area, activityData) {
    let tappedCount = 0;

    const foods = [
      ["🍎", "蘋果"],
      ["🍌", "香蕉"],
      ["🍇", "提子"],
      ["🍓", "士多啤梨"],
      ["🥕", "紅蘿蔔"],
      ["🍪", "曲奇"],
      ["🍉", "西瓜"],
      ["🍐", "梨"]
    ];

    let html = '<div class="status">用一隻手指點一下食物。</div>';
    html += rules("單指點擊", [
      "一次點一個食物。",
      "每個食物只算一次。",
      "完成8個食物後，遊戲立即結束。"
    ]);
    html += '<div class="foodgrid" id="foodGrid" style="grid-template-columns:repeat(4,1fr);gap:7px;max-width:430px"></div>';
    html += '<div class="status">已點：<span id="foodCount">0</span> / 8</div>';

    area.innerHTML = html;

    const grid = document.getElementById("foodGrid");

    foods.forEach((foodTuple) => {
      const emoji = foodTuple[0];
      const name = foodTuple[1];

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "food";
      btn.style.cssText = "height:72px;min-height:0;aspect-ratio:auto;font-size:28px;padding:4px";
      btn.innerHTML = '<div>' + emoji + '</div><div style="font-size:11px;font-weight:800;color:#536078">' + name + '</div>';

      btn.addEventListener("click", () => {
        if (btn.classList.contains("done")) return;

        btn.classList.add("done");
        tappedCount++;
        document.getElementById("foodCount").textContent = tappedCount;

        if (tappedCount >= 8) {
          setTimeout(() => finish(activityData[0], "完成 8 個食物單指點擊"), 300);
        }
      });

      grid.appendChild(btn);
    });
  }

  function gameDifference(area, activityData) {
    let numFound = 0;
    let remainingLives = 3;
    let isInteractionLocked = false;
    let currentLevel = 1;

    const diffsLevel1 = [{ x: 15, y: 18 }, { x: 85, y: 18 }, { x: 20, y: 73 }, { x: 55, y: 71 }, { x: 84, y: 73 }];
    const diffsLevel2 = [{ x: 12, y: 20 }, { x: 88, y: 25 }, { x: 45, y: 60 }, { x: 75, y: 80 }, { x: 25, y: 75 }];
    let currentDifferences = [];

    function getScene1Html(isRight) {
      let h = '<div class="diff-scene" style="height:300px;position:relative;border-radius:16px;overflow:hidden;background:linear-gradient(#a9e1ff 0 61%,#9fda83 61%);cursor:crosshair;touch-action:manipulation">';
      h += '<div style="position:absolute;left:12%;top:10%;font-size:42px">' + (isRight ? "🌙" : "☀️") + '</div>';
      h += '<div style="position:absolute;right:12%;top:13%;font-size:33px">' + (isRight ? "☁️" : "🌤️") + '</div>';
      h += '<div style="position:absolute;left:16%;bottom:9%;font-size:68px">' + (isRight ? "🏡" : "🏠") + '</div>';
      h += '<div style="position:absolute;left:52%;bottom:13%;font-size:60px">' + (isRight ? "🌲" : "🌳") + '</div>';
      h += '<div style="position:absolute;right:12%;bottom:11%;font-size:54px">' + (isRight ? "🚌" : "🚗") + '</div>';
      h += '</div>';
      return h;
    }

    function getScene2Html(isRight) {
      let h = '<div class="diff-scene" style="height:300px;position:relative;border-radius:16px;overflow:hidden;background:linear-gradient(#1e1e3f 0 70%,#4b5320 70%);cursor:crosshair;touch-action:manipulation">';
      h += '<div style="position:absolute;left:10%;top:15%;font-size:42px">' + (isRight ? "⭐" : "🌟") + '</div>';
      h += '<div style="position:absolute;right:10%;top:20%;font-size:33px">' + (isRight ? "🛸" : "🚀") + '</div>';
      h += '<div style="position:absolute;left:40%;bottom:35%;font-size:60px">' + (isRight ? "🌎" : "🌍") + '</div>';
      h += '<div style="position:absolute;right:20%;bottom:10%;font-size:54px">' + (isRight ? "👾" : "👽") + '</div>';
      h += '<div style="position:absolute;left:20%;bottom:15%;font-size:68px">' + (isRight ? "⛺" : "🏕️") + '</div>';
      h += '</div>';
      return h;
    }

    function initializeDifferenceLevel() {
      numFound = 0;
      remainingLives = 3;
      isInteractionLocked = false;

      let sourceArray = (currentLevel === 1) ? diffsLevel1 : diffsLevel2;
      currentDifferences = sourceArray.map(d => ({ x: d.x, y: d.y, found: false }));

      let html = '<div class="status">🕵️ 找出兩張相似圖片的 5 個不同之處。</div>';
      html += rules("偵探找不同", [
        "比較左、右兩張圖片。",
        "直接點按不同的位置附近。",
        "找到全部 5 個不同之處才會完成本關。",
        "共有 2 關。"
      ]);

      html += '<div class="row" style="max-width:900px;margin:10px auto">';
      html += '<b id="lifeDisplay" style="font-size:20px">生命：❤️❤️❤️</b>';
      html += '<b id="diffCount">第 ' + currentLevel + ' 關 - 找到：0 / 5</b>';
      html += '</div>';

      html += '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;max-width:900px;margin:0 auto">';
      html += '<div class="card" style="padding:9px;background:#eef6ff"><b style="color:#315a9e">圖片 A</b>' + (currentLevel === 1 ? getScene1Html(false) : getScene2Html(false)) + '</div>';
      html += '<div class="card" style="padding:9px;background:#fff2f7"><b style="color:#9b416b">圖片 B</b>' + (currentLevel === 1 ? getScene1Html(true) : getScene2Html(true)) + '</div>';
      html += '</div>';

      html += '<div id="diffFeedback" class="status">仔細比較，再點按不同的位置。</div>';

      area.innerHTML = html;

      const allScenes = Array.from(area.querySelectorAll(".diff-scene"));
      allScenes.forEach(scene => {
        scene.addEventListener("pointerdown", e => handleSceneClick(e, scene, allScenes));
      });
    }

    function renderFoundMarker(sceneElement, pointInfo) {
      const markSpan = document.createElement("span");
      markSpan.textContent = "✓";
      markSpan.style.cssText = "position:absolute;left:" + pointInfo.x + "%;top:" + pointInfo.y + "%;transform:translate(-50%,-50%);width:52px;height:52px;border:4px solid #16a34a;border-radius:50%;background:#dcfce799;color:#15803d;font-weight:900;font-size:28px;display:grid;place-items:center;pointer-events:none";
      sceneElement.appendChild(markSpan);
    }

    function handleSceneClick(eventObj, currentScene, allScenesArray) {
      if (isInteractionLocked) return;

      const rect = currentScene.getBoundingClientRect();
      const percentX = ((eventObj.clientX - rect.left) / rect.width) * 100;
      const percentY = ((eventObj.clientY - rect.top) / rect.height) * 100;

      let matchedPoint = null;
      for (let i = 0; i < currentDifferences.length; i++) {
        const point = currentDifferences[i];
        if (!point.found) {
          const distance = Math.hypot(point.x - percentX, point.y - percentY);
          if (distance < 16) {
            matchedPoint = point;
            break;
          }
        }
      }

      if (matchedPoint) {
        matchedPoint.found = true;
        numFound++;

        allScenesArray.forEach(s => renderFoundMarker(s, matchedPoint));

        document.getElementById("diffCount").textContent = "第 " + currentLevel + " 關 - 找到：" + numFound + " / 5";
        document.getElementById("diffFeedback").textContent = "✅ 找到了！繼續找其他不同。";

        if (numFound === 5) {
          isInteractionLocked = true;
          if (currentLevel === 1) {
            document.getElementById("diffFeedback").textContent = "🎉 第一關完成！準備進入第二關。";
            setTimeout(() => {
              currentLevel = 2;
              initializeDifferenceLevel();
            }, 1500);
          } else {
            document.getElementById("diffFeedback").textContent = "🎉 全部完成！";
            setTimeout(() => finish(activityData[0], "完成 2 關找不同挑戰"), 800);
          }
        }
      } else {
        remainingLives--;

        let heartsText = "";
        for (let i = 0; i < remainingLives; i++) heartsText += "❤️";
        if (remainingLives <= 0) heartsText = "💔";

        document.getElementById("lifeDisplay").textContent = "生命：" + heartsText;

        if (remainingLives > 0) {
          document.getElementById("diffFeedback").textContent = "再看清楚一點，剩下 " + remainingLives + " 格生命。";
        } else {
          document.getElementById("diffFeedback").textContent = "💔 生命用完，這關重新開始。";
          isInteractionLocked = true;
          setTimeout(() => initializeDifferenceLevel(), 1000);
        }
      }
    }

    initializeDifferenceLevel();
  }

  function gameSequence(area, activityData) {
    let roundIndex = 0;
    let answerSequence = [];
    let userStep = 0;
    let activeTimers = [];

    const maxRounds = 10;

    let html = '<div class="status">先看機器人按鈕亮起的順序，然後按回相同順序。</div>';
    html += rules("機器人按鈕", [
      "按鈕會逐一亮起，請先用眼睛記住。",
      "燈光熄滅後才可以作答。",
      "答錯會重新觀看同一輪。",
      "共 " + maxRounds + " 關，難度慢慢升級。"
    ]);

    html += '<div class="sequence" id="sq" style="max-width:440px"></div>';
    html += '<div id="robotFeedback" class="status">準備中…</div>';
    html += '<div class="status">第 <span id="robotRound">1</span> / ' + maxRounds + ' 關</div>';

    area.innerHTML = html;

    const sequenceGrid = document.getElementById("sq");
    const padColors = ["#ef4444", "#22c55e", "#eab308", "#3b82f6"];
    const padIcons = ["🔴", "🟢", "🟡", "🔵"];
    let btnElements = [];

    for (let i = 0; i < 4; i++) {
      const padBtn = document.createElement("button");
      padBtn.type = "button";
      padBtn.textContent = padIcons[i];
      padBtn.style.background = "#26334e";
      padBtn.disabled = true;

      padBtn.addEventListener("click", () => processSequencePress(i));
      sequenceGrid.appendChild(padBtn);
      btnElements.push(padBtn);
    }

    function triggerRound() {
      const lengthOfSeq = 2 + Math.floor(roundIndex / 2);
      answerSequence = [];
      for (let i = 0; i < lengthOfSeq; i++) {
        answerSequence.push(Math.floor(Math.random() * 4));
      }

      userStep = 0;

      btnElements.forEach(b => {
        b.disabled = true;
        b.style.background = "#26334e";
        b.style.boxShadow = "none";
      });

      document.getElementById("robotRound").textContent = (roundIndex + 1);
      document.getElementById("robotFeedback").textContent = "👀 請看清楚亮起的順序。";

      answerSequence.forEach((btnIndex, idx) => {
        const delay = 500 + (idx * 800);
        activeTimers.push(setTimeout(() => showFlash(btnIndex), delay));
      });

      const unlockDelay = 650 + (answerSequence.length * 800);
      activeTimers.push(setTimeout(() => {
        btnElements.forEach(b => { b.disabled = false; });
        document.getElementById("robotFeedback").textContent = "現在請按回相同順序。";
      }, unlockDelay));
    }

    function showFlash(btnIndex) {
      const padBtn = btnElements[btnIndex];
      const color = padColors[btnIndex];

      padBtn.style.background = color;
      padBtn.style.boxShadow = "0 0 0 6px " + color + "66, 0 0 28px " + color;

      activeTimers.push(setTimeout(() => {
        padBtn.style.background = "#26334e";
        padBtn.style.boxShadow = "none";
      }, 500));
    }

    function processSequencePress(btnIndex) {
      if (btnIndex !== answerSequence[userStep]) {
        document.getElementById("robotFeedback").textContent = "再看一次這個順序。";
        btnElements.forEach(b => { b.disabled = true; });
        activeTimers.push(setTimeout(triggerRound, 650));
        return;
      }

      const padBtn = btnElements[btnIndex];
      padBtn.style.background = padColors[btnIndex];
      userStep++;

      if (userStep === answerSequence.length) {
        roundIndex++;
        if (roundIndex >= maxRounds) {
          setTimeout(() => finish(activityData[0], "完成全部 " + maxRounds + " 關序列記憶"), 300);
        } else {
          document.getElementById("robotFeedback").textContent = "✅ 正確！下一關準備中。";
          activeTimers.push(setTimeout(triggerRound, 650));
        }
      }
    }

    triggerRound();

    gameCleanup = () => {
      activeTimers.forEach(t => clearTimeout(t));
    };
  }

  function gameBilateral(area, activityData) {
    let roundIdx = 0;
    let currentStep = 0;
    const maxRounds = 4;
    let targetSequence = [];
    let roundTimer = null;

    function initializeBilateralRound() {
      targetSequence = [];
      for (let i = 0; i < 4; i++) {
        targetSequence.push(Math.random() < 0.5 ? 0 : 1);
      }

      currentStep = 0;

      let html = '<div class="status">👐 左手按紅色，右手按藍色。</div>';
      html += rules("左右小路", [
        "左手代表紅色 🔴。",
        "右手代表藍色 🔵。",
        "每一關會出現4個顏色組合。",
        "請按照畫面由上至下的順序，使用對應的手指按顏色。",
        "完成4關後，遊戲立即結束。"
      ]);

      html += '<div class="pill">第 ' + (roundIdx + 1) + ' / ' + maxRounds + ' 關</div>';
      html += '<div id="combo" style="display:flex;justify-content:center;gap:10px;margin:16px 0;flex-wrap:wrap"></div>';
      html += '<div id="handPrompt" class="status">下一步：準備</div>';

      html += '<div style="display:flex;justify-content:center;gap:22px;max-width:520px;margin:18px auto">';
      html += '<button type="button" id="redHand" style="width:150px;height:130px;border:0;border-radius:22px;background:#ef4444;color:#fff;font-size:26px;font-weight:900;cursor:pointer">🔴<br>左手</button>';
      html += '<button type="button" id="blueHand" style="width:150px;height:130px;border:0;border-radius:22px;background:#3b82f6;color:#fff;font-size:26px;font-weight:900;cursor:pointer">🔵<br>右手</button>';
      html += '</div>';

      html += '<div class="status">本關進度：<span id="biStep">0</span> / 4</div>';

      area.innerHTML = html;

      const comboContainer = document.getElementById("combo");

      targetSequence.forEach((val, i) => {
        const sSpan = document.createElement("span");
        sSpan.textContent = (val === 0) ? "🔴" : "🔵";
        sSpan.style.cssText = "font-size:38px;padding:8px 12px;border-radius:15px;background:#f5f6fa;opacity:.65";
        sSpan.dataset.i = i;
        comboContainer.appendChild(sSpan);
      });

      updateHandPrompt();

      function processHandPress(handSide) {
        if (currentStep >= 4) return;
        if (handSide !== targetSequence[currentStep]) {
          const errText = (handSide === 0) ? "❌ 這一步要用右手按藍色。" : "❌ 這一步要用左手按紅色。";
          document.getElementById("handPrompt").textContent = errText;
          return;
        }

        const targetSpan = comboContainer.children[currentStep];
        targetSpan.style.opacity = "1";
        targetSpan.style.transform = "scale(1.15)";
        targetSpan.textContent = "✅";

        currentStep++;
        document.getElementById("biStep").textContent = currentStep;

        if (currentStep >= 4) {
          roundIdx++;
          if (roundIdx >= maxRounds) {
            roundTimer = setTimeout(() => finish(activityData[0], "完成全部 " + maxRounds + " 關雙側協調"), 400);
          } else {
            document.getElementById("handPrompt").textContent = "✅ 關卡完成！下一關。";
            roundTimer = setTimeout(initializeBilateralRound, 700);
          }
        } else {
          updateHandPrompt();
        }
      }

      document.getElementById("redHand").addEventListener("click", () => processHandPress(0));
      document.getElementById("blueHand").addEventListener("click", () => processHandPress(1));
    }

    function updateHandPrompt() {
      const sideText = (targetSequence[currentStep] === 0) ? "左手 🔴" : "右手 🔵";
      document.getElementById("handPrompt").textContent = "下一步：用" + sideText;
    }

    initializeBilateralRound();
    gameCleanup = () => {
      if (roundTimer) clearTimeout(roundTimer);
    };
  }

  function gamePlanning(area, activityData) {
    const levelDescriptions = [
      ["伸高高", "雙手向上伸直", "🙆", "像機械人一樣雙手伸高，停住 3 秒。"],
      ["飛機手", "雙手平舉張開", "🙅", "雙手張開像飛機，慢慢數 3 下。"],
      ["機械人深蹲", "雙手向前、屈膝", "🧎", "雙手向前，慢慢蹲下再站起。"],
      ["左右轉轉", "雙手叉腰、向左右轉", "🕺", "身體向左、向右各轉一次。"]
    ];
    let currentLevel = 0;

    function renderPlanningLevel() {
      const currentData = levelDescriptions[currentLevel];

      let html = '<div class="status">🤖 模仿三個機械人動作，完成後由學童自行按按鈕。</div>';
      html += rules("機器人組裝／動作模仿", [
        "先看清楚 3 幅機械人示範圖。",
        "跟著做相同動作；家長可協助確認安全及姿勢。",
        "完成三個動作後才按『我完成了』。",
        "共有 4 關。"
      ]);

      html += '<div class="pill">第 ' + (currentLevel + 1) + ' / 4 關：' + currentData[0] + '</div>';

      html += '<div class="cards" style="margin-top:14px">';
      for (let i = 0; i < 3; i++) {
        html += '<div class="card" style="text-align:center">';
        html += '<div style="font-size:68px;filter:hue-rotate(' + (i * 45) + 'deg)">' + currentData[2] + '</div>';
        html += '<b style="color:var(--ink)">動作 ' + (i + 1) + '</b>';
        html += '<div class="muted" style="margin-top:6px">' + currentData[1] + '</div>';
        html += '</div>';
      }
      html += '</div>';

      html += '<div class="note" style="margin:16px auto;max-width:650px; color:var(--ink)">🎯 ' + currentData[3] + '</div>';

      const btnIcon = (currentLevel === 3) ? "🎉" : "▶";
      html += '<button class="btn" type="button" id="robotComplete" style="display:block;margin:auto;min-width:220px">我完成了 ' + btnIcon + '</button>';

      area.innerHTML = html;

      document.getElementById("robotComplete").addEventListener("click", () => {
        currentLevel++;
        if (currentLevel === 4) {
          finish(activityData[0], "完成 4 關動作模仿");
        } else {
          renderPlanningLevel();
        }
      });
    }

    renderPlanningLevel();
  }

  function gameMaze(area, activityData) {
    let mazeHealth = 3;
    let isTracing = false;
    let isMazeFinished = false;
    let resetTimer = null;

    const mazeLayout = [
      "#############",
      "#S          #",
      "########### #",
      "#           #",
      "# ###########",
      "#          E#",
      "#############"
    ];

    const mazeCols = 13;
    const mazeRows = 7;
    const cellSize = 50;

    let html = '<div class="status">🧭 從入口走到出口，不要碰牆。</div>';
    html += rules("迷宮小探險", [
      "由綠色入口 🟢 開始。",
      "用手指沿著白色通道畫路線。",
      "碰到藍色牆壁會失去1點生命。",
      "共有3點生命。生命用完要重新開始。",
      "成功走到終點 🏁 後完成遊戲。"
    ]);

    html += '<div class="row" style="max-width:720px;margin:0 auto 8px">';
    html += '<b>❤️ 生命：<span id="mazeHealth">3</span> / 3</b>';
    html += '<span class="pill" style="font-size:15px">🟢 入口 → <b>🏁 出口</b></span>';
    html += '</div>';

    html += '<canvas id="mazeCanvas" width="650" height="350" style="display:block;width:100%;max-width:760px;height:auto;margin:10px auto;border-radius:20px;border:4px solid #31446a;background:#0d1630;touch-action:none"></canvas>';
    html += '<div id="mazeFeedback" class="status">從 🟢 入口開始。</div>';
    html += '<button type="button" class="btn secondary" id="mazeReset">重新開始</button>';

    area.innerHTML = html;

    const mCanvas = document.getElementById("mazeCanvas");
    const mCtx = mCanvas.getContext("2d");

    function drawMazeGraphics() {
      mCtx.clearRect(0, 0, mCanvas.width, mCanvas.height);
      for (let y = 0; y < mazeRows; y++) {
        for (let x = 0; x < mazeCols; x++) {
          const char = mazeLayout[y][x];

          mCtx.fillStyle = (char === "#") ? "#315384" : "#fff";
          mCtx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);

          mCtx.strokeStyle = "#cbd5e1";
          mCtx.strokeRect(x * cellSize, y * cellSize, cellSize, cellSize);

          if (char === "S") {
            mCtx.font = "28px sans-serif";
            mCtx.textAlign = "center";
            mCtx.textBaseline = "middle";
            mCtx.fillText("🟢", (x * cellSize) + 25, (y * cellSize) + 25);
          }
          if (char === "E") {
            mCtx.font = "30px sans-serif";
            mCtx.textAlign = "center";
            mCtx.textBaseline = "middle";
            mCtx.fillText("🏁", (x * cellSize) + 25, (y * cellSize) + 25);
          }
        }
      }
    }

    drawMazeGraphics();

    function resetMazeGame() {
      mazeHealth = 3;
      isTracing = false;
      isMazeFinished = false;
      const hpEl = document.getElementById("mazeHealth");
      const fbEl = document.getElementById("mazeFeedback");
      if (hpEl) hpEl.textContent = mazeHealth;
      if (fbEl) fbEl.textContent = "從 🟢 入口開始。";
      drawMazeGraphics();
    }

    function getCanvasPoint(evt) {
      const rect = mCanvas.getBoundingClientRect();
      return {
        x: (evt.clientX - rect.left) * (mCanvas.width / rect.width),
        y: (evt.clientY - rect.top) * (mCanvas.height / rect.height)
      };
    }

    function getCellAtPoint(pt) {
      return {
        x: Math.floor(pt.x / cellSize),
        y: Math.floor(pt.y / cellSize)
      };
    }

    function checkIsWall(pt) {
      const cellPt = getCellAtPoint(pt);
      if (cellPt.x < 0 || cellPt.x >= mazeCols) return true;
      if (cellPt.y < 0 || cellPt.y >= mazeRows) return true;
      return mazeLayout[cellPt.y][cellPt.x] === "#";
    }

    function checkIsExit(pt) {
      const cellPt = getCellAtPoint(pt);
      return (cellPt.x === 11 && cellPt.y === 5);
    }

    function triggerMazeLose() {
      mazeHealth--;
      const hpEl = document.getElementById("mazeHealth");
      const fbEl = document.getElementById("mazeFeedback");
      if (hpEl) hpEl.textContent = mazeHealth;
      isTracing = false;
      drawMazeGraphics();

      if (mazeHealth <= 0) {
        if (fbEl) fbEl.textContent = "💔 生命用完，請重新開始。";
        resetTimer = setTimeout(resetMazeGame, 700);
      } else {
        if (fbEl) fbEl.textContent = "💥 撞牆！失去1點生命。";
      }
    }

    mCanvas.addEventListener("pointerdown", evt => {
      if (isMazeFinished) return;
      const pt = getCanvasPoint(evt);
      const cellPt = getCellAtPoint(pt);

      if (cellPt.x === 1 && cellPt.y === 1 && !checkIsWall(pt)) {
        isTracing = true;
        mCtx.beginPath();
        mCtx.moveTo(pt.x, pt.y);
        document.getElementById("mazeFeedback").textContent = "很好！沿著白色通道走。";
      } else {
        document.getElementById("mazeFeedback").textContent = "請從 🟢 入口開始。";
      }
    });

    mCanvas.addEventListener("pointermove", evt => {
      if (!isTracing || isMazeFinished) return;

      const pt = getCanvasPoint(evt);
      if (checkIsWall(pt)) {
        triggerMazeLose();
        return;
      }

      mCtx.lineTo(pt.x, pt.y);
      mCtx.strokeStyle = "#ff7a00";
      mCtx.lineWidth = 8;
      mCtx.lineCap = "round";
      mCtx.stroke();

      if (checkIsExit(pt)) {
        isMazeFinished = true;
        isTracing = false;
        document.getElementById("mazeFeedback").textContent = "🎉 成功找到 🏁 出口！";
        setTimeout(() => finish(activityData[0], "成功通過迷宮"), 350);
      }
    });

    mCanvas.addEventListener("pointerup", () => { isTracing = false; });
    mCanvas.addEventListener("pointercancel", () => { isTracing = false; });

    document.getElementById("mazeReset").addEventListener("click", resetMazeGame);
    gameCleanup = () => {
      if (resetTimer) clearTimeout(resetTimer);
    };
  }

function gameAttention(area, activityData) {
    let attentionRound = 0;
    const maxAttentionRounds = 6;

    const animalSvgBuilders = {
      lion: function (flip) {
        const trans = flip ? -1 : 1;
        return '<svg viewBox="0 0 100 100" style="width:100%;height:100%;transform:scaleX(' + trans + ')"><circle cx="50" cy="50" r="40" fill="#d99b58" stroke="#5c3a21" stroke-width="8"/><circle cx="50" cy="50" r="28" fill="#f4d0a9"/><circle cx="40" cy="45" r="5" fill="#000"/><circle cx="60" cy="45" r="5" fill="#000"/><polygon points="45,55 55,55 50,62" fill="#000"/></svg>';
      },
      cat: function (flip) {
        const trans = flip ? -1 : 1;
        return '<svg viewBox="0 0 100 100" style="width:100%;height:100%;transform:scaleX(' + trans + ')"><rect x="25" y="35" width="50" height="45" rx="8" fill="#7d8085" stroke="#000" stroke-width="4"/><polygon points="25,35 35,35 25,15" fill="#7d8085" stroke="#000" stroke-width="3"/><polygon points="75,35 65,35 75,15" fill="#7d8085" stroke="#000" stroke-width="3"/><circle cx="40" cy="55" r="4" fill="#000"/><circle cx="60" cy="55" r="4" fill="#000"/><path d="M 25 55 L 10 50 M 25 60 L 10 60 M 25 65 L 10 70" stroke="#000" stroke-width="2"/></svg>';
      },
      tiger: function (flip) {
        const trans = flip ? -1 : 1;
        return '<svg viewBox="0 0 100 100" style="width:100%;height:100%;transform:scaleX(' + trans + ')"><rect x="15" y="30" width="70" height="40" rx="10" fill="#f98e1d" stroke="#000" stroke-width="4"/><circle cx="30" cy="45" r="4" fill="#000"/><rect x="70" y="35" width="15" height="4" fill="#000"/><rect x="70" y="48" width="15" height="4" fill="#000"/><rect x="70" y="61" width="15" height="4" fill="#000"/><rect x="11" y="45" width="4" height="10" fill="#fcd34d"/></svg>';
      },
      fish: function (flip) {
        const trans = flip ? -1 : 1;
        return '<svg viewBox="0 0 100 100" style="width:100%;height:100%;transform:scaleX(' + trans + ')"><circle cx="55" cy="50" r="25" fill="#00b4ff" stroke="#000" stroke-width="4"/><polygon points="30,50 10,35 10,65" fill="#00b4ff" stroke="#000" stroke-width="4"/><circle cx="70" cy="45" r="4" fill="#000"/></svg>';
      },
      dog: function (flip) {
        const trans = flip ? -1 : 1;
        return '<svg viewBox="0 0 100 100" style="width:100%;height:100%;transform:scaleX(' + trans + ')"><rect x="25" y="35" width="60" height="35" rx="12" fill="#8b5a2b" stroke="#000" stroke-width="4"/><rect x="15" y="35" width="15" height="25" rx="7" fill="#5c3a21" stroke="#000" stroke-width="3"/><circle cx="35" cy="50" r="4" fill="#000"/><circle cx="25" cy="65" r="3" fill="#000"/></svg>';
      }
    };

    const animalKeysArray = Object.keys(animalSvgBuilders);

    function startAttentionNext() {
      const targetType = animalKeysArray[Math.floor(Math.random() * animalKeysArray.length)];
      const targetFlipState = (Math.random() > 0.5);

      let optArray = [{ type: targetType, flip: targetFlipState, correct: true }];
      const seenKeys = new Set([targetType + "_" + targetFlipState]);

      while (optArray.length < 6) {
        const typeStr = animalKeysArray[Math.floor(Math.random() * animalKeysArray.length)];
        const flipState = (Math.random() > 0.5);
        const key = typeStr + "_" + flipState;

        if (!seenKeys.has(key)) {
          seenKeys.add(key);
          optArray.push({ type: typeStr, flip: flipState, correct: false });
        }
      }

      if (typeof shuffleArray === "function") {
        optArray = shuffleArray(optArray);
      } else {
        optArray.sort(() => Math.random() - 0.5);
      }

      let html = '<div class="status">🎯 找對才按：找出與上方完全一樣的動物。</div>';
      html += rules("動物找對才按", [
        "仔細觀察上方目標動物的形狀和面向。",
        "在下方 6 個選項中，只有 1 個完全一樣。",
        "答對 " + maxAttentionRounds + " 題完成遊戲。"
      ]);

      html += '<div style="width:120px;height:120px;margin:10px auto;border:4px solid var(--p);border-radius:20px;background:#fff;padding:10px;box-shadow:0 10px 25px -5px #0002">';
      html += animalSvgBuilders[targetType](targetFlipState);
      html += '</div>';

      html += '<div class="choicegrid" id="attentionGrid" style="max-width:540px;grid-template-columns:repeat(3,1fr)"></div>';
      html += '<div id="attentionFeedback" class="status">第 ' + (attentionRound + 1) + ' / ' + maxAttentionRounds + ' 題</div>';

      area.innerHTML = html;

      const gridElem = document.getElementById("attentionGrid");

      optArray.forEach(optObj => {
        const optBtn = document.createElement("button");
        optBtn.type = "button";
        optBtn.style.cssText = "aspect-ratio:1;border:2px solid var(--line);border-radius:16px;background:#fff;padding:15px;cursor:pointer";

        optBtn.innerHTML = animalSvgBuilders[optObj.type](optObj.flip);

        optBtn.addEventListener("click", () => {
          if (optObj.correct) {
            optBtn.style.borderColor = "#22c55e";
            optBtn.style.background = "#dcfce7";
            attentionRound++;

            if (attentionRound === maxAttentionRounds) {
              setTimeout(() => finish(activityData[0], "完成全部 " + maxAttentionRounds + " 題注意力辨識"), 300);
            } else {
              setTimeout(startAttentionNext, 400);
            }
          } else {
            optBtn.classList.add("wrong");
            document.getElementById("attentionFeedback").textContent = "方向或形狀不一樣喔，再看清楚。";
            setTimeout(() => optBtn.classList.remove("wrong"), 250);
          }
        });
        gridElem.appendChild(optBtn);
      });
    }

    startAttentionNext();
  }

  function gameSustain(area, activityData) {
    let susRound = 0;
    let susLives = 3;
    const targetColPool = ["🔴", "🔵", "🟢", "🟡"];

    function renderSustain() {
      const activeTarget = targetColPool[susRound % 4];
      let itemsArr = [];

      const correctCount = 3 + Math.floor(Math.random() * 3);

      for (let i = 0; i < correctCount; i++) {
        itemsArr.push(activeTarget);
      }

      while (itemsArr.length < 16) {
        const randomCol = targetColPool[Math.floor(Math.random() * 4)];
        if (randomCol !== activeTarget) {
          itemsArr.push(randomCol);
        }
      }

      itemsArr = shuffleArray(itemsArr);

      let html = '<div class="status">⏱️ 數一數有幾個 ' + activeTarget + '</div>';
      html += rules("持續注意力", [
        "仔細數畫面中指定顏色的圓圈數量。",
        "共有 3 關。",
        "每關會要求數不同的目標。"
      ]);

      let lifeHearts = "";
      for (let i = 0; i < susLives; i++) lifeHearts += "❤️";
      if (susLives <= 0) lifeHearts = "💔";

      html += '<div class="row" style="max-width:500px;margin:auto">';
      html += '<b id="sustainLife" style="font-size:20px">生命：' + lifeHearts + '</b>';
      html += '<b id="sustainStatus">第 ' + (susRound + 1) + ' / 3 關</b>';
      html += '</div>';

      html += '<div class="choicegrid" style="background:#f1f5f9;padding:16px;border-radius:20px;max-width:500px">';
      itemsArr.forEach(item => {
        html += '<div style="font-size:36px;text-align:center">' + item + '</div>';
      });
      html += '</div>';

      html += '<div id="sustainCount" class="status">請問有幾個 ' + activeTarget + '？</div>';

      html += '<div style="display:flex;justify-content:center;gap:10px;margin-top:10px">';
      [3, 4, 5, 6].forEach(num => {
        html += '<button type="button" class="btn sustain-ans" data-val="' + num + '">' + num + '</button>';
      });
      html += '</div>';

      area.innerHTML = html;

      const answerButtons = area.querySelectorAll(".sustain-ans");
      answerButtons.forEach(btn => {
        btn.addEventListener("click", () => {
          const chosenValue = parseInt(btn.dataset.val, 10);

          if (chosenValue === correctCount) {
            susRound++;
            if (susRound === 3) {
              document.getElementById("sustainCount").textContent = "🎉 全部完成！";
              setTimeout(() => finish(activityData[0], "完成 3 關持續注意力點數"), 500);
            } else {
              document.getElementById("sustainCount").textContent = "✅ 答對了！";
              setTimeout(renderSustain, 600);
            }
          } else {
            susLives--;
            if (susLives <= 0) {
              document.getElementById("sustainLife").textContent = "💔";
              document.getElementById("sustainCount").textContent = "沒生命了，重新開始本關。";
              susLives = 3;
              setTimeout(renderSustain, 1000);
            } else {
              let updatedHearts = "";
              for (let i = 0; i < susLives; i++) updatedHearts += "❤️";
              document.getElementById("sustainLife").textContent = "生命：" + updatedHearts;
              document.getElementById("sustainCount").textContent = "❌ 數字不對喔，再數數看。";
            }
          }
        });
      });
    }

    renderSustain();
  }

  function gameInhibit(area, activityData) {
    let score = 0;
    let isGreen = false;
    let gameInterval = null;

    let html = '<div class="status">🚦 看清顏色才按！綠燈按，紅燈停。</div>';
    html += rules("紅綠燈（抑制控制）", [
      "畫面顯示綠燈 🟢 時才按按鈕，加 10 分。",
      "畫面顯示紅燈 🔴 時不可以按，按錯扣 10 分。",
      "達到 50 分即可通關。"
    ]);

    html += '<div id="lightContainer" style="width:140px;height:140px;border-radius:50%;background:#ef4444;margin:20px auto;display:grid;place-items:center;font-size:64px;box-shadow:0 0 30px #ef4444a1">🔴</div>';
    html += '<button type="button" class="btn" id="inhibitAction" style="display:block;margin:10px auto;width:200px;font-size:20px">點擊！</button>';
    html += '<div class="status">目前得分：<span id="inhibitScore">0</span> / 50</div>';

    area.innerHTML = html;

    const light = document.getElementById("lightContainer");
    const actionBtn = document.getElementById("inhibitAction");

    function changeLight() {
      isGreen = Math.random() > 0.4;
      if (isGreen) {
        light.style.background = "#22c55e";
        light.style.boxShadow = "0 0 30px #22c55ea1";
        light.textContent = "🟢";
      } else {
        light.style.background = "#ef4444";
        light.style.boxShadow = "0 0 30px #ef4444a1";
        light.textContent = "🔴";
      }
    }

    gameInterval = setInterval(changeLight, 1200);
    gameCleanup = () => clearInterval(gameInterval);

    actionBtn.addEventListener("click", () => {
      if (isGreen) {
        score += 10;
        notify("✅ 加10分！");
      } else {
        score = Math.max(0, score - 10);
        notify("❌ 紅燈不可以按！扣10分");
      }
      document.getElementById("inhibitScore").textContent = score;

      if (score >= 50) {
        clearInterval(gameInterval);
        finish(activityData[0], "紅綠燈得分：" + score);
      } else {
        changeLight();
      }
    });
  }

  function gameMemory(area, activityData) {
    const cardsData = shuffleArray(["🍎", "🍎", "🍌", "🍌", "🍇", "🍇", "🍊", "🍊"]);

    let flipped = [];
    let matchedCount = 0;
    let lockBoard = false;

    let html = '<div class="status">翻開兩張相同的卡片配對。</div>';
    html += rules("記憶配對", ["一次點擊翻開兩張卡片。", "如果相同會保持翻開。", "配對完所有水果通關。"]);
    html += '<div class="memory" id="memoryGrid"></div>';
    html += '<div class="status">已配對：<span id="memCount">0</span> / 4 對</div>';

    area.innerHTML = html;

    const grid = document.getElementById("memoryGrid");

    cardsData.forEach((symbol, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.symbol = symbol;
      btn.dataset.index = index;

      btn.addEventListener("click", () => {
        if (lockBoard || flipped.length >= 2 || btn.classList.contains("reveal") || btn.classList.contains("matched")) return;

        btn.classList.add("reveal");
        btn.textContent = symbol;
        flipped.push(btn);

        if (flipped.length === 2) {
          if (flipped[0].dataset.symbol === flipped[1].dataset.symbol) {
            flipped[0].classList.add("matched");
            flipped[1].classList.add("matched");
            flipped = [];
            matchedCount++;
            document.getElementById("memCount").textContent = matchedCount;
            if (matchedCount === 4) {
              setTimeout(() => finish(activityData[0], "完成 4 對水果記憶配對"), 400);
            }
          } else {
            lockBoard = true;
            setTimeout(() => {
              flipped[0].classList.remove("reveal");
              flipped[0].textContent = "";
              flipped[1].classList.remove("reveal");
              flipped[1].textContent = "";
              flipped = [];
              lockBoard = false;
            }, 800);
          }
        }
      });
      grid.appendChild(btn);
    });
  }

  function gameFlex(area, activityData) {
    let ruleMode = "color";
    let score = 0;

    function nextFlexRound() {
      ruleMode = Math.random() > 0.5 ? "color" : "shape";
      const targetColor = Math.random() > 0.5 ? "紅色" : "藍色";
      const targetShape = Math.random() > 0.5 ? "圓形" : "正方形";

      let html = '<div class="status">🔄 規則改變了！請按規則選圖形。</div>';
      html += rules("規則變變變", ["仔細看當前提示規則：是按「顏色」還是按「形狀」。", "答對 4 題完成。"]);

      html += '<div class="rules" style="background:#e0f2fe;border-color:#38bdf8;text-align:center">';
      if (ruleMode === "color") {
        html += '<h3>現在規則：請按 <span style="color:#ef4444">' + targetColor + '</span>！</h3>';
      } else {
        html += '<h3>現在規則：請按 <span style="color:#3b82f6">' + targetShape + '</span>！</h3>';
      }
      html += '</div>';

      html += '<div class="choicegrid" id="flexGrid" style="grid-template-columns:repeat(2,1fr);max-width:400px"></div>';
      html += '<div class="status">進度：<span id="flexScore">' + score + '</span> / 4</div>';

      area.innerHTML = html;

      const options = shuffleArray([
        { color: "紅色", shape: "圓形", icon: "🔴" },
        { color: "紅色", shape: "正方形", icon: "🟥" },
        { color: "藍色", shape: "圓形", icon: "🔵" },
        { color: "藍色", shape: "正方形", icon: "🟦" }
      ]);

      const grid = document.getElementById("flexGrid");

      options.forEach(opt => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = opt.icon;

        btn.addEventListener("click", () => {
          let isCorrect = false;
          if (ruleMode === "color" && opt.color === targetColor) isCorrect = true;
          if (ruleMode === "shape" && opt.shape === targetShape) isCorrect = true;

          if (isCorrect) {
            score++;
            if (score >= 4) {
              finish(activityData[0], "完成 4 題規則轉換挑戰");
            } else {
              nextFlexRound();
            }
          } else {
            btn.classList.add("wrong");
            setTimeout(() => btn.classList.remove("wrong"), 250);
          }
        });
        grid.appendChild(btn);
      });
    }

    nextFlexRound();
  }

  function gameTrace(area, activityData) {
    let html = '<div class="trace">';
    html += '<div class="status">🏎️ 用手指沿著線條從左畫到右邊終點！</div>';
    html += rules("開車走馬路", ["用手指點住起點 🏎️。", "順著線條平滑畫到右邊終點 🏁。", "畫完後放開手指通關。"]);
    html += '<canvas class="tracecanvas" id="tc"></canvas>';
    html += '<div class="row" style="margin-top:10px"><button class="btn secondary" type="button" id="clearTrace">重畫</button><button class="btn" type="button" id="subTrace">完成提交</button></div>';
    html += '</div>';

    area.innerHTML = html;

    const canvas = document.getElementById("tc");
    const ctx = canvas.getContext("2d");

    function resizeCanvas() {
      canvas.width = canvas.offsetWidth || 600;
      canvas.height = canvas.offsetHeight || 260;
      drawTrack();
    }

    function drawTrack() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.beginPath();
      ctx.lineWidth = 24;
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineCap = "round";
      ctx.moveTo(40, canvas.height / 2);
      ctx.bezierCurveTo(canvas.width / 3, 40, (canvas.width / 3) * 2, canvas.height - 40, canvas.width - 40, canvas.height / 2);
      ctx.stroke();

      ctx.font = "30px sans-serif";
      ctx.fillText("🏎️", 15, canvas.height / 2 + 10);
      ctx.fillText("🏁", canvas.width - 45, canvas.height / 2 + 10);
    }

    setTimeout(resizeCanvas, 50);

    let drawing = false;

    function startDraw(e) {
      drawing = true;
      const rect = canvas.getBoundingClientRect();
      const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineWidth = 8;
      ctx.strokeStyle = "#ff7a00";
      ctx.lineCap = "round";
    }

    function draw(e) {
      if (!drawing) return;
      if (e.touches) e.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
      ctx.lineTo(x, y);
      ctx.stroke();
    }

    function stopDraw() { drawing = false; }

    canvas.addEventListener("mousedown", startDraw);
    canvas.addEventListener("mousemove", draw);
    canvas.addEventListener("mouseup", stopDraw);
    canvas.addEventListener("touchstart", startDraw, { passive: false });
    canvas.addEventListener("touchmove", draw, { passive: false });
    canvas.addEventListener("touchend", stopDraw);

    document.getElementById("clearTrace").addEventListener("click", drawTrack);
    document.getElementById("subTrace").addEventListener("click", () => finish(activityData[0], "完成開車走馬路控筆練習"));
  }

  function gameChinese(area, activityData) {
    let html = '<div class="trace">';
    html += '<div class="status">✏️ 請跟著筆劃描寫中文字：<b>「大」</b></div>';
    html += rules("中文字體小屋", ["用手指跟著提示字進行描線。", "完成描寫後點擊提交。"]);
    html += '<canvas class="tracecanvas" id="cc"></canvas>';
    html += '<div class="row" style="margin-top:10px"><button class="btn secondary" type="button" id="clearC">重寫</button><button class="btn" type="button" id="subC">完成提交</button></div>';
    html += '</div>';

    area.innerHTML = html;

    const canvas = document.getElementById("cc");
    const ctx = canvas.getContext("2d");

    function resize() {
      canvas.width = canvas.offsetWidth || 600;
      canvas.height = canvas.offsetHeight || 260;
      drawFont();
    }

    function drawFont() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.font = "bold 160px sans-serif";
      ctx.fillStyle = "#f1f5f9";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("大", canvas.width / 2, canvas.height / 2);
    }

    setTimeout(resize, 50);

    let drawing = false;

    function startDraw(e) {
      drawing = true;
      const rect = canvas.getBoundingClientRect();
      const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineWidth = 12;
      ctx.strokeStyle = "#3b82f6";
      ctx.lineCap = "round";
    }

    function draw(e) {
      if (!drawing) return;
      if (e.touches) e.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
      ctx.lineTo(x, y);
      ctx.stroke();
    }

    function stopDraw() { drawing = false; }

    canvas.addEventListener("mousedown", startDraw);
    canvas.addEventListener("mousemove", draw);
    canvas.addEventListener("mouseup", stopDraw);
    canvas.addEventListener("touchstart", startDraw, { passive: false });
    canvas.addEventListener("touchmove", draw, { passive: false });
    canvas.addEventListener("touchend", stopDraw);

    document.getElementById("clearC").addEventListener("click", drawFont);
    document.getElementById("subC").addEventListener("click", () => finish(activityData[0], "完成中文字「大」描寫"));
  }

  function gameEnglish(area, activityData) {
    let html = '<div class="trace">';
    html += '<div class="status">✏️ Write the letter: <b>"A"</b></div>';
    html += rules("English Letter Road", ["Follow the outline to write letter A.", "Click complete when finished."]);
    html += '<canvas class="tracecanvas" id="ec"></canvas>';
    html += '<div class="row" style="margin-top:10px"><button class="btn secondary" type="button" id="clearE">Reset</button><button class="btn" type="button" id="subE">Complete</button></div>';
    html += '</div>';

    area.innerHTML = html;

    const canvas = document.getElementById("ec");
    const ctx = canvas.getContext("2d");

    function resize() {
      canvas.width = canvas.offsetWidth || 600;
      canvas.height = canvas.offsetHeight || 260;
      drawFont();
    }

    function drawFont() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.font = "bold 160px sans-serif";
      ctx.fillStyle = "#f1f5f9";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("A", canvas.width / 2, canvas.height / 2);
    }

    setTimeout(resize, 50);

    let drawing = false;

    function startDraw(e) {
      drawing = true;
      const rect = canvas.getBoundingClientRect();
      const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineWidth = 12;
      ctx.strokeStyle = "#10b981";
      ctx.lineCap = "round";
    }

    function draw(e) {
      if (!drawing) return;
      if (e.touches) e.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
      ctx.lineTo(x, y);
      ctx.stroke();
    }

    function stopDraw() { drawing = false; }

    canvas.addEventListener("mousedown", startDraw);
    canvas.addEventListener("mousemove", draw);
    canvas.addEventListener("mouseup", stopDraw);
    canvas.addEventListener("touchstart", startDraw, { passive: false });
    canvas.addEventListener("touchmove", draw, { passive: false });
    canvas.addEventListener("touchend", stopDraw);

    document.getElementById("clearE").addEventListener("click", drawFont);
    document.getElementById("subE").addEventListener("click", () => finish(activityData[0], "完成英文字母 A 描寫"));
  }

  function gameOcean(area, activityData) {
    let found = 0;
    const target = "🐠";
    const items = ["🐙", "🦀", "🐠", "🦑", "🐬", "🐠", "🐚", "🪸", "🐠", "🦈"];

    let html = '<div class="status">🌊 海底總動員：找出所有小熱帶魚 🐠！</div>';
    html += rules("海底找寶物", ["在海底世界中找出全部 3 隻熱帶魚 🐠。"]);
    html += '<div class="choicegrid" id="oceanGrid" style="background:#0284c7;padding:16px;border-radius:20px;grid-template-columns:repeat(5,1fr)"></div>';
    html += '<div class="status">已找到：<span id="ocCount">0</span> / 3</div>';

    area.innerHTML = html;

    const grid = document.getElementById("oceanGrid");

    items.forEach(icon => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = icon;
      btn.style.background = "transparent";
      btn.style.fontSize = "38px";

      btn.addEventListener("click", () => {
        if (btn.dataset.done === "1") return;
        if (icon === target) {
          btn.dataset.done = "1";
          btn.className = "correct";
          btn.textContent = "✅";
          found++;
          document.getElementById("ocCount").textContent = found;
          if (found === 3) setTimeout(() => finish(activityData[0], "找出全部 3 隻熱帶魚"), 400);
        } else {
          btn.className = "wrong";
          setTimeout(() => btn.classList.remove("wrong"), 250);
        }
      });
      grid.appendChild(btn);
    });
  }

  function gameDino(area, activityData) {
    const cardsData = shuffleArray(["🦕", "🦕", "🦖", "🦖", "🐊", "🐊"]);

    let flipped = [];
    let matchedCount = 0;
    let lockBoard = false;

    let html = '<div class="status">🦕 恐龍記憶大配對！</div>';
    html += rules("恐龍配對記憶", ["翻開兩張卡片配對相同的恐龍。"]);
    html += '<div class="memory" id="dinoGrid" style="grid-template-columns:repeat(3,1fr)"></div>';

    area.innerHTML = html;

    const grid = document.getElementById("dinoGrid");

    cardsData.forEach((symbol) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.symbol = symbol;

      btn.addEventListener("click", () => {
        if (lockBoard || flipped.length >= 2 || btn.classList.contains("reveal") || btn.classList.contains("matched")) return;

        btn.classList.add("reveal");
        btn.textContent = symbol;
        flipped.push(btn);

        if (flipped.length === 2) {
          if (flipped[0].dataset.symbol === flipped[1].dataset.symbol) {
            flipped[0].classList.add("matched");
            flipped[1].classList.add("matched");
            flipped = [];
            matchedCount++;
            if (matchedCount === 3) setTimeout(() => finish(activityData[0], "完成 3 對恐龍記憶配對"), 400);
          } else {
            lockBoard = true;
            setTimeout(() => {
              flipped[0].classList.remove("reveal");
              flipped[0].textContent = "";
              flipped[1].classList.remove("reveal");
              flipped[1].textContent = "";
              flipped = [];
              lockBoard = false;
            }, 800);
          }
        }
      });
      grid.appendChild(btn);
    });
  }

function gamePhysical(area, activityData) {
    let steps = activityData[7] || activityData[6] || ["請跟著指示完成居家訓練活動。", "完成後點擊下方按鈕記錄。"];
    if (!Array.isArray(steps)) {
      steps = ["請跟著指示完成居家訓練活動。", "完成後點擊下方按鈕記錄。"];
    }

    let html = '<div class="status">🏠 居家感官／大肌肉訓練任務</div>';
    html += rules(activityData[1], steps);

    html += '<div style="text-align:center;margin:30px 0">';
    html += '<div style="font-size:80px;margin-bottom:10px">' + activityData[3] + '</div>';
    html += '<button class="btn" type="button" id="phyDone" style="font-size:20px;padding:14px 28px">我已完成訓練 💪</button>';
    html += '</div>';

    area.innerHTML = html;

    const phyDoneBtn = document.getElementById("phyDone");
    if (phyDoneBtn) {
      phyDoneBtn.addEventListener("click", () => {
        finish(activityData[0], "家居實體活動完成");
      });
    }
  }

  function showAllGames() {
    let html = '<div class="panel">';
    html += '<div class="row" style="margin-bottom:16px">';
    html += '<h2>🎮 試玩全部 ' + ACTIVITIES.length + ' 個訓練活動</h2>';
    html += '<button class="btn secondary" type="button" id="backHome">← 返回今日任務</button>';
    html += '</div>';

    html += '<div class="cards">';
    ACTIVITIES.forEach((act) => {
      html += '<div class="card">';
      html += '<div style="font-size:38px">' + act[3] + '</div>';
      html += '<h3 style="margin:6px 0">' + act[1] + '</h3>';
      html += '<div class="muted">' + act[2] + '</div>';
      html += '<button class="btn" type="button" data-allplay="' + act[0] + '" style="width:100%;margin-top:10px">開始 ▶</button>';
      html += '</div>';
    });
    html += '</div>';
    html += '</div>';

    content.innerHTML = html;

    const backHomeBtn = document.getElementById("backHome");
    if (backHomeBtn) {
      backHomeBtn.addEventListener("click", childHome);
    }

    content.querySelectorAll("[data-allplay]").forEach(btn => {
      btn.addEventListener("click", () => launch(btn.dataset.allplay));
    });
  }
function therapist() {
    const currentStudentName = (state.student && state.student.name && state.student.name.trim())
      ? state.student.name.trim()
      : "未命名學童";

    if (!state.codeDirectory || typeof state.codeDirectory !== "object") {
      state.codeDirectory = {};
    }
    if (state.accessCode && !state.codeDirectory[state.accessCode]) {
      state.codeDirectory[state.accessCode] = {
        name: currentStudentName,
        updatedAt: new Date().toISOString()
      };
    }

    const activeMappedName = (state.codeDirectory[state.accessCode] && state.codeDirectory[state.accessCode].name)
      || currentStudentName;

    let html = '<div class="panel">';
    html += adminConsoleHtml();
    html += '<h2>👩‍⚕️ 治療師專區 — 個案計劃設定</h2>';
    html += '<p class="muted">選擇目標、為小朋友加減每週訓練活動及調整難度 Level。</p>';

    html += '<div class="two" style="margin-top:16px">';

    html += '<div>';
    html += '<h3>1. 選擇訓練目標 (Goals)</h3>';
    html += '<div style="max-height:300px;overflow:auto;border:1px solid var(--line);border-radius:14px;padding:10px">';
    GOALS.forEach((g, idx) => {
      const checked = state.goalIds.includes(idx) ? "checked" : "";
      html += '<div class="goal"><label><input type="checkbox" class="goal-check" data-gid="' + idx + '" ' + checked + '><b>' + g[0] + ' — ' + g[1] + '</b></label><small>' + g[2] + '</small></div>';
    });
    html += '</div>';
    html += '</div>';

    html += '<div>';
    html += '<h3>2. 本週指派活動 (Target Activities)</h3>';
    html += '<div class="row" style="margin-bottom:8px;gap:8px">';
    html += '  <select id="quickAssignSelect" style="flex:1;padding:8px 10px;border:1px solid var(--line);border-radius:10px">';
    ACTIVITIES.forEach(act => {
      html += '<option value="' + act[0] + '">' + act[3] + ' ' + act[1] + ' (' + act[0] + ')</option>';
    });
    html += '  </select>';
    html += '  <button class="btn secondary" type="button" id="quickAssignBtn" style="min-height:38px;padding:6px 14px">+ 指派</button>';
    html += '</div>';
    html += '<div style="max-height:300px;overflow:auto;border:1px solid var(--line);border-radius:14px;padding:10px">';
    ACTIVITIES.forEach((act) => {
      const isPicked = state.weekActivities.includes(act[0]);
      const checked = isPicked ? "checked" : "";
      const currentLv = state.activityLevels[act[0]] || "Level 1";
      html += '<div class="activity"><div class="row"><label><input type="checkbox" class="act-check" data-aid="' + act[0] + '" ' + checked + '> ' + act[3] + ' <b>' + act[1] + '</b> (' + act[2] + ')</label>';
      html += '<select class="act-level" data-aid="' + act[0] + '" style="padding:4px 8px;border-radius:8px;border:1px solid var(--line)">';
      ["Level 1", "Level 2", "Level 3"].forEach(lv => {
        html += '<option value="' + lv + '"' + (currentLv === lv ? " selected" : "") + '>' + lv + '</option>';
      });
      html += '</select></div></div>';
    });
    html += '</div>';
    html += '</div>';

    html += '</div>';

    html += '<div class="note" style="margin-top:18px">';
    html += '  <div class="row">';
    html += '    <div>';
    html += '      <b>🔑 目前學童登入碼：<span id="currentChildCode" style="font-size:18px;color:var(--p2)">' + state.accessCode + '</span></b>';
    html += '      <span class="pill" style="margin-left:8px">👤 ' + activeMappedName + '</span>';
    html += '      <div class="muted">家長／小朋友輸入此碼即可進入本週訓練任務（目前對應學童：<b>' + activeMappedName + '</b>）</div>';
    html += '    </div>';
    html += '    <button class="btn" type="button" id="genChildCodeBtn">🎲 生成新登入碼</button>';
    html += '  </div>';
    html += '<div class="row" style="margin-top:10px;align-items:flex-start">';
    html += '  <div class="muted" style="flex:1">已產生紀錄（姓名 ↔ 訓練碼）：<br>';
    (state.issuedCodes || []).forEach(code => {
      const mappedName = (state.codeDirectory[code] && state.codeDirectory[code].name)
        || (code === state.accessCode ? currentStudentName : "未標記姓名");
      html += '<span class="pill" style="margin:4px 6px 2px 0;display:inline-flex;align-items:center;gap:6px">';
      html += '<b>' + code + '</b> <span>（' + mappedName + '）</span>';
      if (code !== state.accessCode) {
        html += '<button type="button" class="del-code-btn" data-code="' + code + '" data-name="' + mappedName + '" title="刪除此碼" style="border:0;background:transparent;cursor:pointer;padding:0;font-weight:900;color:var(--p2)">×</button>';
      }
      html += '</span>';
    });
    html += '  </div>';
    html += '  <button class="btn secondary" type="button" id="clearIssuedCodesBtn" style="min-height:36px;padding:6px 12px;font-size:13px">🗑️ 清除歷史碼</button>';
    html += '</div>';
    html += '</div>';

    html += '<div style="margin-top:20px;text-align:right">';
    html += '<button class="btn" type="button" id="saveTherapist">儲存方案設定 💾</button>';
    html += '</div>';
    html += '</div>';

    content.innerHTML = html;
    bindAdminConsole();

    const quickAssignBtn = document.getElementById("quickAssignBtn");
    if (quickAssignBtn) {
      quickAssignBtn.addEventListener("click", () => {
        const selectEl = document.getElementById("quickAssignSelect");
        const aid = selectEl ? selectEl.value : "";
        if (!aid) return;

        if (!state.weekActivities.includes(aid)) {
          state.weekActivities.push(aid);
          if (!state.activityLevels[aid]) state.activityLevels[aid] = "Level 1";
          saveState();
          notify("✅ 已指派新任務");
          therapist();
        } else {
          notify("ℹ️ 此任務已在指派清單中");
        }
      });
    }

    const genBtn = document.getElementById("genChildCodeBtn");
    if (genBtn) {
      genBtn.addEventListener("click", () => {
        const nameInput = document.getElementById("adminStudentName");
        const typedName = (nameInput && nameInput.value.trim())
          ? nameInput.value.trim()
          : ((state.student && state.student.name && state.student.name.trim()) || "未命名學童");

        if (!state.student) state.student = {};
        state.student.name = typedName;

        const newCode = typeof generateChildCode === "function"
          ? generateChildCode()
          : "OT-" + Math.floor(1000 + Math.random() * 9000);

        state.accessCode = newCode;
        if (!Array.isArray(state.issuedCodes)) state.issuedCodes = [];
        if (!state.issuedCodes.includes(newCode)) {
          state.issuedCodes.unshift(newCode);
        }

        state.codeDirectory[newCode] = {
          name: typedName,
          updatedAt: new Date().toISOString()
        };

        saveState();
        notify("✅ 已為「" + typedName + "」生成新登入碼：" + newCode);
        therapist();
      });
    }

    content.querySelectorAll(".del-code-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const targetCode = btn.dataset.code;
        if (!targetCode || targetCode === state.accessCode) return;

        const mappedName = (state.codeDirectory[targetCode] && state.codeDirectory[targetCode].name)
          || btn.dataset.name
          || "未標記姓名";

        const ok = confirm("⚠️ 確定要刪除登入碼「" + targetCode + "（" + mappedName + "）」嗎？\n刪除後此組紀錄將無法復原。");
        if (!ok) return;

        state.issuedCodes = (state.issuedCodes || []).filter(c => c !== targetCode);
        delete state.codeDirectory[targetCode];

        saveState();
        notify("🗑️ 已移除登入碼 " + targetCode + "（" + mappedName + "）");
        therapist();
      });
    });

    const clearCodesBtn = document.getElementById("clearIssuedCodesBtn");
    if (clearCodesBtn) {
      clearCodesBtn.addEventListener("click", () => {
        const historyCodes = (state.issuedCodes || []).filter(c => c !== state.accessCode);
        if (historyCodes.length === 0) {
          notify("ℹ️ 目前沒有可清除的歷史登入碼");
          return;
        }

        const ok = confirm("⚠️ 確定要清除全部 " + historyCodes.length + " 組歷史登入碼紀錄嗎？\n（目前使用中的登入碼 " + state.accessCode + " 會保留）");
        if (!ok) return;

        state.issuedCodes = state.accessCode ? [state.accessCode] : [];
        const keepCurrent = state.accessCode ? state.codeDirectory[state.accessCode] : null;
        state.codeDirectory = {};
        if (state.accessCode && keepCurrent) {
          state.codeDirectory[state.accessCode] = keepCurrent;
        }

        saveState();
        notify("🧹 已清除歷史登入碼紀錄");
        therapist();
      });
    }

    const saveBtn = document.getElementById("saveTherapist");
    if (saveBtn) {
      saveBtn.addEventListener("click", () => {
        const newGoals = [];
        document.querySelectorAll(".goal-check:checked").forEach(cb => {
          const gid = parseInt(cb.dataset.gid, 10);
          if (!Number.isNaN(gid)) newGoals.push(gid);
        });

        const newActs = [];
        document.querySelectorAll(".act-check:checked").forEach(cb => {
          if (cb.dataset.aid) newActs.push(cb.dataset.aid);
        });

        document.querySelectorAll(".act-level").forEach(sel => {
          if (sel.dataset.aid) {
            state.activityLevels[sel.dataset.aid] = sel.value;
          }
        });

        Object.keys(state.done || {}).forEach(aid => {
          if (!newActs.includes(aid)) {
            delete state.done[aid];
          }
        });

        state.goalIds = newGoals;
        state.weekActivities = newActs;

        const nowStudentName = (state.student && state.student.name && state.student.name.trim())
          ? state.student.name.trim()
          : "未命名學童";
        if (state.accessCode) {
          state.codeDirectory[state.accessCode] = {
            name: nowStudentName,
            updatedAt: new Date().toISOString()
          };
        }

        saveState();
        notify("✅ 治療方案已更新！");
      });
      const parentNotesList = Array.isArray(state.parentNotes) ? state.parentNotes : [];
    html += '<div class="note" style="margin-top:18px">';
    html += '  <b>💬 家長留言／觀察紀錄（共 ' + parentNotesList.length + ' 則）</b>';
    if (parentNotesList.length === 0) {
      html += '  <p class="muted" style="margin-top:8px">目前尚無家長留言。</p>';
    } else {
      html += '  <div style="margin-top:10px;max-height:220px;overflow:auto">';
      parentNotesList.forEach(n => {
        const nCode = n.code || "未標記";
        const nName = n.studentName
          || (typeof getStudentNameForCode === "function" ? getStudentNameForCode(nCode) : "未命名學童");
        html += '    <div style="padding:10px;border:1px solid var(--line);border-radius:10px;background:#fff;margin-bottom:8px">';
        html += '      <div class="row" style="justify-content:space-between">';
        html += '        <span class="pill">👤 ' + nName + '（' + nCode + '）</span>';
        html += '        <span class="muted">' + (n.date || "") + '</span>';
        html += '      </div>';
        html += '      <div style="margin-top:6px">' + (n.text || "") + '</div>';
        html += '    </div>';
      });
      html += '  </div>';
    }
    html += '</div>';
    }
  }
 function parent() {
    if (!Array.isArray(state.parentNotes)) {
      state.parentNotes = [];
    }

    const isStaff = typeof isStaffOrAdmin === "function" && isStaffOrAdmin();
    const activeCode = typeof getActiveCodeForRecord === "function"
      ? getActiveCodeForRecord()
      : (state.accessCode || "DEFAULT");
    const currentCode = String(activeCode || "").trim().toUpperCase();
    const studentName = typeof getStudentNameForCode === "function"
      ? getStudentNameForCode(currentCode)
      : ((state.student && state.student.name) || "未命名學童");

    const visibleNotes = isStaff
      ? state.parentNotes
      : state.parentNotes.filter(n => {
          if (!n || !n.code) return false;
          return String(n.code).trim().toUpperCase() === currentCode;
        });

    let html = '<div class="panel">';
    html += '<div class="row" style="align-items:center;justify-content:space-between">';
    html += '  <h2 style="margin:0">🏡 家長專區 — 居家訓練指導</h2>';
    html += '  <span class="pill">👤 ' + studentName + '（' + currentCode + '）</span>';
    html += '</div>';
    html += '<p class="muted">檢視治療師建議的居家日常訓練項目，並可留言給治療師。</p>';

    html += '<div class="cards" style="margin-top:16px">';
    HOME_ACTIVITIES.forEach(act => {
      html += '<div class="card">';
      html += '<div style="font-size:36px">' + act[3] + '</div>';
      html += '<h3 style="margin:6px 0">' + act[1] + '</h3>';
      html += '<div class="muted">' + act[2] + '</div>';
      html += '<p style="font-size:13px;margin-top:8px">' + act[4] + '</p>';
      html += '<button class="btn secondary" type="button" data-play="' + act[0] + '" style="width:100%;margin-top:8px">查看細節 / 開始 ▶</button>';
      html += '</div>';
    });
    html += '</div>';

    html += '<div style="margin-top:20px">';
    html += '<h3>📝 家長留言／觀察紀錄</h3>';
    html += '<div class="row" style="margin-bottom:8px;gap:8px;align-items:center">';
    html += '  <span class="muted">留言身分：</span>';
    html += '  <select id="parentRoleSelect" style="padding:6px 10px;border:1px solid var(--line);border-radius:10px">';
    html += '    <option value="家長">家長</option>';
    html += '    <option value="爸爸">爸爸</option>';
    html += '    <option value="媽媽">媽媽</option>';
    html += '    <option value="照顧者">照顧者</option>';
    html += '  </select>';
    html += '  <span class="pill">學童：' + studentName + '（' + currentCode + '）</span>';
    html += '</div>';
    html += '<textarea id="parentNoteInput" style="width:100%;height:80px;border:1px solid var(--line);border-radius:14px;padding:10px;margin-bottom:8px" placeholder="寫下小朋友在家訓練時的情況或疑問..."></textarea>';
    html += '<button class="btn" type="button" id="saveParentNote">提交留言</button>';

    if (visibleNotes.length > 0) {
      html += '<div style="margin-top:16px">';
      visibleNotes.forEach(n => {
        const nCode = String(n.code || currentCode).trim().toUpperCase();
        const nName = n.studentName
          || (typeof getStudentNameForCode === "function" ? getStudentNameForCode(nCode) : studentName);
        const senderRole = n.senderRole || "家長";

        html += '<div class="note" style="margin-bottom:8px">';
        html += '  <div class="row" style="justify-content:space-between;align-items:center;margin-bottom:6px">';
        html += '    <span class="pill">👤 ' + nName + '（' + nCode + '）— ' + senderRole + '</span>';
        html += '    <span class="muted" style="font-size:12px">🕒 ' + (n.date || "") + '</span>';
        html += '  </div>';
        html += '  <div style="white-space:pre-wrap">' + (n.text || "") + '</div>';
        html += '</div>';
      });
      html += '</div>';
    }
    html += '</div>';

    html += '</div>';

    content.innerHTML = html;

    content.querySelectorAll("[data-play]").forEach(btn => {
      btn.addEventListener("click", () => launch(btn.dataset.play));
    });

    const saveNoteBtn = document.getElementById("saveParentNote");
    if (saveNoteBtn) {
      saveNoteBtn.addEventListener("click", () => {
        const inputEl = document.getElementById("parentNoteInput");
        const roleEl = document.getElementById("parentRoleSelect");
        const val = inputEl ? inputEl.value.trim() : "";
        const roleVal = roleEl ? roleEl.value : "家長";

        if (val) {
          state.parentNotes.unshift({
            date: new Date().toLocaleString("zh-HK", { hour12: false }),
            code: currentCode,
            studentName: studentName,
            senderRole: roleVal,
            text: val
          });
          saveState();
          notify("✅ 留言已提交！");
          parent();
        }
      });
    }
  }
  function adminConsoleHtml() {
    if (!state.adminUnlocked) return "";
    return (
      '<div class="note" style="margin-bottom:18px;background:#fff7ed;border:2px solid var(--p)">' +
        '<div class="row">' +
          '<div><b>🛠️ 管理員總控台（Admin）</b><div class="muted">目前學童訓練碼：<b>' + state.accessCode + '</b></div></div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
            '<button class="btn secondary" type="button" id="adminResetDone">重設本週已完成</button>' +
            '<button class="btn secondary" type="button" id="adminClearRecords">清空訓練紀錄</button>' +
            '<button class="btn secondary" type="button" id="adminLockBtn">登出 Admin</button>' +
          '</div>' +
        '</div>' +
        '<div class="two" style="margin-top:12px">' +
          '<div><label class="muted">學童姓名</label><input id="admStudentName" value="' + state.student.name + '" style="width:100%;padding:8px 10px;border:1px solid var(--line);border-radius:10px;margin-top:4px"></div>' +
          '<div><label class="muted">學童訓練碼（Access Code）</label><input id="admAccessCode" value="' + state.accessCode + '" style="width:100%;padding:8px 10px;border:1px solid var(--line);border-radius:10px;margin-top:4px"></div>' +
        '</div>' +
        '<div style="margin-top:10px;text-align:right">' +
          '<button class="btn" type="button" id="adminSaveMeta">套用學童與訓練碼設定</button>' +
        '</div>' +
      '</div>'
    );
  }

function bindAdminConsole() {
    if (!state.adminUnlocked) return;
    const resetDoneBtn = document.getElementById("adminResetDone");
    if (resetDoneBtn) {
      resetDoneBtn.addEventListener("click", () => {
        state.done = {};
        if (state.doneByCode && typeof state.doneByCode === "object") {
          const codeKey = typeof getActiveCodeForRecord === "function"
            ? getActiveCodeForRecord()
            : (state.accessCode || "DEFAULT");
          state.doneByCode[codeKey] = {};
        }
        saveState();
        notify("🔄 已重設所有遊戲完成狀態");
      });
    }
    const clearRecBtn = document.getElementById("adminClearRecords");
    if (clearRecBtn) {
      clearRecBtn.addEventListener("click", () => {
        if (!confirm("⚠️ 確定要清空訓練紀錄與留言嗎？")) return;
        state.records = [];
        state.parentNotes = [];
        saveState();
        notify("🗑️ 已清空訓練紀錄與留言");
        render();
      });
    }
    const lockBtn = document.getElementById("adminLockBtn");
    if (lockBtn) {
      lockBtn.addEventListener("click", () => {
        state.adminUnlocked = false;
        saveState();
        notify("🔒 已登出 Admin");
        render();
      });
    }
    const saveMetaBtn = document.getElementById("adminSaveMeta");
    if (saveMetaBtn) {
      saveMetaBtn.addEventListener("click", () => {
        const nameEl = document.getElementById("admStudentName");
        const codeEl = document.getElementById("admAccessCode");
        const nameVal = nameEl ? nameEl.value.trim() : "";
        const codeVal = codeEl ? codeEl.value.trim().toUpperCase() : "";

        if (!state.student || typeof state.student !== "object") {
          state.student = {};
        }
        if (nameVal) state.student.name = nameVal;
        if (codeVal) {
          state.accessCode = codeVal;
          if (!Array.isArray(state.issuedCodes)) state.issuedCodes = [];
          if (!state.issuedCodes.includes(codeVal)) state.issuedCodes.unshift(codeVal);
        }
        if (state.accessCode) {
          if (!state.codeDirectory || typeof state.codeDirectory !== "object") {
            state.codeDirectory = {};
          }
          state.codeDirectory[state.accessCode] = {
            name: (state.student && state.student.name) || "未命名學童",
            updatedAt: new Date().toISOString()
          };
        }

        saveState();
        notify("✅ 已更新學童名稱與訓練碼");
        render();
      });
    }
  }

  function records() {
    const isStaff = typeof isStaffOrAdmin === "function" && isStaffOrAdmin();
    const activeCode = typeof getActiveCodeForRecord === "function"
      ? getActiveCodeForRecord()
      : (state.accessCode || "DEFAULT");
    const studentName = typeof getStudentNameForCode === "function"
      ? getStudentNameForCode(activeCode)
      : ((state.student && state.student.name) || "未命名學童");

    const visibleRecords = typeof getVisibleRecords === "function"
      ? getVisibleRecords()
      : (state.records || []).filter(r => r && r.code === activeCode);

    let html = '<div class="panel">';
    if (isStaff) {
      html += adminConsoleHtml();
    }

    html += '<div class="row" style="align-items:center;justify-content:space-between">';
    html += '  <h2 style="margin:0">📊 訓練紀錄與進度</h2>';
    html += '  <span class="pill">👤 ' + studentName + '（' + activeCode + '）</span>';
    html += '</div>';

    if (visibleRecords.length === 0) {
      html += '<p class="muted" style="margin-top:16px">目前尚無訓練紀錄，快去完成第一個遊戲吧！</p>';
    } else {
      html += '<table class="table" style="margin-top:16px">';
      html += '<thead><tr>';
      html += '<th>日期</th>';
      if (isStaff) {
        html += '<th>學童 / 訓練碼</th>';
      }
      html += '<th>訓練活動</th><th>訓練目標</th><th>詳細</th>';
      html += '</tr></thead>';
      html += '<tbody>';
      visibleRecords.forEach(r => {
        const rowCode = r.code || "未標記";
        const rowName = r.studentName || (typeof getStudentNameForCode === "function" ? getStudentNameForCode(rowCode) : "未命名學童");
        html += '<tr>';
        html += '<td>' + r.date + '</td>';
        if (isStaff) {
          html += '<td><b>' + rowName + '</b> <span class="muted">(' + rowCode + ')</span></td>';
        }
        html += '<td><b>' + r.activity + '</b></td>';
        html += '<td><span class="pill">' + r.goal + '</span></td>';
        html += '<td>' + r.detail + '</td>';
        html += '</tr>';
      });
      html += '</tbody>';
      html += '</table>';
    }

    html += '</div>';
    content.innerHTML = html;
    if (isStaff) {
      bindAdminConsole();
    }
  }
  render();
})();
