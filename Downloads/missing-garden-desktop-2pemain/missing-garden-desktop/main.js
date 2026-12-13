const { app, BrowserWindow, Menu } = require('electron');

function createWindow() {
  const win = new BrowserWindow({
    width: 1440,
    height: 800,
    minWidth: 1100,
    minHeight: 600,
    title: 'Missing Garden Mission',
    backgroundColor: '#d8f1ff',
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, nodeIntegration: false, autoplayPolicy: 'no-user-gesture-required' }
  });
  Menu.setApplicationMenu(null);
  win.maximize();
  win.loadFile('split.html');

  // F11 = layar penuh, Esc keluar dari layar penuh
  win.webContents.on('before-input-event', (e, input) => {
    if (input.type !== 'keyDown') return;
    if (input.key === 'F11') win.setFullScreen(!win.isFullScreen());
    if (input.key === 'Escape' && win.isFullScreen()) win.setFullScreen(false);
  });
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());