const { app, BrowserWindow, dialog, shell } = require('electron');
const path = require('path');
const { autoUpdater } = require('electron-updater');

let win;

function crearVentana() {
  win = new BrowserWindow({
    width: 1280,
    height: 860,
    minWidth: 380,
    title: 'Holy3D Pedidos',
    icon: path.join(__dirname, 'app', 'icon.png'),
    autoHideMenuBar: true,
    backgroundColor: '#ffffff',
    webPreferences: { contextIsolation: true, sandbox: true }
  });
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
  // versión en el título de la ventana y en la esquina de la app
  const titulo = 'Holy3D Pedidos ' + app.getVersion();
  win.setTitle(titulo);
  win.on('page-title-updated', (e) => { e.preventDefault(); win.setTitle(titulo); });
  win.webContents.on('did-finish-load', () => {
    win.webContents.executeJavaScript(`window.mostrarVersion && mostrarVersion(${JSON.stringify(app.getVersion())})`).catch(() => {});
  });
  // los links a otras páginas se abren en el navegador
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https:\/\//.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
}

function buscarActualizaciones() {
  if (!app.isPackaged) return;
  autoUpdater.autoDownload = true;
  autoUpdater.on('update-downloaded', async (info) => {
    const r = await dialog.showMessageBox(win, {
      type: 'info',
      buttons: ['Reiniciar ahora', 'Más tarde'],
      defaultId: 0,
      title: 'Actualización lista',
      message: `Hay una versión nueva (${info.version}).`,
      detail: 'Se instala al reiniciar el programa. Si elegís "Más tarde", se instala sola la próxima vez que lo cierres.'
    });
    if (r.response === 0) autoUpdater.quitAndInstall();
  });
  autoUpdater.on('error', () => {}); // sin internet: sigue funcionando igual
  autoUpdater.checkForUpdates().catch(() => {});
  setInterval(() => autoUpdater.checkForUpdates().catch(() => {}), 4 * 60 * 60 * 1000);
}

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (win) { if (win.isMinimized()) win.restore(); win.focus(); }
  });
  app.whenReady().then(() => {
    crearVentana();
    buscarActualizaciones();
  });
  app.on('window-all-closed', () => app.quit());
}
