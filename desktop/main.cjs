// PLACEHOLDER as a desktop app (Electron): one window with the game in it. The game itself is ../dist/placeholder.html, copied in as game.html.
// F11 or Alt+Enter: full screen.  The save lives in the app's own storage, like in a browser.
const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

function open() {
  const win = new BrowserWindow({ width: 1280, height: 720, minWidth: 640, minHeight: 360, backgroundColor: '#0c0810', title: 'PLACEHOLDER', icon: path.join(__dirname, 'icon', 'icon.png'), autoHideMenuBar: true, webPreferences: { contextIsolation: true, sandbox: true } });
  Menu.setApplicationMenu(null);
  win.loadFile(path.join(__dirname, 'game.html'), { query: { release: '1' } });   // release: no test panel, a QUIT GAME button
  win.webContents.on('before-input-event', (e, k) => {
    if (k.type !== 'keyDown') return;
    if (k.key === 'F11' || (k.alt && k.key === 'Enter')) { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); }
  });
  // nothing in the game opens other pages; if anything tries, keep it out of the app
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  win.webContents.on('will-navigate', (e) => e.preventDefault());
}
app.whenReady().then(open);
app.on('window-all-closed', () => app.quit());
