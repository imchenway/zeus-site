// Each example is browser-local. No model request, filesystem write or command execution.
const featureCopy = {
  tasks: ['把需求、缺陷和优化记成任务。', '写清验收标准，附上截图，再按优先级安排工作。', '探索任务管理'],
  source: ['从阅读源码，到亲手修改。', '目录与搜索，多标签编辑与保存。', '探索源码'],
  git: ['看清每一处改动。', '差异与历史、分支与提交，让交付有据可查。', '探索 Git'],
  commands: ['常用操作，成为自己的命令。', '全局或项目命令，参数、超时、日志与执行历史。', '探索自定义命令'],
};
const featureTabs = $$('[data-feature]');
function chooseFeature(key) {
  if (!Object.hasOwn(featureCopy, key)) return;
  const tab = featureTabs.find((button) => button.dataset.feature === key);
  const demoContent = $('.demo-content'),
    fromHeight = demoContent.getBoundingClientRect().height;
  $('.feature-tabs').style.setProperty('--active-index', String(featureTabs.indexOf(tab)));
  markSelection(featureTabs, tab, 'aria-selected');
  $$('.feature-panel').forEach((panel) => (panel.hidden = panel.id !== 'feature-' + key));
  $$('[data-demo-nav]').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.demoNav === key)));
  const [title, description, label] = featureCopy[key];
  $('#feature-caption-title').textContent = title;
  $('#feature-caption-description').textContent = description;
  const link = $('#feature-guide-link');
  link.firstChild.textContent = label;
  link.href = 'tour.html?scene=project&tool=' + key;
  window.zeusMotion?.panel(demoContent, $('#feature-' + key), fromHeight);
}
bindSelection(featureTabs, (button) => chooseFeature(button.dataset.feature), 'aria-selected');
$$('[data-demo-nav]').forEach((button) => button.addEventListener('click', () => chooseFeature(button.dataset.demoNav)));
$$('[data-open-feature]').forEach((link) => link.addEventListener('click', () => chooseFeature(link.dataset.openFeature)));
const query = new URLSearchParams(location.search);
if (Object.hasOwn(featureCopy, query.get('tool'))) chooseFeature(query.get('tool'));

const statusNames = { todo: '待处理', doing: '进行中', done: '已完成' };
const priorityNames = { high: '高', medium: '中', low: '低' };
const taskItems = [
  { id: 104, title: '添加搜索筛选', kind: '需求', acceptance: '输入任务名称后，只显示名称匹配的任务。', status: 'todo', priority: 'high', due: '' },
  { id: 107, title: '优化空状态', kind: '优化', acceptance: '筛选结果为空时，显示清除筛选的入口。', status: 'todo', priority: 'medium', due: '' },
  { id: 106, title: '完成深色主题', status: 'doing', priority: 'high', due: '' },
  { id: 103, title: '梳理接口字段', status: 'done', priority: 'medium', due: '' },
];
let taskView = 'board',
  editingTask = null,
  nextTaskId = 108;
function element(tag, className, text) {
  const item = document.createElement(tag);
  if (className) item.className = className;
  if (text !== undefined) item.textContent = text;
  return item;
}
function taskButton(task) {
  const button = element('button', 'task-card');
  button.type = 'button';
  button.setAttribute('aria-label', `${task.title}，${statusNames[task.status]}，${priorityNames[task.priority]}优先级，点击编辑`);
  const title = element('strong', '', task.title),
    priority = element('span', 'priority ' + task.priority, priorityNames[task.priority]);
  if (taskView === 'board') {
    const content = element('span', 'task-card-content');
    content.append(title, element('small', '', `${task.kind || '需求'} · AT-${task.id}${task.due ? ' · ' + task.due : ''}`));
    button.append(priority, content);
    if (task.status === 'done') {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'icon');
      const use = document.createElementNS(svg.namespaceURI, 'use');
      use.setAttribute('href', '#check');
      svg.append(use);
      button.append(svg);
    }
  } else button.append(title, element('span', '', statusNames[task.status]), priority, element('span', 'task-due', task.due || '未设置'));
  button.addEventListener('click', () => openTask(task));
  return button;
}
function renderTasks() {
  const target = $('#task-collection');
  target.className = taskView === 'board' ? 'task-board' : 'task-list';
  target.replaceChildren();
  if (taskView === 'board')
    Object.entries(statusNames).forEach(([key, label]) => {
      const column = element('div', 'task-column ' + key),
        heading = element('h4');
      heading.append(element('i'), document.createTextNode(label), element('span', '', String(taskItems.filter((task) => task.status === key).length)));
      column.append(heading, ...taskItems.filter((task) => task.status === key).map(taskButton));
      target.append(column);
    });
  else {
    const head = element('div', 'task-list-head');
    ['任务', '状态', '优先级', '截止日期'].forEach((title) => head.append(element('span', '', title)));
    target.append(head, ...taskItems.map(taskButton));
  }
}
const taskViewButtons = $$('[data-task-view]');
bindSelection(taskViewButtons, (button) => {
  taskView = button.dataset.taskView;
  markSelection(taskViewButtons, button);
  renderTasks();
});
const taskDialog = $('#task-dialog'),
  taskForm = $('#task-form');
let taskReturnFocus = null,
  taskPreviousOverflow = '';
function openTask(task = null) {
  editingTask = task;
  taskReturnFocus = document.activeElement;
  taskPreviousOverflow = document.body.style.overflow;
  $('#task-dialog-title').textContent = task ? '编辑任务' : '新建任务';
  taskForm.reset();
  taskForm.elements.kind.value = task?.kind || '需求';
  taskForm.elements.acceptance.value = task?.acceptance || '';
  taskForm.elements.title.value = task?.title || '';
  taskForm.elements.status.value = task?.status || 'todo';
  taskForm.elements.priority.value = task?.priority || 'medium';
  taskForm.elements.due.value = task?.due || '';
  taskDialog.showModal();
  window.zeusMotion?.dialog(taskDialog);
  document.body.style.overflow = 'hidden';
  $('#task-title-input').focus();
}
$('#new-task').addEventListener('click', () => openTask());
$('.task-close').addEventListener('click', () => taskDialog.close());
taskDialog.addEventListener('close', () => {
  document.body.style.overflow = taskPreviousOverflow;
  (taskReturnFocus?.isConnected ? taskReturnFocus : $('#new-task')).focus({ preventScroll: true });
});
taskForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const title = taskForm.elements.title.value.trim();
  if (!title) {
    taskForm.elements.title.setCustomValidity('请输入任务名称');
    taskForm.elements.title.reportValidity();
    return;
  }
  const value = { title, kind: taskForm.elements.kind.value, acceptance: taskForm.elements.acceptance.value.trim(), status: taskForm.elements.status.value, priority: taskForm.elements.priority.value, due: taskForm.elements.due.value };
  if (editingTask) Object.assign(editingTask, value);
  else taskItems.push({ id: nextTaskId++, ...value });
  taskDialog.close();
  renderTasks();
  window.zeusMotion?.feedback($('#task-collection'));
  $('#demo-announcement').textContent = '示例任务已保存';
  $('#new-task').focus({ preventScroll: true });
});
$('#task-title-input').addEventListener('input', (event) => event.target.setCustomValidity(''));
renderTasks();

const exampleFiles = {
  'Search.tsx': {
    language: 'TypeScript / React',
    saved:
      'import { useState } from \'react\';\n\nexport function Search() {\n  const [query, setQuery] = useState(\'\');\n\n  return (\n    <input\n      aria-label="搜索任务"\n      value={query}\n      onChange={e => setQuery(e.target.value)}\n      placeholder="搜索任务…"\n    />\n  );\n}\n',
  },
  'styles.css': {
    language: 'CSS',
    saved: '.search {\n  width: 100%;\n  padding: 12px 16px;\n  border: 1px solid #ddd7ed;\n  border-radius: 8px;\n  background: #fff;\n}\n\n.search:focus-visible {\n  outline: 2px solid #6552d9;\n  outline-offset: 3px;\n}\n',
  },
  'README.md': { language: 'Markdown', saved: '# Atlas\n\n一个示例任务管理项目。\n\n## 开发\n\n- 搜索与筛选任务\n- 支持键盘操作\n- 完善空状态\n\n此处仅用于演示源码编辑，\n修改不会写入本地文件。\n' },
};
Object.values(exampleFiles).forEach((file) => (file.draft = file.saved));
let activeFile = 'Search.tsx';
function openFile(name) {
  if (!Object.hasOwn(exampleFiles, name)) return;
  activeFile = name;
  const file = exampleFiles[name];
  $('#source-editor').value = file.draft;
  $('#source-language').textContent = file.language;
  $('#source-status').textContent = file.draft === file.saved ? '已保存 · 仅当前页面' : '未保存 · 仅当前页面';
  $$('[data-file]').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.file === name)));
  $$('[data-editor-tab]').forEach((button) => {
    const active = button.dataset.editorTab === name;
    button.setAttribute('aria-selected', String(active));
    button.tabIndex = active ? 0 : -1;
    if (active) $('#source-editor-panel').setAttribute('aria-labelledby', button.id);
  });
}
const fileList = $('#source-files'),
  editorTabList = $('#editor-tabs');
Object.keys(exampleFiles).forEach((name, index) => {
  const button = element('button', '', name);
  button.type = 'button';
  button.dataset.file = name;
  button.addEventListener('click', () => openFile(name));
  fileList.append(button);
  const tab = element('button', '', name);
  tab.type = 'button';
  tab.dataset.editorTab = name;
  tab.id = 'file-tab-' + index;
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-controls', 'source-editor-panel');
  editorTabList.append(tab);
});
bindSelection($$('[data-editor-tab]'), (tab) => openFile(tab.dataset.editorTab), 'aria-selected');
openFile(activeFile);
$('#file-search').addEventListener('input', (event) => {
  const value = event.target.value.toLowerCase();
  let count = 0;
  $$('[data-file]').forEach((button) => {
    button.hidden = !button.dataset.file.toLowerCase().includes(value);
    if (!button.hidden) count++;
  });
  $('#no-files').hidden = count > 0;
});
$('#source-editor').addEventListener('input', (event) => {
  const file = exampleFiles[activeFile];
  file.draft = event.target.value;
  $('#source-status').textContent = file.draft === file.saved ? '已保存 · 仅当前页面' : '未保存 · 仅当前页面';
});
$('#save-source').addEventListener('click', () => {
  exampleFiles[activeFile].saved = exampleFiles[activeFile].draft;
  $('#source-status').textContent = '已保存 · 仅当前页面';
  window.zeusMotion?.feedback($('#source-status'));
});
$('#source-editor').addEventListener('keydown', (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key === 's') {
    event.preventDefault();
    $('#save-source').click();
  }
});

const diffs = {
  search: {
    path: 'src/components/Search.tsx',
    lines: [
      ['context', 1, 'export function Search() {'],
      ['context', 2, "  const [query, setQuery] = useState('');"],
      ['context', 3, '  return ('],
      ['removed', 4, '    <input placeholder="搜索…" />'],
      ['added', 4, '    <input'],
      ['added', 5, '      aria-label="搜索任务"'],
      ['added', 6, '      value={query}'],
      ['added', 7, '      onChange={e => setQuery(e.target.value)}'],
      ['added', 8, '    />'],
      ['context', 9, '  );'],
      ['context', 10, '}'],
    ],
  },
  styles: {
    path: 'src/styles.css',
    lines: [
      ['context', 1, '.search {'],
      ['context', 2, '  width: 100%;'],
      ['removed', 3, '  border-radius: 4px;'],
      ['added', 3, '  border-radius: 8px;'],
      ['context', 4, '}'],
      ['added', 5, ''],
      ['added', 6, '.search:focus-visible {'],
      ['added', 7, '  outline: 2px solid #6552d9;'],
      ['added', 8, '  outline-offset: 3px;'],
      ['added', 9, '}'],
    ],
  },
};
function showDiff(key) {
  const diff = diffs[key];
  $('#diff-path').textContent = diff.path;
  $('#diff-lines').replaceChildren(
    ...diff.lines.map(([kind, line, content]) => {
      const row = element('span', kind),
        number = element('span', 'diff-line-number', String(line));
      row.append(number, document.createTextNode((kind === 'added' ? '+ ' : kind === 'removed' ? '- ' : '  ') + content));
      return row;
    }),
  );
  markSelection($$('[data-diff-file]'), $('[data-diff-file="' + key + '"]'));
}
bindSelection($$('[data-diff-file]'), (button) => showDiff(button.dataset.diffFile));
showDiff('search');
bindSelection($$('[data-git-view]'), (button) => {
  markSelection($$('[data-git-view]'), button);
  $('#git-diff').hidden = button.dataset.gitView !== 'diff';
  $('#git-history').hidden = button.dataset.gitView !== 'history';
});
$('#command-demo-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const target = $('#command-target').value,
    timeout = $('#command-timeout').value;
  const lines = ['[示例] pnpm run check', '范围: ' + { all: '全部', types: '类型检查', tests: '测试' }[target], '超时: ' + timeout + ' 秒', ''];
  if (target === 'all' || target === 'types') lines.push('✓ TypeScript 类型检查通过');
  if (target === 'all' || target === 'tests') lines.push('✓ 搜索组件测试通过', '✓ 键盘交互测试通过');
  lines.push('', '这是一份示例日志，未执行实际命令。');
  $('#command-log').textContent = lines.join('\n');
  $('#command-state').textContent = '示例记录';
  window.zeusMotion?.feedback($('#command-log'));
});
$('#reset-command').addEventListener('click', () => {
  $('#command-state').textContent = '等待演示';
  $('#command-log').textContent = '选择参数，查看一次示例执行记录。\n\n这里不会运行本机命令。';
});
window.matchMedia('(max-width:600px)').addEventListener('change', (event) => {
  if (!event.matches) closeMenu();
});
