import { app, BrowserWindow, ipcMain } from 'electron'
import { join } from 'path'
import { createMainWindow } from './window'

function open(): BrowserWindow {
  return createMainWindow(
    join(__dirname, '../preload/index.js'),
    process.env['ELECTRON_RENDERER_URL'],
    join(__dirname, '../renderer/index.html'),
    join(__dirname, '../../resources/icon.png')
  )
}

ipcMain.on('window:minimize', (e) => BrowserWindow.fromWebContents(e.sender)?.minimize())
ipcMain.on('window:close', (e) => BrowserWindow.fromWebContents(e.sender)?.close())

app.setAppUserModelId('com.hydrastudio.mu2.launcher')

app.whenReady().then(() => {
  open()
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) open()
  })
})
app.on('window-all-closed', () => app.quit())
