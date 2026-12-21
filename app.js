const isFullGuide = document.body.classList.contains('tour-page');
const horizontalNav = window.matchMedia('(max-width: 800px)');
const sceneCopy = {
  project: ['项目与任务', '从记录任务到准备交给会话的材料，按项目整理工作。'],
  chat: ['会话', '围绕项目持续对话，从讨论走向行动。'],
  browser: ['浏览器批注', '选中页面元素，把具体问题带进会话。'],
  automation: ['自动化', '设置规则，查看状态与运行记录。'],
  extensions: ['扩展管理', '管理技能与插件。'],
};
let currentScene = 'project';
let currentProjectTool = 'tasks';
const hints = { project: '选择任务、Git 或推送上下文等项目工具', chat: '切换规划与执行，了解工作方式', browser: '选择一个元素，写下意见，预览会话草稿', automation: '切换规则、状态和运行记录', extensions: '切换技能、插件市场与已安装插件' };

// All demo state is browser-local and never starts a Zeus task or model request.
const tourButtons = $$('[data-tour]');
function updateGuideAddress() {
  const query = 'scene=' + currentScene + (currentScene === 'project' ? '&tool=' + currentProjectTool : '');
  $$('[data-full-guide]').forEach((link) => (link.href = 'tour.html?' + query));
  if (isFullGuide) {
    const address = new URL(window.location.href);
    address.searchParams.set('scene', currentScene);
    if (currentScene === 'project') address.searchParams.set('tool', currentProjectTool);
    else address.searchParams.delete('tool');
    window.history.replaceState(null, '', address);
    document.title = (currentScene === 'project' ? projectToolLabels[currentProjectTool] : sceneCopy[currentScene][0]) + ' · 探索工作台 — Zeus';
  }
}
function selectTour(key, focus = false) {
  const button = tourButtons.find((item) => item.dataset.tour === key);
  if (!button) return;
  markSelection(tourButtons, button, 'aria-selected');
  $$('.tour-panel').forEach((panel) => (panel.hidden = panel.id !== button.getAttribute('aria-controls')));
  $('#tour-hint').textContent = hints[key];
  currentScene = key;
  $('#current-scene-label').textContent = sceneCopy[key][0];
  $('#scene-title').textContent = sceneCopy[key][0];
  $('#scene-description').textContent = sceneCopy[key][1];
  $('#preview-index').textContent = String(tourButtons.indexOf(button) + 1).padStart(2, '0') + ' / ' + String(tourButtons.length).padStart(2, '0');
  updateGuideAddress();
  if (focus) button.focus({ preventScroll: true });
}
bindSelection(tourButtons, (button) => selectTour(button.dataset.tour), 'aria-selected');
function stepScene(direction) {
  const index = tourButtons.findIndex((button) => button.dataset.tour === currentScene);
  selectTour(tourButtons[(index + direction + tourButtons.length) % tourButtons.length].dataset.tour);
}
$('#preview-prev').addEventListener('click', () => stepScene(-1));
$('#preview-next').addEventListener('click', () => stepScene(1));

const modeButtons = $$('[data-mode]');
bindSelection(modeButtons, (button) => {
  markSelection(modeButtons, button);
  const plan = button.dataset.mode === 'plan';
  $('.step-marker').textContent = plan ? '01 — 目标与上下文' : '02 — 执行与交付';
  $('#mode-title').textContent = plan ? '先讨论目标与方案' : '围绕确认的目标执行';
  $('#mode-description').textContent = plan ? '调查项目、澄清问题并形成计划。确认这份计划后，再进入实施。' : '进入执行模式后开展工作，查看过程与结果；具体操作仍遵循你的权限设置。';
});
const annotationButtons = $$('[data-annotation-target]');
let annotationTarget = annotationButtons[0].dataset.annotationTarget;
bindSelection(annotationButtons, (button) => {
  markSelection(annotationButtons, button);
  annotationTarget = button.dataset.annotationTarget;
});
const note = $('#annotation-note');
note.addEventListener('input', () => note.setCustomValidity(''));
$('#annotation-form').addEventListener('submit', (event) => {
  event.preventDefault();
  if (!note.value.trim()) {
    note.setCustomValidity('请先写下批注意见。');
    note.reportValidity();
    return;
  }
  const withImage = $('#annotation-attachment').checked;
  $('#annotation-result').textContent = annotationTarget + '：' + note.value.trim() + (withImage ? '（附示例配图）' : '');
  $('#annotation-image').hidden = !withImage;
});
const automationContent = {
  rule: ['配置自动化规则', '在规则中指定何时触发、要执行什么工作。'],
  state: ['了解规则状态', '查看每条规则的当前状态，确认要用的规则是否已启用。'],
  runs: ['回看运行记录', '打开运行记录，查看规则执行的情况。'],
};
const automationButtons = $$('[data-automation]');
bindSelection(automationButtons, (button) => {
  markSelection(automationButtons, button);
  const [title, description] = automationContent[button.dataset.automation];
  $('#automation-title').textContent = title;
  $('#automation-description').textContent = description;
});
const extensionContent = {
  skills: ['查看工作台中的技能', '在技能管理中查看和整理可用的 Skills。'],
  market: ['浏览插件市场', '在市场中查找可用插件，查看插件说明，再决定是否安装。'],
  installed: ['查看已安装插件', '打开已安装列表，查看当前工作台已有的插件。'],
};
const extensionButtons = $$('[data-extension]');
bindSelection(extensionButtons, (button) => {
  markSelection(extensionButtons, button);
  const [title, description] = extensionContent[button.dataset.extension];
  $('#extension-title').textContent = title;
  $('#extension-description').textContent = description;
});
const projectToolLabels = { tasks: '任务管理', context: '推送上下文', git: 'Git', source: '源码', commands: '自定义命令', terminal: '终端' };
const projectContent = {
  tasks: [
    'tasks',
    '写清任务，也写清怎样算完成',
    '按需求、缺陷或优化记录任务，写下验收标准，并把复现截图或参考文件放在任务里。',
    '记录缺陷　→　附上复现截图　→　写下验收标准',
    ['选择需求、缺陷或优化', '用验收标准说明预期结果', '附加图片或相关文件'],
  ],
  context: [
    'folder',
    '由你决定这次会话带上什么',
    '推送任务前，手动勾选关联任务、会话和附件。如果项目涉及多个仓库，还可以分别选择来源分支。',
    '选择任务　→　勾选参考材料　→　确认来源分支',
    ['关联任务：选出这次工作依赖的需求或缺陷', '会话和附件：带上有关的讨论、截图或文件', '多仓库：逐个确认从哪个分支开始'],
  ],
  git: [
    'git',
    '从查看改动，到完成代码交付',
    '在项目中管理 Git 仓库与分支，审查文件差异和提交历史，完成日常版本控制。',
    '审查差异　→　整理提交　→　同步与合并',
    ['查看工作区差异、提交历史与分支对比', '创建和切换分支，提交、拉取、推送与抓取', '使用合并与贮藏，并在代码交付界面处理冲突'],
  ],
  source: [
    'code',
    '在项目里直接阅读与编辑源码',
    '从目录树和文件搜索打开源码，通过多个文件标签阅读、编辑和保存内容。',
    '浏览目录　→　编辑源码　→　保存修改',
    ['搜索文件名，浏览目录与文件路径', '多标签编辑与保存，查看文件变更状态', '新建文件或目录，重命名、移动与另存为'],
  ],
  commands: [
    'terminal',
    '把常用操作，定义成自己的命令',
    '创建全局或项目命令，配置解释器、参数与超时，在项目中运行并查看完整执行记录。',
    '定义命令　→　填写参数　→　运行与查看记录',
    ['定义命令名称、别名、说明与脚本内容', '配置运行参数、解释器和超时时间', '查看执行历史与日志，导出日志和输出文件'],
  ],
  terminal: ['terminal', '在项目中继续操作', '打开项目终端执行命令，保持对本地工作目录与执行过程的掌控。', '项目目录　→　终端会话　→　命令输出', ['在项目工作目录中打开终端', '直接输入命令并查看输出', '与源码和 Git 工作区配合使用']],
};
const projectButtons = $$('[data-project-tool]');
function selectProjectTool(key) {
  if (!Object.hasOwn(projectContent, key)) return;
  const button = projectButtons.find((item) => item.dataset.projectTool === key);
  if (!button) return;
  currentProjectTool = key;
  markSelection(projectButtons, button);
  const [symbol, title, description, steps, features] = projectContent[key];
  $('#project-guide-icon use').setAttribute('href', '#' + symbol);
  $('#project-tool-title').textContent = title;
  $('#project-tool-description').textContent = description;
  $('#project-example').textContent = steps;
  $('#project-features').replaceChildren(
    ...features.map((text) => {
      const item = document.createElement('li');
      item.textContent = text;
      return item;
    }),
  );
  if (currentScene === 'project') updateGuideAddress();
}
bindSelection(projectButtons, (button) => selectProjectTool(button.dataset.projectTool));

function updateTabOrientation() {
  $('.product-nav').setAttribute('aria-orientation', horizontalNav.matches ? 'horizontal' : 'vertical');
  if (!horizontalNav.matches) closeMenu();
}
horizontalNav.addEventListener('change', updateTabOrientation);
updateTabOrientation();
const initialParameters = new URLSearchParams(window.location.search);
const initialScene = initialParameters.get('scene'),
  initialTool = initialParameters.get('tool');
selectProjectTool(initialScene === 'project' && Object.hasOwn(projectContent, initialTool) ? initialTool : 'tasks');
selectTour(Object.hasOwn(sceneCopy, initialScene) ? initialScene : 'project');
