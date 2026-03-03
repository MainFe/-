const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('memoo', {
  enableHover() {
    ipcRenderer.send('enable-hover');
  },
  disableHover() {
    ipcRenderer.send('disable-hover');
  },
  enableMove() {
    ipcRenderer.send('enable-move');
  },
  disableMove() {
    ipcRenderer.send('disable-move');
  },
  moveWindow(dx, dy) {
    ipcRenderer.send('move-window', { dx, dy });
  }
});


