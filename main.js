const { app, BrowserWindow } = require('electron');
const path = require('path');
const fs = require('fs');

function createWindow() {
    const iconPath = path.join(__dirname, 'icon.ico');
    const opts = {
        width: 1200,
        height: 800,
        minWidth: 1000,
        minHeight: 700,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false
        }
    };
    if (fs.existsSync(iconPath)) opts.icon = iconPath;
    const win = new BrowserWindow(opts);
    win.loadFile('index.html');
    win.setMenuBarVisibility(false);
    win.on('unresponsive', () => {});
    process.on('uncaughtException', () => {});
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());