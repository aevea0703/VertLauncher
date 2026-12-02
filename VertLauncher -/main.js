const { app, BrowserWindow, ipcMain, dialog, shell } = require('electron');
const path = require('path');
const fs = require('fs');

app.disableHardwareAcceleration();

function createWindow() {
  // 1. Create and show the custom splash screen immediately
  const splash = new BrowserWindow({
    width: 400,
    height: 300,
    center: true,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    resizable: false,
    skipTaskbar: true, // Keeps the splash screen off the Windows taskbar
    icon: path.join(__dirname, 'iconNEW.ico')
  });
  splash.loadFile('splash.html');

  // 2. Create your main window, hidden until ready
  const win = new BrowserWindow({
    width: 1000,
    height: 700,
    center: true,
    show: false, // Wait until ready-to-show
    autoHideMenuBar: true,
    icon: path.join(__dirname, 'iconNEW.ico'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  });
  win.setMenu(null);
  win.loadFile('index.html');

  // 3. Close splash screen and reveal main window once loaded
  win.once('ready-to-show', () => {
    if (!splash.isDestroyed()) {
      splash.destroy();
    }
    win.show();
    win.focus();
  });
}

ipcMain.handle('select-folder', async () => {
  const result = await dialog.showOpenDialog({ properties: ['openDirectory'] });
  if (result.canceled || result.filePaths.length === 0) return [];

  const folderPath = result.filePaths[0];
  const files = fs.readdirSync(folderPath);
  const validExts = ['.mp4', '.mkv', '.mp3', '.avi', '.mov', '.flac'];

  return files
    .filter(file => validExts.includes(path.extname(file).toLowerCase()))
    .map(file => ({
      name: file,
      fullPath: path.join(folderPath, file)
    }));
});

ipcMain.on('open-file', (event, filePath) => {
  shell.openPath(filePath);
});

app.whenReady().then(createWindow);

// Ensure the app quits cleanly when all windows are closed
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
