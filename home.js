/* Zeus 官网首页交互：中英双语切换、浅深主题、60fps 双层失重粒子场、能力尺、iOS 实机切换与下载弹窗 */
(() => {
  const html = document.documentElement;

  const PROVIDERS = [
    { zh: 'Codex', en: 'Codex', file: 'openai-compact.svg', mono: true },
    { zh: 'Antigravity', en: 'Antigravity', file: 'antigravity.svg', mono: false },
    { zh: 'GitHub Copilot', en: 'GitHub Copilot', file: 'copilot.svg', mono: true },
    { zh: 'Grok Build', en: 'Grok Build', file: 'grok.svg', mono: true },
    { zh: 'Gemini CLI', en: 'Gemini CLI', file: 'gemini-color.svg', mono: false },
    { zh: 'DeepSeek', en: 'DeepSeek', file: 'deepseek-color.svg', mono: false },
    { zh: '阿里云百炼', en: 'Alibaba Bailian', file: 'bailian-color.svg', mono: false },
    { zh: '火山方舟', en: 'Volcengine Ark', file: 'volcengine-color.svg', mono: false },
    { zh: '腾讯云', en: 'Tencent Cloud', file: 'tencentcloud-color.svg', mono: false },
    { zh: 'Kimi', en: 'Kimi', file: 'kimi-color.svg', mono: false },
    { zh: 'Qwen Code', en: 'Qwen Code', file: 'qwen-color.svg', mono: false },
    { zh: 'MiniMax', en: 'MiniMax', file: 'minimax-color.svg', mono: false },
    { zh: 'Ollama', en: 'Ollama', file: 'ollama.svg', mono: true },
    { zh: 'LM Studio', en: 'LM Studio', file: 'lmstudio.svg', mono: true },
    { zh: 'OpenCode', en: 'OpenCode', file: 'opencode.svg', mono: true },
    { zh: 'Cursor CLI', en: 'Cursor CLI', file: 'cursor.svg', mono: true },
  ];

  const I18N = {
    zh: {
      pageTitle: 'Zeus — 并行运行你的所有 Coding Agent',
      nav: ['工作流', '核心能力', 'iOS 随行', '常见问题'],
      navDl: '下载 Zeus',
      eyebrow: '本地多 Agent 开发环境',
      heroH1: ['并行运行你的', '所有 Coding Agent。'],
      heroSub: '自带 Codex、Antigravity、GitHub Copilot、Grok 与 20+ 模型订阅，每个会话独立 Git 工作树。原生集成数据库、脱敏密钥、浏览器批注与项目 Wiki。',
      heroCta: '下载 Zeus',
      heroSec: '了解工作流 ↓',
      heroOs: 'macOS 13+ (Apple Silicon) · Windows 10/11（无需 WSL）· iOS 17+',
      marqueeLabel: '自带订阅 · 20+ 模型与运行时自由切换',
      ex1Tag: '01 · 并行开发',
      ex1H2: ['多 Agent 并行，', '独立 Git 工作树。'],
      ex1P: '从 GitHub Issue 或 Jira 直接起任务；每个会话自动创建独立 Git Worktree，多仓库同时推进互不冲突。同屏编辑源码、逐行审阅 Diff、切分支并运行自定义命令与多标签终端。',
      ex1Meta: ['多仓库独立 Git Worktree', 'GitHub Issue / Jira 直接起任务', '源码编辑 · 逐行 Diff · 多标签终端'],
      ex2Tag: '02 · 内置浏览器',
      ex2H3: ['给 Agent 一双', '看得见页面的眼睛。'],
      ex2P: '在内置浏览器框选元素写批注，定位与截图自动带入输入框，确认后再发。支持外文网页原位对照翻译，也可在明确授权下驱动浏览器或本机窗口联调。',
      ex2Meta: ['元素批注', '双语对照翻译', '授权窗口操控'],
      ex3Tag: '03 · 工程底座',
      ex3H3: ['不止写代码：', '数据库、密钥与 Wiki。'],
      ex3P: '原生支持 6 大数据库工作台与写操作审批；全局和项目密钥本机临时注入并自动脱敏；关键会话起草待审多仓 Wiki，源码直跳行号，记忆规则跨模型共享。',
      ex3Meta: ['6 引擎数据库', '本机密钥脱敏', '多仓项目 Wiki'],
      specHeading: '原生内置，无需拼装。',
      specs: [
        {
          label: '20+ 模型自带订阅',
          shortcut: 'Models',
          title: '复用已有的模型订阅与本地运行时',
          desc: '原生接入 Codex、Google Antigravity、GitHub Copilot、Grok Build、Gemini CLI、DeepSeek、阿里云百炼、火山方舟、腾讯云、Kimi、Qwen、Ollama 与 LM Studio。同一项目随时换引擎，上下文和项目记忆自动延续。',
          facts: '无需二次付费 · 跨引擎延续上下文 · 个人与项目记忆全局共享',
        },
        {
          label: '6 引擎数据库',
          shortcut: '⌥9',
          title: '内置原生数据库工作台与变更审批',
          desc: '直接连接 PostgreSQL、MySQL、SQLite、ClickHouse、Redis 与 MongoDB，支持 SQL 编辑、结果集浏览、表结构查看与数据导入；涉及写库操作走人工审批并留存审计记录。',
          facts: 'PostgreSQL · MySQL · SQLite · ClickHouse · Redis · MongoDB',
        },
        {
          label: '密钥临时注入',
          shortcut: '⌥6',
          title: '全局与项目环境同窗管理，输出自动脱敏',
          desc: '敏感密钥只保存在你自己的设备里。执行命令时由 Zeus 在本机临时注入环境变量，并对终端输出自动脱敏；网页登录经域名校验、由你确认后再代填。',
          facts: '全局配置置顶 · 本机临时注入 · 终端脱敏输出 · 域名校验代填',
        },
        {
          label: '多仓项目 Wiki',
          shortcut: '⌥5',
          title: '从关键会话起草待审文档，源码直跳行号',
          desc: '多仓库项目共用一套统一 Wiki。重要会话后台整理为待审预览，经你微调确认后入库；支持文档双链、源码路径直跳对应行号与阅读时一键追问。',
          facts: '先审后写 · 双向链接 · 源码路径直跳行号 · 读时一键追问',
        },
        {
          label: '网页批注与操控',
          shortcut: 'Web',
          title: '内置浏览器元素批注、对照翻译与授权联调',
          desc: '直接在页面上框选按钮或区域写修改说明，截图与元素定位自动进入输入框，确认后再发；支持外文页面双语对照翻译，并可在授权范围内驱动浏览器或桌面窗口验证。',
          facts: '可视化元素批注 · 原位双语翻译 · 授权浏览器与桌面操控',
        },
        {
          label: '自动化与扩展',
          shortcut: '⌥7 / ⌥8',
          title: '多标签终端、定时自动化、Skills 与 MCP',
          desc: '支持自定义项目命令、按时间或事件触发自动化会话、语音输入与 Tab 续写，并兼容从本地或 Git 仓库安装 Skills、插件与 MCP 服务器。',
          facts: '多标签终端 · 定时自动化 · 语音输入 · Tab 续写 · Skills / MCP',
        },
      ],
      iosBadge: 'ZEUS 随行 · 局域网与 TAILSCALE 点对点直连',
      iosH2: '在 iPhone 上随时接管本机 Agent。',
      iosSub: '点对点直连本机 Mac，不经过第三方中转服务器。',
      iosSteps: [
        {
          tab: '概览与待审批',
          title: 'Mac 状态与待审批，一眼看清',
          desc: '待处理的权限确认、正在运行的会话和最近任务按状态归类，点进去就能处理。',
          img: 'assets/ios/zh-01-overview.png',
          alt: 'Zeus iOS 概览：已连接 MacBook Pro、待审批与最近任务',
        },
        {
          tab: '实时会话与决策',
          title: '看清思考摘要，远程下达下一步',
          desc: '同步查看 Agent 的思考过程与问答选项，在手机上直接回复决策或发新指令，本机桌面端立刻接着执行。',
          img: 'assets/ios/zh-02-conversation.png',
          alt: 'Zeus iOS 实时会话：思考摘要、问答决策与续聊',
        },
        {
          tab: '逐行审阅 Diff',
          title: '每一行改动，在手机直接核对',
          desc: '查看本轮修改了哪些文件、增删了哪些代码以及每一步执行轨迹，确认无误再放行。',
          img: 'assets/ios/zh-03-diff.png',
          alt: 'Zeus iOS 过程与差异：逐行文件 Diff 与执行步骤',
        },
      ],
      localH2: ['跑在你自己的', '机器上。'],
      localP: '代码仓库、数据库连接与凭据始终留在本地磁盘。内置定时自动化、语音输入、Tab 续写，兼容 Skills、插件与 MCP。',
      faqs: [
        {
          q: 'Zeus 支持哪些模型和 Agent 运行时？',
          a: '支持 Codex、Google Antigravity、GitHub Copilot、Grok Build、Gemini CLI、DeepSeek、阿里云百炼、火山方舟、腾讯云、Kimi、Qwen Code、MiniMax、Ollama、LM Studio、OpenCode、Cursor CLI 等 20 余种接入。直接复用你已有的订阅或 API Key，无需二次付费。',
        },
        {
          q: '代码、数据库凭据和环境变量会上传吗？',
          a: '不会。Zeus 在你自己的机器上运行，代码仓库、数据库连接与密钥只保存在本地磁盘。敏感变量仅在执行命令时本机临时注入，并对终端输出自动脱敏。',
        },
        {
          q: 'Git 工作树隔离怎么工作？',
          a: '新建会话或从 GitHub Issue / Jira 拉起任务时，可按项目中的每个仓库分别选择来源分支并创建独立 Git Worktree，多个 Agent 并行改动互不冲突，完成后同屏审阅 Diff 并合并。',
        },
        {
          q: 'iPhone 端如何连接到电脑上的 Zeus？',
          a: '在 Mac 端「设置 → 运行时 → 移动设备」开启配对后，通过局域网或 Tailscale 点对点直连本机，不经过第三方中转服务器。',
        },
        {
          q: '支持哪些操作系统？',
          a: 'macOS 13 及以上（Apple Silicon）、Windows 10 22H2 / Windows 11（x64 与 ARM64，原生运行无需 WSL），以及 iOS 17 及以上。',
        },
      ],
      finH2: '下载 Zeus。',
      finP: '支持 macOS 13+（Apple Silicon）、Windows 10/11（x64 / ARM64，无需 WSL）与 iOS 17+。',
      finCta: '选择安装包',
      finTop: '返回顶部 ↑',
      footerLinks: ['工作流', '核心能力', 'iOS 随行', '安装帮助', '隐私政策', '技术支持'],
      dlTitle: '下载 Zeus',
      dlIntro: '选择操作系统与架构，获取对应的桌面安装包。',
      dlMacSub: 'macOS 13 及以上版本',
      dlMacBtn: '下载 macOS 安装包 (.dmg)',
      dlWinSub: 'Windows 10 22H2 / Windows 11，无需 WSL',
      dlWinArchLabel: '系统架构',
      dlWinBtnX64: '下载 Windows x64 安装包 (.exe)',
      dlWinBtnArm64: '下载 Windows ARM64 安装包 (.exe)',
      dlHelpTitle: '如何选择和安装？',
      dlHelpBody: [
        'macOS：Apple 芯片（M 系列）使用 DMG 安装包，打开后将 Zeus 拖入「应用程序」。',
        'Windows：在「设置 → 系统 → 关于」查看系统类型，Intel / AMD 选 x64，ARM 选 ARM64。升级前请先退出旧版 Zeus。',
      ],
    },
    en: {
      pageTitle: 'Zeus — Run all your coding agents in parallel',
      nav: ['Workflow', 'Capabilities', 'iOS', 'FAQ'],
      navDl: 'Download',
      eyebrow: 'Local Multi-Agent Dev Environment',
      heroH1: ['Run all your coding', 'agents in parallel.'],
      heroSub: 'Bring your Codex, Antigravity, GitHub Copilot, Grok, and 20+ model subscriptions. Isolated Git worktrees, built-in databases, redacted secrets, browser annotations, and project Wiki—all local.',
      heroCta: 'Download Zeus',
      heroSec: 'See how it works ↓',
      heroOs: 'macOS 13+ (Apple Silicon) · Windows 10/11 (Native, no WSL) · iOS 17+',
      marqueeLabel: 'Bring your own subscriptions · Switch across 20+ models & runtimes',
      ex1Tag: '01 · Parallel Worktrees',
      ex1H2: ['Parallel agents,', 'isolated Git worktrees.'],
      ex1P: 'Pull tasks straight from GitHub Issues or Jira. Every session spins up its own Git worktree across multi-repo projects—edit source, inspect line-by-line diffs, switch branches, and run terminals in one workspace.',
      ex1Meta: ['Per-session Git worktrees', 'GitHub Issue & Jira task handoff', 'Source editor · Diffs · Multi-tab terminal'],
      ex2Tag: '02 · Built-in Browser',
      ex2H3: ['Let your agents see', 'the page you mean.'],
      ex2P: 'Highlight any element inside the built-in browser to attach its selector and screenshot to your composer before sending. Translate docs inline, or authorize agents to drive browser and desktop windows.',
      ex2Meta: ['Visual annotations', 'Inline translation', 'Authorized UI control'],
      ex3Tag: '03 · Engineering Core',
      ex3H3: ['Beyond code:', 'databases, secrets & Wiki.'],
      ex3P: 'Query and approve writes across 6 native database engines. Inject environment secrets locally with automatic redaction. Draft reviewable multi-repo Wikis with source-line jump links and shared cross-engine memory.',
      ex3Meta: ['6 database engines', 'Redacted local secrets', 'Multi-repo project Wiki'],
      specHeading: 'Built in, not bolted on.',
      specs: [
        {
          label: '20+ Models · BYO Keys',
          shortcut: 'Models',
          title: 'Reuse the subscriptions and local runtimes you already have',
          desc: 'Connect Codex, Google Antigravity, GitHub Copilot, Grok Build, Gemini CLI, DeepSeek, Alibaba Bailian, Volcengine Ark, Tencent Cloud, Kimi, Qwen, Ollama, and LM Studio. Switch engines mid-project while keeping context and memory intact.',
          facts: 'Zero markup · Context continuity across engines · Shared personal & project memory',
        },
        {
          label: '6 Database Engines',
          shortcut: '⌥9',
          title: 'Native database workbench with write approval and audit logs',
          desc: 'Connect directly to PostgreSQL, MySQL, SQLite, ClickHouse, Redis, and MongoDB. Edit SQL, inspect schemas, browse grids, and import data—with human confirmation and audit trails on write operations.',
          facts: 'PostgreSQL · MySQL · SQLite · ClickHouse · Redis · MongoDB',
        },
        {
          label: 'Redacted Secrets',
          shortcut: '⌥6',
          title: 'Global and project environments in one view, injected locally',
          desc: 'Credentials stay on your disk. Zeus injects environment secrets temporarily at command runtime and automatically redacts terminal output. Web login autofill verifies the domain and asks your approval first.',
          facts: 'Global + project scopes · Ephemeral local injection · Auto-redacted logs · Domain-checked autofill',
        },
        {
          label: 'Multi-Repo Wiki',
          shortcut: '⌥5',
          title: 'Reviewable project docs drafted from sessions, linked to source lines',
          desc: 'One unified Wiki across multi-repo projects. Distill key sessions into reviewable drafts in the background, connect topics with wikilinks, jump directly to source file line numbers, and ask follow-up questions while reading.',
          facts: 'Review before saving · [[Wikilinks]] · Clickable source lines · Ask on read',
        },
        {
          label: 'Browser & Control',
          shortcut: 'Web',
          title: 'Visual element annotation, inline translation, and authorized UI checks',
          desc: 'Select any button or region in the built-in browser to drop coordinates and screenshots straight into the composer. Translate foreign docs side by side, or authorize browser and desktop automation for regression verification.',
          facts: 'Visual element picker · Bilingual page translation · Authorized browser & computer use',
        },
        {
          label: 'Automations & MCP',
          shortcut: '⌥7 / ⌥8',
          title: 'Multi-tab terminals, scheduled runs, Skills, plugins, and MCP',
          desc: 'Configure reusable project commands, schedule or event-trigger agent runs, dictate by voice, use Tab continuation, and install Skills, plugins, and MCP servers from local folders or Git repos.',
          facts: 'Multi-tab terminal · Scheduled automations · Voice input · Tab continuation · Skills & MCP',
        },
      ],
      iosBadge: 'ZEUS GO · DIRECT OVER LAN OR TAILSCALE',
      iosH2: 'Keep agents moving from your iPhone.',
      iosSub: 'Connect peer-to-peer to your Mac over LAN or Tailscale—no cloud relay.',
      iosSteps: [
        {
          tab: 'Overview & Approvals',
          title: 'Live Mac status and pending approvals at a glance',
          desc: 'See connected Mac status, pending permission prompts, active sessions, and recent tasks organized clearly—tap straight in to unblock work.',
          img: 'assets/ios/en-01-overview.png',
          alt: 'Zeus iOS Overview: Connected to MacBook Pro, Needs Attention, Recent Tasks',
        },
        {
          tab: 'Live Sessions',
          title: 'Read thinking summaries and steer from anywhere',
          desc: 'Follow agent reasoning summaries, answer structured decisions, and send follow-up prompts while your Mac executes locally.',
          img: 'assets/ios/en-02-conversation.png',
          alt: 'Zeus iOS Live Session: Thinking summary, replies, and remote chat',
        },
        {
          tab: 'Line-by-Line Diff',
          title: 'Review every changed line before approving',
          desc: 'Inspect modified files, exact additions and removals, and every execution step directly on iPhone so you never approve blind.',
          img: 'assets/ios/en-03-diff.png',
          alt: 'Zeus iOS Process & Diff: File diff and execution steps',
        },
      ],
      localH2: ['Runs on your', 'own machine.'],
      localP: 'Your repositories, database connections, and secrets stay on your disk. Built-in automations, voice input, Tab continuation, Skills, plugins, and MCP included.',
      faqs: [
        {
          q: 'Which models and agent runtimes does Zeus support?',
          a: 'Zeus connects to 20+ providers including Codex, Google Antigravity, GitHub Copilot, Grok Build, Gemini CLI, DeepSeek, Alibaba Bailian, Volcengine Ark, Tencent Cloud, Kimi, Qwen Code, MiniMax, Ollama, LM Studio, OpenCode, and Cursor CLI. Bring your existing subscriptions or API keys.',
        },
        {
          q: 'Do my code, database credentials, or secrets leave my machine?',
          a: 'No. Zeus runs locally. Repositories, database configs, and environment secrets stay on your disk; sensitive variables are injected transiently during command execution with automatic output redaction.',
        },
        {
          q: 'How do isolated Git worktrees work?',
          a: 'When starting a session or pushing a GitHub Issue / Jira task, choose the base branch per repo and spin up an isolated Git worktree. Multiple agents work in parallel without stepping on each other, and you review and merge diffs side by side.',
        },
        {
          q: 'How does the iPhone app connect to my Mac?',
          a: 'Enable mobile pairing in Mac Settings → Runtime → Mobile Devices, then pair over your local network or Tailscale for a direct peer-to-peer connection without third-party relay servers.',
        },
        {
          q: 'Which operating systems are supported?',
          a: 'macOS 13+ (Apple Silicon), Windows 10 22H2 / Windows 11 (native x64 and ARM64, no WSL required), and iOS 17+.',
        },
      ],
      finH2: 'Download Zeus.',
      finP: 'Available natively for macOS 13+ (Apple Silicon), Windows 10/11 (x64 & ARM64, no WSL), and iOS 17+.',
      finCta: 'Choose Installer',
      finTop: 'Back to top ↑',
      footerLinks: ['Workflow', 'Capabilities', 'iOS', 'Install Help', 'Privacy', 'Support'],
      dlTitle: 'Download Zeus',
      dlIntro: 'Choose your operating system and architecture.',
      dlMacSub: 'macOS 13 or later',
      dlMacBtn: 'Download for macOS (.dmg)',
      dlWinSub: 'Windows 10 22H2 / Windows 11 · Native, no WSL',
      dlWinArchLabel: 'Architecture',
      dlWinBtnX64: 'Download Windows x64 (.exe)',
      dlWinBtnArm64: 'Download Windows ARM64 (.exe)',
      dlHelpTitle: 'How to choose & install',
      dlHelpBody: [
        'macOS: Use the Apple Silicon DMG installer and drag Zeus into Applications.',
        'Windows: Check System Type in Settings → System → About. Pick x64 for Intel/AMD or ARM64 for Arm PCs. Quit Zeus before upgrading.',
      ],
    },
  };

  let currentLang = detectInitialLang();
  let activeSpec = 0;
  let activeIos = 1;

  function detectInitialLang() {
    const param = new URLSearchParams(location.search).get('lang');
    if (param === 'en' || param === 'zh') return param;
    try {
      const saved = localStorage.getItem('zeus-lang');
      if (saved === 'en' || saved === 'zh') return saved;
    } catch {}
    return navigator.language && !navigator.language.toLowerCase().startsWith('zh') ? 'en' : 'zh';
  }

  function resolveKey(obj, path) {
    return path.split('.').reduce((acc, part) => (acc == null ? acc : acc[part]), obj);
  }

  /* 渲染 20+ 模型双轨滚动条 */
  function buildMarquee() {
    const makeItems = () =>
      PROVIDERS.map(
        (p, i) =>
          `<span class="pv-mark"><img src="assets/providers/${p.file}" alt="" class="${p.mono ? 'mono-logo' : ''}"><span data-pv-idx="${i}">${p[currentLang]}</span></span>`,
      ).join('');
    document.getElementById('provider-marquee').innerHTML =
      makeItems() + `<span class="marquee-dup" style="display:contents" aria-hidden="true">${makeItems()}</span>`;
  }

  function updateWinDownloadBtn() {
    const dict = I18N[currentLang];
    const arch = document.getElementById('dl-win-arch').value;
    const link = document.getElementById('dl-win-go');
    if (arch === 'arm64') {
      link.href = 'https://zeus-download.hyphatech.cn/zeus/updates/Zeus-win32-arm64.exe';
      link.textContent = dict.dlWinBtnArm64;
    } else {
      link.href = 'https://zeus-download.hyphatech.cn/zeus/updates/Zeus-win32-x64.exe';
      link.textContent = dict.dlWinBtnX64;
    }
  }

  function renderSpecs() {
    const specs = I18N[currentLang].specs;
    const bar = document.getElementById('spec-bar');
    bar.innerHTML = specs
      .map(
        (s, i) =>
          `<button type="button" class="spec-btn" role="tab" data-spec="${i}" aria-pressed="${i === activeSpec}"><span>${s.label}</span><em>${s.shortcut}</em></button>`,
      )
      .join('');
    bar.querySelectorAll('[data-spec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeSpec = Number(btn.dataset.spec);
        renderSpecReadout();
        bar.querySelectorAll('[data-spec]').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.spec) === activeSpec)));
      });
    });
    renderSpecReadout();
  }

  function renderSpecReadout() {
    const item = I18N[currentLang].specs[activeSpec];
    document.getElementById('spec-title').textContent = item.title;
    document.getElementById('spec-desc').textContent = item.desc;
    document.getElementById('spec-facts').textContent = item.facts;
  }

  function renderIos() {
    const steps = I18N[currentLang].iosSteps;
    const pills = document.getElementById('ios-pills');
    const arc = document.getElementById('ios-arc');
    pills.innerHTML = steps
      .map((s, i) => `<button type="button" data-ios="${i}" aria-pressed="${i === activeIos}">${s.tab}</button>`)
      .join('');
    arc.innerHTML = steps
      .map(
        (s, i) =>
          `<figure class="ios-item ${i === activeIos ? 'is-focus' : ''}" data-ios-card="${i}"><div class="ios-device"><img src="${s.img}" width="457" height="960" alt="${s.alt}" loading="lazy"></div></figure>`,
      )
      .join('');
    const syncIos = (idx) => {
      activeIos = idx;
      pills.querySelectorAll('[data-ios]').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.ios) === activeIos)));
      arc.querySelectorAll('[data-ios-card]').forEach((c) => c.classList.toggle('is-focus', Number(c.dataset.iosCard) === activeIos));
      document.getElementById('ios-title').textContent = steps[activeIos].title;
      document.getElementById('ios-desc').textContent = steps[activeIos].desc;
    };
    pills.querySelectorAll('[data-ios]').forEach((b) => b.addEventListener('click', () => syncIos(Number(b.dataset.ios))));
    arc.querySelectorAll('[data-ios-card]').forEach((c) => c.addEventListener('click', () => syncIos(Number(c.dataset.iosCard))));
    syncIos(activeIos);
  }

  function renderFaqs() {
    document.getElementById('faq-list').innerHTML = I18N[currentLang].faqs
      .map((f, i) => `<details${i === 0 ? ' open' : ''}><summary><span>${f.q}</span></summary><p>${f.a}</p></details>`)
      .join('');
  }

  function applyLang(lang, persist = true) {
    currentLang = lang === 'en' ? 'en' : 'zh';
    if (persist) {
      try { localStorage.setItem('zeus-lang', currentLang); } catch {}
    }
    const dict = I18N[currentLang];
    html.lang = currentLang === 'en' ? 'en' : 'zh-CN';
    html.dataset.lang = currentLang;
    document.title = dict.pageTitle;
    document.querySelectorAll('[data-set-lang]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.setLang === currentLang));
    });
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const val = resolveKey(dict, el.dataset.i18n);
      if (typeof val === 'string') el.textContent = val;
    });
    document.querySelectorAll('[data-pv-idx]').forEach((el) => {
      const p = PROVIDERS[Number(el.dataset.pvIdx)];
      if (p) el.textContent = p[currentLang];
    });
    renderSpecs();
    renderIos();
    renderFaqs();
    updateWinDownloadBtn();
  }

  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.addEventListener('click', () => applyLang(btn.dataset.setLang, true));
  });

  /* 主题切换（默认与首屏设计稿一致保持浅色，支持一键切深色并记住偏好） */
  try {
    const savedTheme = localStorage.getItem('zeus-theme');
    if (savedTheme === 'dark' || savedTheme === 'light') html.dataset.theme = savedTheme;
  } catch {}
  document.getElementById('theme-toggle').addEventListener('click', () => {
    const next = html.dataset.theme === 'dark' ? 'light' : 'dark';
    html.dataset.theme = next;
    try { localStorage.setItem('zeus-theme', next); } catch {}
    drawParticleFrame(performance.now());
  });

  /* 首屏双层 60fps 失重交互粒子场 */
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = document.getElementById('hero-canvas');
  const heroZone = document.getElementById('top');
  const ctx = canvas.getContext('2d');
  const pf = { w: 0, h: 0, dpr: 1, pts: [], mx: -9999, my: -9999, mvx: 0, mvy: 0 };

  function seedParticles() {
    const count = pf.w < 680 ? 64 : 136;
    pf.pts = [];
    const cx = pf.w * 0.5;
    const cy = pf.h * 0.49;
    const rx = Math.min(pf.w * 0.45, 590);
    const ry = Math.min(pf.h * 0.43, 340);
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.22;
      const rScale = 0.68 + Math.random() * 0.52;
      const bx = cx + Math.cos(a) * rx * rScale;
      const by = cy + Math.sin(a) * ry * rScale;
      const far = i % 3 === 0;
      pf.pts.push({
        bx, by, x: bx, y: by, vx: 0, vy: 0,
        far,
        len: far ? 2.2 : 5 + Math.random() * 8.5,
        ang: a + Math.PI * 0.5,
        phase: Math.random() * Math.PI * 2,
        purple: Math.random() < 0.24,
      });
    }
  }

  function resizeCanvas() {
    const rect = heroZone.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pf.dpr = Math.min(window.devicePixelRatio || 1, 2);
    pf.w = rect.width;
    pf.h = rect.height;
    canvas.width = Math.round(pf.w * pf.dpr);
    canvas.height = Math.round(pf.h * pf.dpr);
    seedParticles();
    drawParticleFrame(performance.now());
  }

  heroZone.addEventListener('pointermove', (e) => {
    const rect = heroZone.getBoundingClientRect();
    const nx = e.clientX - rect.left;
    const ny = e.clientY - rect.top;
    if (pf.mx > -1000) {
      pf.mvx = (nx - pf.mx) * 0.16;
      pf.mvy = (ny - pf.my) * 0.16;
    }
    pf.mx = nx;
    pf.my = ny;
  });
  heroZone.addEventListener('pointerleave', () => { pf.mx = -9999; pf.my = -9999; pf.mvx = 0; pf.mvy = 0; });

  function drawParticleFrame(t) {
    if (!pf.w || !pf.h) return;
    const isDark = html.dataset.theme === 'dark';
    ctx.setTransform(pf.dpr, 0, 0, pf.dpr, 0, 0);
    ctx.clearRect(0, 0, pf.w, pf.h);
    const time = t * 0.001;
    pf.mvx *= 0.9;
    pf.mvy *= 0.9;

    for (let i = 0; i < pf.pts.length; i++) {
      const p = pf.pts[i];
      const amp = p.far ? 6 : 11;
      const tx = p.bx + (reduceMotion ? 0 : Math.cos(time * 0.48 + p.phase) * amp);
      const ty = p.by + (reduceMotion ? 0 : Math.sin(time * 0.42 + p.phase * 1.25) * (amp * 0.85));

      let prox = 0;
      if (!reduceMotion && pf.mx > -1000) {
        const dx = p.x - pf.mx;
        const dy = p.y - pf.my;
        const d2 = dx * dx + dy * dy;
        const radius = p.far ? 130 : 190;
        if (d2 < radius * radius && d2 > 0.1) {
          const d = Math.sqrt(d2);
          prox = 1 - d / radius;
          p.vx += (dx / d) * prox * (p.far ? 0.9 : 2.2) - (dy / d) * prox * 0.55 + pf.mvx * prox * 0.35;
          p.vy += (dy / d) * prox * (p.far ? 0.9 : 2.2) + (dx / d) * prox * 0.55 + pf.mvy * prox * 0.35;
        }
      }
      p.vx += (tx - p.x) * 0.042;
      p.vy += (ty - p.y) * 0.042;
      p.vx *= 0.87;
      p.vy *= 0.87;
      p.x += p.vx;
      p.y += p.vy;

      const usePurple = p.purple || prox > 0.16;
      const baseAlpha = p.far ? 0.14 : (usePurple ? 0.28 : 0.16);
      const alpha = Math.min(0.92, baseAlpha + prox * (usePurple ? 0.58 : 0.26));
      const color = usePurple
        ? (isDark ? `rgba(154,134,255,${alpha.toFixed(2)})` : `rgba(108,82,224,${alpha.toFixed(2)})`)
        : (isDark ? `rgba(225,225,240,${alpha.toFixed(2)})` : `rgba(20,20,28,${alpha.toFixed(2)})`);

      if (p.far) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.35 + prox * 1.1, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.strokeStyle = color;
        ctx.lineWidth = usePurple ? 1.85 : 1.35;
        ctx.lineCap = 'round';
        const angle = p.ang + Math.atan2(p.vy, p.vx) * (prox * 0.42);
        const half = p.len * (0.5 + prox * 0.36);
        ctx.beginPath();
        ctx.moveTo(p.x - Math.cos(angle) * half, p.y - Math.sin(angle) * half);
        ctx.lineTo(p.x + Math.cos(angle) * half, p.y + Math.sin(angle) * half);
        ctx.stroke();
      }
    }
  }

  let heroVisible = true;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => { heroVisible = entries[0].isIntersecting; }).observe(heroZone);
  }
  function loop(t) {
    if (heroVisible) drawParticleFrame(t);
    if (!reduceMotion) requestAnimationFrame(loop);
  }

  /* 滚动渐入 */
  const revealEls = [...document.querySelectorAll('.reveal')];
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.04 },
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

  /* 下载弹窗（按当前操作系统默认选中页签） */
  const dlModal = document.getElementById('dl-modal');
  const dlTabs = [...dlModal.querySelectorAll('[data-dl-os]')];
  function selectOsTab(os) {
    dlTabs.forEach((t) => t.setAttribute('aria-selected', String(t.dataset.dlOs === os)));
    dlModal.querySelectorAll('[data-dl-panel]').forEach((p) => { p.hidden = p.dataset.dlPanel !== os; });
  }
  if (/win/i.test(navigator.platform || navigator.userAgent)) selectOsTab('win');
  dlTabs.forEach((tab) => tab.addEventListener('click', () => selectOsTab(tab.dataset.dlOs)));
  document.querySelectorAll('[data-open-dl]').forEach((b) => b.addEventListener('click', () => dlModal.showModal()));
  document.getElementById('dl-close').addEventListener('click', () => dlModal.close());
  dlModal.addEventListener('click', (e) => { if (e.target === dlModal) dlModal.close(); });
  document.getElementById('dl-win-arch').addEventListener('change', updateWinDownloadBtn);

  buildMarquee();
  applyLang(currentLang, false);
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas, { passive: true });
  requestAnimationFrame(loop);
})();
