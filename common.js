const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
function bindSelection(buttons, activate, attribute = 'aria-pressed') {
  buttons.forEach((button) => button.addEventListener('click', () => activate(button)));
  if (attribute !== 'aria-selected') return;
  buttons.forEach((button) =>
    button.addEventListener('keydown', (event) => {
      let next;
      const index = buttons.indexOf(button);
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % buttons.length;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index + buttons.length - 1) % buttons.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = buttons.length - 1;
      if (next === undefined) return;
      event.preventDefault();
      activate(buttons[next]);
      buttons[next].focus();
    }),
  );
}
function markSelection(buttons, selected, attribute = 'aria-pressed') {
  buttons.forEach((button) => {
    const active = button === selected;
    button.setAttribute(attribute, String(active));
    if (attribute === 'aria-selected') button.tabIndex = active ? 0 : -1;
  });
}
const dialog = $('#download-dialog');
let returnFocus = null,
  previousOverflow = '';
function openDownload(help = false) {
  returnFocus = document.activeElement;
  previousOverflow = document.body.style.overflow;
  dialog.showModal();
  window.zeusMotion?.dialog(dialog);
  document.body.style.overflow = 'hidden';
  $('#install-help').open = help;
  if (help) $('#install-help').scrollIntoView({ block: 'nearest' });
}
$$('[data-download]').forEach((button) => button.addEventListener('click', () => openDownload()));
$$('[data-help]').forEach((button) => button.addEventListener('click', () => openDownload(true)));
$('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
});
dialog.addEventListener('close', () => {
  document.body.style.overflow = previousOverflow;
  returnFocus?.focus({ preventScroll: true });
});
const osButtons = $$('[data-os]');
function selectOS(button) {
  markSelection(osButtons, button, 'aria-selected');
  osButtons.forEach((item) => ($('#' + item.getAttribute('aria-controls')).hidden = item !== button));
}
bindSelection(osButtons, selectOS, 'aria-selected');
if (/Windows/i.test(navigator.userAgent)) selectOS($('#os-windows'));
const downloads = Object.freeze({
  mac: 'https://zeus-download.hyphatech.cn/zeus/updates/Zeus-arm64.dmg',
  x64: 'https://zeus-download.hyphatech.cn/zeus/updates/Zeus-win32-x64.exe',
  arm64: 'https://zeus-download.hyphatech.cn/zeus/updates/Zeus-win32-arm64.exe',
});
function updateDownloads() {
  const architecture = $('#windows-architecture').value;
  $('#mac-installer').href = downloads.mac;
  $('#windows-installer').href = downloads[architecture];
  $('#windows-installer span').textContent = `下载 Windows ${architecture === 'arm64' ? 'ARM64' : 'x64'} 安装包`;
}
$('#windows-architecture').addEventListener('change', updateDownloads);
updateDownloads();
const menu = $('.mobile-menu'),
  links = $('#top-links');
function closeMenu() {
  if (!menu) return;
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', '打开导航');
  links.classList.remove('open');
}
menu?.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? '关闭导航' : '打开导航');
  links.classList.toggle('open', open);
});
links?.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu?.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});
