import { contextBridge, webUtils } from 'electron'
import mainObj from './main'
import nodeObj from 'share/preload/node'
import {
  IpcCaptureScreen,
  IpcGetCaptureSources,
  IpcSetCaptureSource,
  IpcGetAttachedPlugin,
  IpcGetClipboardFilePaths,
  IpcGetFileIcon,
  IpcShowDevTools,
  IpcSendDebuggerCommand,
  IpcShowPluginNotification,
  IpcSetBackgroundThrottling,
  IpcShowPluginContextMenu,
  IpcOpenPlugin,
  IpcCallMcpTool,
  IpcHasPlugin,
  IpcClearPluginCache,
  IpcRegisterShortcut,
  IpcUnregisterShortcut,
  IpcRegisterMouse,
  IpcUnregisterMouse,
  IpcRegisterKeyboard,
  IpcUnregisterKeyboard,
  IpcSetIgnoreMouseEvents,
  IPlugin,
} from 'common/types'
import { pathToFileURL } from 'url'
import path from 'node:path'
import { injectApi } from './lib/injectApi'
import { invoke } from 'share/preload/util'
import isStrBlank from 'licia/isStrBlank'
import { injectRendererScript, domReady } from './lib/util'
import { runFFmpeg, killFFmpeg, quitFFmpeg, getMediaInfo } from './lib/ffmpeg'
import { getDiskUsage, killDiskUsage, quitDiskUsage } from './lib/pdu'
import { searchFile, killSearchFile, quitSearchFile } from './lib/search'
import { searchText, killSearchText, quitSearchText } from './lib/ripgrep'
import { saveData as saveDataUtil, loadData as loadDataUtil } from './lib/data'
import { callAI, callAIStream, abortAI, getProviderList } from './lib/ai/index'
import {
  generateImage,
  editImage,
  abortImage,
  getImageProviderList,
} from './lib/ai/image'
import {
  startDownload,
  pauseDownload,
  resumeDownload,
  cancelDownload,
  deleteDownload,
  getDownloads,
  attachDownload,
} from './lib/download'
import {
  createTerminal,
  writeTerminal,
  resizeTerminal,
  destroyTerminal,
  onTerminalData,
  onTerminalClose,
  onTerminalInput,
  getTerminalInfo,
} from './lib/terminal'
import types from 'licia/types'
import { i18n } from 'common/util'
import fs from 'node:fs'

async function updateTheme() {
  const theme = await mainObj.getTheme()
  if (theme === 'dark') {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
}

mainObj.getLanguage().then((lang) => i18n.locale(lang))
mainObj.on('changeTheme', updateTheme)
window.addEventListener('DOMContentLoaded', () => setTitle(''))

function injectPluginRenderer() {
  const code = fs.readFileSync(
    path.join(__dirname, 'pluginRenderer.js'),
    'utf8'
  )
  injectRendererScript(code)
}

let plugin: IPlugin | null = null

async function preparePlugin(p: IPlugin) {
  plugin = p
  if (p.preload) {
    injectApi({ context: 'preload' })
    await import(pathToFileURL(p.preload).href)
  }
}

function setTitle(title: string) {
  if (plugin) {
    if (!isStrBlank(title)) {
      title = `${title} - ${plugin.name}`
    } else {
      title = plugin.name
    }
    document.title = title
  }
}

function builtinOnly<T extends (...args: any[]) => any>(fn: T): T {
  return ((...args: any[]) => {
    if (!plugin?.builtin) return
    return fn(...args)
  }) as T
}

async function saveData(
  files: types.PlainObj<string | Uint8Array>,
  filePath?: string
) {
  return saveDataUtil(files, plugin, filePath)
}

async function loadData(
  filePath?: string
): Promise<types.PlainObj<string | Uint8Array> | undefined> {
  return loadDataUtil(plugin, filePath)
}

const tinkerObj = {
  getTheme: mainObj.getTheme,
  getLanguage: mainObj.getLanguage,
  showOpenDialog: mainObj.showOpenDialog,
  showSaveDialog: mainObj.showSaveDialog,
  showPluginContextMenu: invoke<IpcShowPluginContextMenu>(
    'showPluginContextMenu'
  ),
  getClipboardFilePaths: invoke<IpcGetClipboardFilePaths>(
    'getClipboardFilePaths'
  ),
  captureScreen: invoke<IpcCaptureScreen>('captureScreen'),
  getCaptureSources: invoke<IpcGetCaptureSources>('getCaptureSources'),
  setCaptureSource: invoke<IpcSetCaptureSource>('setCaptureSource'),
  getFileIcon: invoke<IpcGetFileIcon>('pluginGetFileIcon'),
  showNotification: invoke<IpcShowPluginNotification>('showPluginNotification'),
  setBackgroundThrottling: invoke<IpcSetBackgroundThrottling>(
    'setBackgroundThrottling'
  ),
  showDevTools: invoke<IpcShowDevTools>('showDevTools'),
  sendDebuggerCommand: invoke<IpcSendDebuggerCommand>('sendDebuggerCommand'),
  openPlugin: async (id: string) => {
    await invoke<IpcOpenPlugin>('openPlugin')(id, true)
  },
  callMcpTool: invoke<IpcCallMcpTool>('callMcpTool'),
  hasPlugin: invoke<IpcHasPlugin>('hasPlugin'),
  setTitle,
  showItemInPath: mainObj.showItemInFolder,
  openExternal: mainObj.openExternal,
  getAttachedPlugin: invoke<IpcGetAttachedPlugin>('getAttachedPlugin'),
  saveData,
  loadData,
  readFile: nodeObj.readFile,
  writeFile: nodeObj.writeFile,
  rm: fs.promises.rm,
  fstat: async (file: string) => {
    const stats = await fs.promises.stat(file)
    return {
      size: stats.size,
      mtime: stats.mtime,
      atime: stats.atime,
      ctime: stats.ctime,
      isFile: stats.isFile(),
      isDirectory: stats.isDirectory(),
      isSymbolicLink: stats.isSymbolicLink(),
    }
  },
  getPath: mainObj.getPath,
  getPathForFile: (file: File) => webUtils.getPathForFile(file),
  on: mainObj.on,
  runFFmpeg,
  killFFmpeg,
  quitFFmpeg,
  getMediaInfo,
  getDiskUsage,
  killDiskUsage,
  quitDiskUsage,
  startDownload,
  pauseDownload,
  resumeDownload,
  cancelDownload,
  deleteDownload,
  getDownloads,
  attachDownload,
  async getApps() {
    return await mainObj.getApps()
  },
  async getPlugins() {
    const plugins = await mainObj.getPlugins()
    return plugins
      .filter((plugin) => !plugin.marketplace)
      .map((plugin) => ({
        id: plugin.id,
        name: plugin.name,
        description: plugin.description,
        icon: plugin.icon,
        builtin: !!plugin.builtin,
      }))
  },
  getSetting: builtinOnly(mainObj.getSettingsStore),
  setSetting: builtinOnly(mainObj.setSettingsStore),
  clearPluginCache: builtinOnly(
    invoke<IpcClearPluginCache>('clearPluginCache')
  ),
  searchFile,
  killSearchFile,
  quitSearchFile,
  searchText,
  killSearchText,
  quitSearchText,
  callAI,
  callAIStream,
  abortAI,
  getProviderList,
  generateImage,
  editImage,
  abortImage,
  getImageProviderList,
  createTerminal,
  writeTerminal,
  resizeTerminal,
  destroyTerminal,
  onTerminalData,
  onTerminalClose,
  onTerminalInput,
  getTerminalInfo,
  registerShortcut: invoke<IpcRegisterShortcut>('registerShortcut'),
  unregisterShortcut: invoke<IpcUnregisterShortcut>('unregisterShortcut'),
  registerMouse: invoke<IpcRegisterMouse>('registerMouse'),
  unregisterMouse: invoke<IpcUnregisterMouse>('unregisterMouse'),
  registerKeyboard: invoke<IpcRegisterKeyboard>('registerKeyboard'),
  unregisterKeyboard: invoke<IpcUnregisterKeyboard>('unregisterKeyboard'),
  setIgnoreMouseEvents: invoke<IpcSetIgnoreMouseEvents>('setIgnoreMouseEvents'),
  t(key: string) {
    return i18n.t(key)
  },
}

contextBridge.exposeInMainWorld('_tinker', tinkerObj)
window._tinker = tinkerObj

domReady(() => {
  updateTheme()
  injectPluginRenderer()
})
;(async function () {
  const plugin = await tinkerObj.getAttachedPlugin()
  if (plugin) {
    preparePlugin(plugin)
  }
})()

declare global {
  interface Window {
    _tinker: typeof tinkerObj
  }
  const _tinker: typeof tinkerObj
}
