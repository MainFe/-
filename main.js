const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 600,
    height: 400,
    minWidth: 300,
    minHeight: 200,
    maxWidth: 1200,
    maxHeight: 800,
    resizable: true,
    skipTaskbar: true,
    hasShadow: true,
    transparent: true,
    frame: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  })

  const startUrl = process.env.ELECTRON_START_URL;
  if (startUrl) {
    mainWindow.loadURL(startUrl);
  } else {
    mainWindow.loadFile(path.join(__dirname, 'index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

/**
 * 부팅 시, 자동 시작 되게 하기.
 */
app.whenReady().then(() => {
  // Windows에서만, 패키징된 실행파일일 때만 자동 실행 등록
  if (process.platform === 'win32' && app.isPackaged) {
    try {
      app.setLoginItemSettings({
        openAtLogin: true,
        path: process.execPath,
        args: []
      });
    // catch 구문의 괄호 안에 '_'(언더바)를 넣은 것은, 발생한 에러 객체를 변수로 받지만 실제로 사용하지 않겠다는 의미입니다.
    // 즉, 자동 실행 등록이 실패해도 에러 내용을 무시하고 앱 실행을 계속 진행합니다.
    } catch (_) {
      // 무시: 자동 실행 실패가 앱 구동을 막지 않도록
    }
  }
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
