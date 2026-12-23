import { BrowserWindow, type BrowserWindowConstructorOptions } from 'electron'

export function windowOptions(preloadPath: string, iconPath?: string): BrowserWindowConstructorOptions {
  return {
    width: 1000,
    height: 600,
    useContentSize: true,
    frame: false,
    resizable: false,
    maximizable: false,
    fullscreenable: false,
    show: false,
    backgroundColor: '#0b0e16',
    title: 'Mu2',
    ...(iconPath ? { icon: iconPath } : {}),
    webPreferences: {
      preload: preloadPath,
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  }
}

export function createMainWindow(preloadPath: string, rendererUrl?: string, rendererFile?: string, iconPath?: string): BrowserWindow {
  const win = new BrowserWindow(windowOptions(preloadPath, iconPath))
  win.once('ready-to-show', () => win.show())
  if (rendererUrl) void win.loadURL(rendererUrl)
  else if (rendererFile) void win.loadFile(rendererFile)
  return win
}
