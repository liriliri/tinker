import {
  IApp,
  IPlugin,
  IPluginStates,
  IRunningPlugin,
  isPluginCategory,
  PluginCategoryFilter,
} from 'common/types'
import { action, computed, makeObservable, observable, runInAction } from 'mobx'
import BaseStore from 'share/renderer/store/BaseStore'
import contain from 'licia/contain'
import lowerCase from 'licia/lowerCase'
import find from 'licia/find'
import trim from 'licia/trim'
import isArr from 'licia/isArr'
import isObj from 'licia/isObj'
import unique from 'licia/unique'
import LocalStore from 'licia/LocalStore'
import pkg from '../../../package.json'
import { sortByName, pinyinMatch, setMainStore } from './lib/util'
import { notify, confirm, alert } from './lib/overlay'
import { t } from 'common/util'

const storage = new LocalStore('main')
const STORAGE_KEY_PLUGINS = 'plugins'
const STORAGE_KEY_APPS = 'apps'
const STORAGE_KEY_CATEGORY = 'category'

class Store extends BaseStore {
  plugins: IPlugin[] = []
  apps: IApp[] = []
  visiblePlugins: IPlugin[] = []
  visibleApps: IApp[] = []
  plugin: IPlugin | null = null
  filter = ''
  category: PluginCategoryFilter = 'all'
  pluginStates: IPluginStates = {}
  installingPlugins: Set<string> = new Set()
  showMarketplace: boolean = true
  searchLocalApps: boolean = false
  runningPlugins: Record<string, { background: boolean }> = {}
  constructor() {
    super()

    makeObservable(this, {
      visiblePlugins: observable,
      visibleApps: observable,
      filter: observable,
      category: observable,
      plugin: observable,
      pluginStates: observable,
      installingPlugins: observable,
      showMarketplace: observable,
      searchLocalApps: observable,
      runningPlugins: observable,
      setFilter: action,
      setCategory: action,
      showCategoryTabs: computed,
      hidePlugin: action,
      unhidePlugin: action,
      pinPlugin: action,
      unpinPlugin: action,
      setPluginAutoDetach: action,
      unsetPluginAutoDetach: action,
      setPluginRunInBackground: action,
      unsetPluginRunInBackground: action,
      setPluginRunAtStartup: action,
      unsetPluginRunAtStartup: action,
      setRunningPlugins: action,
    })

    this.loadCache()
    this.loadCategory()
    this.loadPluginStates()
    this.loadRunningPlugins()
    main.preparePluginView()
    this.refresh()
    this.bindEvent()
  }
  setFilter(filter: string) {
    this.filter = filter
    this.applyFilter()
  }
  setCategory(category: PluginCategoryFilter) {
    this.category = category
    storage.set(STORAGE_KEY_CATEGORY, category)
    this.applyFilter()
  }
  get showCategoryTabs() {
    return !this.plugin && !trim(this.filter)
  }
  openPlugin(id: string, detached = false) {
    const plugin = this.getPlugin(id)
    if (!plugin) {
      return
    }

    if (plugin.marketplace) {
      this.installAndOpenPlugin(plugin, detached)
      return
    }

    main.openPlugin(id, detached).then((opened) => {
      if (opened) {
        if (!detached) {
          runInAction(() => {
            this.plugin = plugin
          })
        } else {
          main.closeWin()
        }
      }
    })
  }
  async installAndOpenPlugin(plugin: IPlugin, detached = false) {
    if (this.installingPlugins.has(plugin.id)) return

    const confirmed = await confirm(
      t('installPluginConfirm', { name: plugin.name })
    )
    if (!confirmed) return

    runInAction(() => {
      this.installingPlugins = new Set([...this.installingPlugins, plugin.id])
    })

    try {
      await main.installPlugin(plugin.id)
      await this.refresh(true)
      runInAction(() => {
        const next = new Set(this.installingPlugins)
        next.delete(plugin.id)
        this.installingPlugins = next
      })
      if (!detached && this.plugin) return
      this.openPlugin(plugin.id, detached)
    } catch {
      runInAction(() => {
        const next = new Set(this.installingPlugins)
        next.delete(plugin.id)
        this.installingPlugins = next
      })
      await alert(t('installPluginErr'))
    }
  }
  async uninstallUserPlugin(plugin: IPlugin) {
    const confirmed = await confirm(
      t('uninstallPluginConfirm', { name: plugin.name })
    )
    if (!confirmed) return

    const running = this.isPluginRunning(plugin.id)
    if (running) {
      await main.closePlugin(plugin.id, true)
    }
    if (this.plugin?.id === plugin.id) {
      this.closePlugin()
    }

    try {
      await main.uninstallPlugin(plugin.id)
      await this.refresh(true)
    } catch {
      await alert(t('uninstallPluginErr'))
    }
  }
  async checkPluginUpdate(plugin: IPlugin) {
    try {
      const latestVersion = await main.checkPluginUpdate(plugin.id)
      if (latestVersion) {
        const confirmed = await confirm(
          t('pluginUpdateAvailable', { version: latestVersion })
        )
        if (!confirmed) return
        try {
          await main.installPlugin(plugin.id)
          await this.refresh(true)
          notify(t('updatePluginSuccess'), { icon: 'success' })
        } catch {
          notify(t('updatePluginErr'), { icon: 'error' })
        }
      } else {
        notify(t('pluginUpToDate'), { icon: 'success' })
      }
    } catch {
      notify(t('updatePluginErr'), { icon: 'error' })
    }
  }
  openApp(path: string) {
    main.openApp(path)
    main.closeWin()
  }
  reopenPlugin() {
    if (!this.plugin) {
      return
    }
    main.reopenPlugin(this.plugin.id)
  }
  closePlugin() {
    if (!this.plugin) {
      return
    }
    main.closePlugin(this.plugin.id)
  }
  closeRunningPlugin(id: string) {
    return main.closePlugin(id, true)
  }
  async closeAllRunningPlugins() {
    const ids = Object.keys(this.runningPlugins)
    for (const id of ids) {
      await main.closePlugin(id, true)
    }
  }
  private onPluginClosed() {
    preload.setTitle(pkg.productName)
    main.preparePluginView()
    this.plugin = null
    this.setFilter('')
  }
  detachPlugin() {
    if (!this.plugin) {
      return
    }
    main.detachPlugin(this.plugin.id).then(() => {
      this.plugin = null
      main.closeWin()
    })
  }
  togglePluginDevtools() {
    if (!this.plugin) {
      return
    }
    main.togglePluginDevtools(this.plugin.id)
  }
  hidePlugin(id: string) {
    this.pluginStates = {
      ...this.pluginStates,
      [id]: { ...this.pluginStates[id], hidden: true },
    }
    this.applyFilter()
    setMainStore('pluginStates', this.pluginStates)
  }
  unhidePlugin(id: string) {
    const state = { ...this.pluginStates[id] }
    delete state.hidden
    this.pluginStates = { ...this.pluginStates, [id]: state }
    this.applyFilter()
    setMainStore('pluginStates', this.pluginStates)
  }
  isPluginHidden(id: string) {
    return !!this.pluginStates[id]?.hidden
  }
  pinPlugin(id: string) {
    this.pluginStates = {
      ...this.pluginStates,
      [id]: { ...this.pluginStates[id], pinned: true },
    }
    this.applyFilter()
    setMainStore('pluginStates', this.pluginStates)
  }
  unpinPlugin(id: string) {
    const state = { ...this.pluginStates[id] }
    delete state.pinned
    this.pluginStates = { ...this.pluginStates, [id]: state }
    this.applyFilter()
    setMainStore('pluginStates', this.pluginStates)
  }
  isPluginPinned(id: string) {
    const plugin = this.getPlugin(id)
    if (plugin?.marketplace) {
      return false
    }
    return !!this.pluginStates[id]?.pinned
  }
  setPluginAutoDetach(id: string) {
    this.pluginStates = {
      ...this.pluginStates,
      [id]: { ...this.pluginStates[id], autoDetach: true },
    }
    setMainStore('pluginStates', this.pluginStates)
  }
  unsetPluginAutoDetach(id: string) {
    const state = { ...this.pluginStates[id] }
    delete state.autoDetach
    this.pluginStates = { ...this.pluginStates, [id]: state }
    setMainStore('pluginStates', this.pluginStates)
  }
  isPluginAutoDetach(id: string) {
    return !!this.pluginStates[id]?.autoDetach
  }
  setPluginRunInBackground(id: string) {
    this.pluginStates = {
      ...this.pluginStates,
      [id]: { ...this.pluginStates[id], runInBackground: true },
    }
    setMainStore('pluginStates', this.pluginStates)
  }
  unsetPluginRunInBackground(id: string) {
    const state = { ...this.pluginStates[id] }
    delete state.runInBackground
    delete state.runAtStartup
    this.pluginStates = { ...this.pluginStates, [id]: state }
    setMainStore('pluginStates', this.pluginStates)
    if (this.isPluginRunning(id, true)) {
      main.closePlugin(id, true)
    }
  }
  setPluginRunAtStartup(id: string) {
    this.pluginStates = {
      ...this.pluginStates,
      [id]: { ...this.pluginStates[id], runAtStartup: true },
    }
    setMainStore('pluginStates', this.pluginStates)
  }
  unsetPluginRunAtStartup(id: string) {
    const state = { ...this.pluginStates[id] }
    delete state.runAtStartup
    this.pluginStates = { ...this.pluginStates, [id]: state }
    setMainStore('pluginStates', this.pluginStates)
  }
  isPluginRunAtStartup(id: string) {
    return !!this.pluginStates[id]?.runAtStartup
  }
  isPluginRunning(id: string, backgroundOnly?: boolean) {
    const entry = this.runningPlugins[id]
    if (!entry) {
      return false
    }
    return backgroundOnly ? entry.background : true
  }
  setRunningPlugins(plugins: IRunningPlugin[]) {
    const next: Record<string, { background: boolean }> = {}
    for (const plugin of plugins) {
      next[plugin.id] = { background: plugin.background }
    }
    this.runningPlugins = next
  }
  isPluginRunInBackground(id: string) {
    return !!this.pluginStates[id]?.runInBackground
  }
  async refresh(force = false) {
    const searchLocalApps = await main.getSettingsStore('searchLocalApps')
    const showMarketplace = await main.getSettingsStore('showMarketplace')
    const enabled = searchLocalApps === true
    const [plugins, apps] = await Promise.all([
      main.getPlugins(force),
      enabled ? main.getApps(force) : [],
    ])
    runInAction(() => {
      this.showMarketplace = showMarketplace !== false
      this.searchLocalApps = enabled
      this.plugins = sortByName(plugins)
      this.setApps(apps)
      if (!enabled && this.category === 'apps') {
        this.category = 'all'
        storage.set(STORAGE_KEY_CATEGORY, 'all')
      }
      this.applyFilter()
    })
    this.saveCache()
  }
  private getPlugin(id: string) {
    return find(this.plugins, (plugin) => plugin.id === id)
  }
  private applyFilter() {
    const filter = trim(this.filter)
    if (!filter) {
      if (this.category === 'apps') {
        this.visiblePlugins = []
        this.visibleApps = this.apps
        return
      }
      if (this.category === 'pinned') {
        const pinned = this.plugins.filter(
          (plugin) =>
            !plugin.marketplace &&
            !this.pluginStates[plugin.id]?.hidden &&
            this.pluginStates[plugin.id]?.pinned
        )
        this.visiblePlugins = pinned
        this.visibleApps = []
        return
      }
      const filtered = this.plugins.filter((plugin) => {
        if (this.pluginStates[plugin.id]?.hidden) {
          return false
        }
        if (this.category !== 'all' && plugin.category !== this.category) {
          return false
        }
        return true
      })
      this.visiblePlugins = this.sortVisiblePlugins(
        filtered,
        this.showMarketplace
      )
      this.visibleApps = this.category === 'all' ? this.apps : []
      return
    }

    const lowerFilter = lowerCase(filter).replace(/-/g, '')
    const matched = this.plugins.filter(
      (plugin) =>
        pinyinMatch(plugin.name, filter) ||
        contain(plugin.id.replace(/-/g, ''), lowerFilter)
    )
    this.visiblePlugins = this.sortVisiblePlugins(matched, true)
    this.visibleApps = this.apps.filter((app) => pinyinMatch(app.name, filter))
  }
  private setApps(apps: IApp[]) {
    this.apps = unique(sortByName(apps), (a, b) => a.path === b.path)
  }
  private sortVisiblePlugins(plugins: IPlugin[], includeMarketplace: boolean) {
    const installed = plugins.filter((plugin) => !plugin.marketplace)
    const marketplace = includeMarketplace
      ? plugins.filter((plugin) => plugin.marketplace)
      : []
    const pinned = installed.filter(
      (plugin) => this.pluginStates[plugin.id]?.pinned
    )
    const unpinned = installed.filter(
      (plugin) => !this.pluginStates[plugin.id]?.pinned
    )
    return [...pinned, ...unpinned, ...marketplace]
  }
  private loadCategory() {
    const category = storage.get(STORAGE_KEY_CATEGORY)
    if (category === 'apps') {
      if (this.searchLocalApps) {
        this.category = 'apps'
        this.applyFilter()
      }
      return
    }
    if (
      category === 'all' ||
      category === 'pinned' ||
      isPluginCategory(category)
    ) {
      this.category = category
      this.applyFilter()
    }
  }
  private async loadPluginStates() {
    const plugins = await main.getMainStore('pluginStates')
    if (isObj(plugins)) {
      runInAction(() => {
        this.pluginStates = plugins
        this.applyFilter()
      })
    }
  }
  private async loadRunningPlugins() {
    const plugins = await main.getRunningPlugins()
    runInAction(() => {
      this.setRunningPlugins(plugins)
    })
  }
  private bindEvent() {
    main.on('updatePluginTitle', (title: string) => {
      if (this.plugin) {
        runInAction(() => (this.filter = title))
      }
    })
    main.on('runningPluginsChanged', (plugins: IRunningPlugin[]) => {
      runInAction(() => {
        this.setRunningPlugins(plugins)
      })
    })
    main.on('pluginClosed', (id: string) => {
      if (this.plugin?.id === id) {
        this.onPluginClosed()
      }
    })
  }
  private loadCache() {
    const plugins = storage.get(STORAGE_KEY_PLUGINS)
    const apps = storage.get(STORAGE_KEY_APPS)
    if (!isArr(plugins) || !isArr(apps)) {
      return
    }
    runInAction(() => {
      this.plugins = sortByName(plugins)
      this.setApps(apps)
      this.searchLocalApps = apps.length > 0
      this.applyFilter()
    })
  }
  private saveCache() {
    storage.set({
      [STORAGE_KEY_PLUGINS]: this.plugins,
      [STORAGE_KEY_APPS]: this.apps,
    })
  }
}

export default new Store()
