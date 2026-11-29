// 재료 탐정 — 스팀 체험판용 Electron 실행기
const { app, BrowserWindow, protocol, net, shell, Menu } = require('electron');
const path = require('path');
const { pathToFileURL } = require('url');

protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true } }]);
app.commandLine.appendSwitch('ignore-gpu-blocklist');

function createWindow() {
  const win = new BrowserWindow({
    width: 1280, height: 800, minWidth: 960, minHeight: 600,
    backgroundColor: '#0d1013', title: '재료 탐정', autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, sandbox: true }
  });
  Menu.setApplicationMenu(null);
  win.loadURL('app://game/ch1.html');
  // 큰 화면·전체 화면에서 글자와 창이 작아지지 않도록 1366px 기준으로 확대한다
  const fit = () => { const [w, h] = win.getContentSize(); win.webContents.setZoomFactor(Math.max(1, Math.min(w / 1366, h / 768, 2.5))); };
  win.on('resize', fit); win.webContents.on('did-finish-load', fit);
  // 외부 링크(자료 출처)는 기본 브라우저로 연다
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:/.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (/^https?:/.test(url)) { e.preventDefault(); shell.openExternal(url); } });
  // F11: 전체 화면, Ctrl+Q: 끝내기
  win.webContents.on('before-input-event', (e, i) => {
    if (i.type === 'keyDown' && i.key === 'F11') { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); }
    if (i.type === 'keyDown' && i.control && i.key.toLowerCase() === 'q') app.quit();
  });
}

app.whenReady().then(() => {
  const root = path.join(__dirname, 'web');
  protocol.handle('app', req => {
    const p = decodeURIComponent(new URL(req.url).pathname);
    const f = path.normalize(path.join(root, p));
    if (!f.startsWith(root)) return new Response('forbidden', { status: 403 });
    return net.fetch(pathToFileURL(f).toString());
  });
  createWindow();
});
app.on('window-all-closed', () => app.quit());
