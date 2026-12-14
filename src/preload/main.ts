import {
  IpcClosePlugin,
  IpcDetachPlugin,
  IpcDragMain,
  IpcExportPluginData,
  IpcGetApps,
  IpcGetPlugins,
  IpcImportPluginData,
  IpcClearPluginData,
  IpcInstallPlugin,
  IpcUninstallPlugin,
  IpcCheckPluginUpdate,
  IpcGetRunningPlugins,
  IpcCreatePluginShortcut,
  IpcOpenApp,
  IpcOpenPlugin,
  IpcPluginRecorderError,
  IpcPluginRecorderStarted,
  IpcPluginRecorderStopped,
  IpcReopenPlugin,
  IpcTogglePluginDevtools,
  IpcCapturePluginView,
  IpcHidePluginView,
  IpcShowPluginView,
} from 'common/types'
import { IpcGetStore, IpcSetStore } from 'share/common/types'
import mainObj from 'share/preload/main'
import { invoke } from 'share/preload/util'

export default Object.assign(mainObj, {
  dragMain: invoke<IpcDragMain>('dragMain'),
  getPlugins: invoke<IpcGetPlugins>('getPlugins'),
  openPlugin: invoke<IpcOpenPlugin>('openPlugin'),
  closePlugin: invoke<IpcClosePlugin>('closePlugin'),
  detachPlugin: invoke<IpcDetachPlugin>('detachPlugin'),
  reopenPlugin: invoke<IpcReopenPlugin>('reopenPlugin'),
  togglePluginDevtools: invoke<IpcTogglePluginDevtools>('togglePluginDevtools'),
  getApps: invoke<IpcGetApps>('getApps'),
  openApp: invoke<IpcOpenApp>('openApp'),
  createPluginShortcut: invoke<IpcCreatePluginShortcut>('createPluginShortcut'),
  exportPluginData: invoke<IpcExportPluginData>('exportPluginData'),
  importPluginData: invoke<IpcImportPluginData>('importPluginData'),
  clearPluginData: invoke<IpcClearPluginData>('clearPluginData'),
  preparePluginView: invoke('preparePluginView'),
  getRunningPlugins: invoke<IpcGetRunningPlugins>('getRunningPlugins'),
  installPlugin: invoke<IpcInstallPlugin>('installPlugin'),
  uninstallPlugin: invoke<IpcUninstallPlugin>('uninstallPlugin'),
  checkPluginUpdate: invoke<IpcCheckPluginUpdate>('checkPluginUpdate'),
  pluginRecorderStarted: invoke<IpcPluginRecorderStarted>(
    'pluginRecorderStarted'
  ),
  pluginRecorderStopped: invoke<IpcPluginRecorderStopped>(
    'pluginRecorderStopped'
  ),
  pluginRecorderError: invoke<IpcPluginRecorderError>('pluginRecorderError'),
  getMainStore: invoke<IpcGetStore>('getMainStore'),
  setMainStore: invoke<IpcSetStore>('setMainStore'),
  capturePluginView: invoke<IpcCapturePluginView>('capturePluginView'),
  hidePluginView: invoke<IpcHidePluginView>('hidePluginView'),
  showPluginView: invoke<IpcShowPluginView>('showPluginView'),
})
