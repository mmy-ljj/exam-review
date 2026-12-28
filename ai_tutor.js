/**
 * 期末复习通用免费 AI 智能体助教（支持自动抓取当前题目 + 3 种免费接口一键切换）
 */
(function () {
  const CFG_KEY = "exam_ai_tutor_cfg_v1";
  const PRESETS = {
    free: {
      name: "免Key免费AI (Pollinations)",
      url: "https://text.pollinations.ai/openai",
      model: "openai",
      key: ""
    },
    ollama: {
      name: "本机免费 Ollama",
      url: "http://127.0.0.1:11434/v1/chat/completions",
      model: "qwen2.5:7b",
      key: ""
    },
    siliconflow: {
      name: "硅基流动免费模型 (需免费Key)",
      url: "https://api.siliconflow.cn/v1/chat/completions",
      model: "Qwen/Qwen2.5-7B-Instruct",
      key: ""
    }
  };

  let cfg = JSON.parse(localStorage.getItem(CFG_KEY) || "null") || {
    provider: "free",
    url: PRESETS.free.url,
    model: PRESETS.free.model,
    key: ""
  };
  let history = [];
  let isSending = false;

  // 注入样式
  const style = document.createElement("style");
  style.textContent = `
    #aiFab {
      position: fixed; right: 24px; bottom: 24px; z-index: 999;
      background: linear-gradient(135deg, #2563eb, #7c3aed); color: #fff;
      border: none; border-radius: 999px; padding: 12px 18px; font-size: 14px; font-weight: 700;
      cursor: pointer; box-shadow: 0 8px 24px rgba(37, 99, 235, 0.35);
      display: flex; align-items: center; gap: 6px; transition: transform .15s ease;
    }
    #aiFab:hover { transform: translateY(-2px); }
    #aiDrawer {
      position: fixed; right: 20px; bottom: 80px; z-index: 1000;
      width: 390px; max-width: calc(100vw - 32px); height: 560px; max-height: calc(100vh - 110px);
      background: var(--surface, #fff); color: var(--text, #0f172a);
      border: 1px solid var(--border, #e2e8f0); border-radius: 16px;
      box-shadow: 0 16px 48px rgba(15, 23, 42, 0.22);
      display: flex; flex-direction: column; overflow: hidden;
    }
    #aiDrawer.hidden { display: none !important; }
    .ai-hdr {
      padding: 12px 14px; border-bottom: 1px solid var(--border, #e2e8f0);
      display: flex; justify-content: space-between; align-items: center;
      background: var(--surface-2, #f8fafc); font-weight: 700; font-size: 14px;
    }
    .ai-cfg {
      padding: 10px 12px; border-bottom: 1px solid var(--border, #e2e8f0);
      background: var(--surface-2, #f8fafc); font-size: 12px; display: flex; flex-direction: column; gap: 6px;
    }
    .ai-cfg.hidden { display: none; }
    .ai-quick {
      padding: 8px 12px; border-bottom: 1px solid var(--border, #e2e8f0);
      display: flex; flex-wrap: wrap; gap: 6px;
    }
    .ai-qbtn {
      font-size: 11.5px; padding: 4px 9px; border-radius: 999px; cursor: pointer;
      border: 1px solid var(--border, #e2e8f0); background: var(--surface-2, #f8fafc); color: var(--text, #0f172a);
    }
    .ai-qbtn:hover { border-color: var(--primary, #2563eb); color: var(--primary, #2563eb); }
    .ai-msgs {
      flex: 1; overflow-y: auto; padding: 12px; display: flex; flex-direction: column; gap: 10px;
      font-size: 13.5px; line-height: 1.6;
    }
    .ai-msg { padding: 10px 12px; border-radius: 12px; max-width: 92%; white-space: pre-wrap; word-break: break-word; }
    .ai-msg.user { align-self: flex-end; background: var(--primary, #2563eb); color: #fff; }
    .ai-msg.bot { align-self: flex-start; background: var(--surface-2, #f1f5f9); border: 1px solid var(--border, #e2e8f0); }
    .ai-inp-bar {
      padding: 10px; border-top: 1px solid var(--border, #e2e8f0); display: flex; gap: 8px;
      background: var(--surface, #fff);
    }
    .ai-inp-bar input {
      flex: 1; padding: 8px 10px; border-radius: 9px; border: 1px solid var(--border, #e2e8f0);
      background: var(--surface-2, #f8fafc); color: var(--text, #0f172a); font-size: 13px; outline: none;
    }
  `;
  document.head.appendChild(style);

  // 注入悬浮按钮和抽屉
  const fab = document.createElement("button");
  fab.id = "aiFab";
  fab.innerHTML = "🤖 免费 AI 助教";
  document.body.appendChild(fab);

  const drawer = document.createElement("div");
  drawer.id = "aiDrawer";
  drawer.className = "hidden";
  drawer.innerHTML = `
    <div class="ai-hdr">
      <span>🤖 免费 AI 复习助教</span>
      <div style="display:flex;gap:6px;">
        <button class="ai-qbtn" id="aiCfgToggle">⚙ 切换引擎</button>
        <button class="ai-qbtn" id="aiClearBtn">清空</button>
        <button class="ai-qbtn" id="aiCloseBtn">✕</button>
      </div>
    </div>
    <div class="ai-cfg hidden" id="aiCfgBox">
      <select id="aiProvider">
        <option value="free">免Key免费AI (Pollinations，开箱即用)</option>
        <option value="ollama">本机免费 Ollama (localhost:11434)</option>
        <option value="siliconflow">硅基流动免费模型 / 自定义 OpenAI 接口</option>
      </select>
      <input type="text" id="aiUrl" placeholder="API 地址 (OpenAI 兼容)" />
      <input type="text" id="aiModel" placeholder="模型名称" />
      <input type="password" id="aiKey" placeholder="API Key（免Key免费AI与Ollama可留空）" />
      <button class="btn primary" style="justify-content:center;padding:5px;" id="aiSaveCfg">保存配置</button>
    </div>
    <div class="ai-quick">
      <button class="ai-qbtn" data-p="请用最通俗的大白话给我讲透当前这道题的考点，不要堆砌术语。">💡 大白话讲这题</button>
      <button class="ai-qbtn" data-p="请逐一分析当前这道题为什么正确答案对、其他干扰选项为什么错？">❌ 拆解干扰项</button>
      <button class="ai-qbtn" data-p="请帮我给当前这道题的考点编一个好记的顺口溜或记忆口诀。">🧠 编记忆口诀</button>
      <button class="ai-qbtn" data-p="请围绕当前这道题的考点，再给我出1道期末高频变式题（附答案和解析）。">📝 出道同类题</button>
    </div>
    <div class="ai-msgs" id="aiMsgs">
      <div class="ai-msg bot">你好！我是你的免费 AI 复习助教。\n我会自动读取你当前正在看的题目，点击上方快捷按钮或直接输入问题就能随时问我！</div>
    </div>
    <div class="ai-inp-bar">
      <input type="text" id="aiInput" placeholder="针对当前题目或任意知识点提问..." />
      <button class="btn primary" id="aiSendBtn">发送</button>
    </div>
  `;
  document.body.appendChild(drawer);

  // 抓取当前页面正在显示的题目上下文
  function getCurrentContext() {
    const qEl = document.querySelector("#mainCard .q-text, #examMainCard .q-text");
    const opts = [...document.querySelectorAll("#mainCard .opt-btn, #examMainCard .opt-btn")].map(b => b.innerText.replace(/\s+/g, " ").trim());
    const expEl = document.querySelector("#mainCard .exp-box, #examMainCard .exp-box");
    const title = document.title || "期末复习";
    if (!qEl) return `当前学科：${title}（用户当前不在具体题目页，请直接回答其学习问题）。`;
    return [
      `当前学科：${title}`,
      `当前题目：${qEl.innerText.trim()}`,
      opts.length ? `选项：\n${opts.join("\n")}` : "",
      expEl ? `参考答案与解析：${expEl.innerText.trim()}` : ""
    ].filter(Boolean).join("\n");
  }

  function appendMsg(role, text) {
    const box = document.getElementById("aiMsgs");
    const div = document.createElement("div");
    div.className = `ai-msg ${role}`;
    div.textContent = text;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
    return div;
  }

  async function sendQuestion(text) {
    if (!text.trim() || isSending) return;
    isSending = true;
    appendMsg("user", text);
    const botDiv = appendMsg("bot", "正在思考中...");
    document.getElementById("aiInput").value = "";

    const sysPrompt = "你是一位亲切、专业的大学期末复习辅导老师，擅长用通俗易懂的大白话、清晰的分点步骤和记忆口诀帮助学生快速理解题目。请使用简体中文回答。\n\n" + getCurrentContext();
    history.push({ role: "user", content: text });
    const recent = history.slice(-6);

    try {
      const headers = { "Content-Type": "application/json" };
      if (cfg.key) headers["Authorization"] = `Bearer ${cfg.key}`;
      const res = await fetch(cfg.url, {
        method: "POST",
        headers,
        body: JSON.stringify({
          model: cfg.model || "openai",
          messages: [{ role: "system", content: sysPrompt }, ...recent],
          temperature: 0.6
        })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const reply = data?.choices?.[0]?.message?.content || "未收到有效回复，请重试。";
      botDiv.textContent = reply.trim();
      history.push({ role: "assistant", content: reply.trim() });
    } catch (err) {
      botDiv.textContent = `请求失败（${err.message}）。\n排查建议：\n1. 若用免Key免费AI，请确认网络畅通或稍后重试；\n2. 可点右上角「⚙ 切换引擎」改用本机 Ollama（需先运行 ollama pull qwen2.5:7b）或填入硅基流动等免费 API Key。`;
    } finally {
      isSending = false;
      const box = document.getElementById("aiMsgs");
      box.scrollTop = box.scrollHeight;
    }
  }

  // 事件绑定
  fab.onclick = () => drawer.classList.toggle("hidden");
  document.getElementById("aiCloseBtn").onclick = () => drawer.classList.add("hidden");
  document.getElementById("aiCfgToggle").onclick = () => document.getElementById("aiCfgBox").classList.toggle("hidden");
  document.getElementById("aiClearBtn").onclick = () => {
    history = [];
    document.getElementById("aiMsgs").innerHTML = `<div class="ai-msg bot">对话已清空，随时针对当前题目提问吧！</div>`;
  };

  const sel = document.getElementById("aiProvider");
  const urlInp = document.getElementById("aiUrl");
  const modelInp = document.getElementById("aiModel");
  const keyInp = document.getElementById("aiKey");
  sel.value = cfg.provider || "free";
  urlInp.value = cfg.url || "";
  modelInp.value = cfg.model || "";
  keyInp.value = cfg.key || "";

  sel.onchange = () => {
    const p = PRESETS[sel.value];
    if (p) { urlInp.value = p.url; modelInp.value = p.model; }
  };
  document.getElementById("aiSaveCfg").onclick = () => {
    cfg = { provider: sel.value, url: urlInp.value.trim(), model: modelInp.value.trim(), key: keyInp.value.trim() };
    localStorage.setItem(CFG_KEY, JSON.stringify(cfg));
    document.getElementById("aiCfgBox").classList.add("hidden");
    appendMsg("bot", `已切换并保存 AI 引擎：${cfg.model}`);
  };

  document.querySelectorAll("#aiDrawer .ai-quick .ai-qbtn").forEach(btn => {
    btn.onclick = () => sendQuestion(btn.dataset.p);
  });
  document.getElementById("aiSendBtn").onclick = () => sendQuestion(document.getElementById("aiInput").value);
  document.getElementById("aiInput").addEventListener("keydown", e => {
    if (e.key === "Enter") sendQuestion(e.target.value);
  });
})();
