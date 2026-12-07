const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');
function create() {
  const w = new BrowserWindow({
    width: 1280, height: 760, minWidth: 800, minHeight: 450, backgroundColor: '#1c1712', title: 'Powstania',
    icon: path.join(__dirname, 'app/icons/icon-512.png'), webPreferences: { contextIsolation: true },
  });
  Menu.setApplicationMenu(null);
  w.loadFile(path.join(__dirname, 'app/index.html'));
  w.webContents.on('before-input-event', (e, i) => {
    if (i.type !== 'keyDown') return;
    if (i.key === 'F11') { w.setFullScreen(!w.isFullScreen()); e.preventDefault(); }
    if (i.key === 'Escape') { w.webContents.executeJavaScript('window.goBack && goBack()'); }
  });
}
app.whenReady().then(create);
app.on('window-all-closed', () => app.quit());
