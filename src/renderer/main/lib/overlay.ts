import sleep from 'licia/sleep'
import LunaModal from 'luna-modal'
import { action, computed, makeObservable, observable } from 'mobx'
import { INotifyOptions } from 'luna-notification'
import { notify as notifyLocal } from 'share/renderer/lib/util'
import { IPluginViewStill } from 'common/types'

const NOTIFY_DURATION = 2000
/** Keep the still a little longer than the toast, so that it never
 * disappears behind the plugin view */
const NOTIFY_BUFFER = 50
/** Max time to wait for the still to be painted */
const PAINT_TIMEOUT = 300

const origAlert = LunaModal.alert.bind(LunaModal)
const origConfirm = LunaModal.confirm.bind(LunaModal)

type ElementTimingEntry = PerformanceEntry & { url?: string }

/**
 * The layer above the plugin page. The native plugin view always paints
 * above the dom, so it is hidden while the overlay is up and a still of it
 * stands in.
 */
class Overlay {
  still: IPluginViewStill | null = null
  private painted = false
  private paintedResolver: (() => void) | null = null
  private observer?: PerformanceObserver
  /** Number of overlays sharing the still */
  private count = 0

  constructor() {
    makeObservable<this, 'setStill' | 'clearStill'>(this, {
      still: observable,
      active: computed,
      setStill: action,
      clearStill: action,
    })

    this.observePaint()
  }

  get active() {
    return !!this.still
  }

  /** Hide the plugin view, its still takes over */
  async freeze() {
    if (this.count > 0) {
      this.count++
      return
    }

    const still = await main.capturePluginView()
    if (!still) {
      return
    }

    this.setStill(still)

    // The native view may only hide once the still has been painted
    if (still.dataUrl) {
      await this.waitPainted()
    }

    await main.hidePluginView()
    this.count = 1
  }

  /** Restore the plugin view */
  async thaw() {
    if (this.count <= 0) {
      return
    }

    this.count--
    if (this.count > 0) {
      return
    }

    await main.showPluginView()
    this.clearStill()
  }

  private setStill(still: IPluginViewStill) {
    this.still = still
    this.painted = false
  }

  private clearStill() {
    this.still = null
    this.painted = false
  }

  /**
   * Element Timing reports the frame that presents the still, the native
   * view may only hide after that frame.
   */
  private observePaint() {
    if (typeof PerformanceObserver === 'undefined') {
      return
    }

    try {
      this.observer = new PerformanceObserver((list) => {
        const url = this.still?.dataUrl
        if (!url) {
          return
        }

        const painted = list
          .getEntries()
          .some((entry) => (entry as ElementTimingEntry).url === url)

        if (painted) {
          this.markPainted()
        }
      })

      this.observer.observe({ type: 'element' })
    } catch {
      this.observer = undefined
    }
  }

  private markPainted() {
    if (this.painted) {
      return
    }

    this.painted = true
    const resolver = this.paintedResolver
    this.paintedResolver = null
    resolver?.()
  }

  private waitPainted(timeout = PAINT_TIMEOUT): Promise<void> {
    if (this.painted) {
      return Promise.resolve()
    }

    return new Promise((resolve) => {
      const timer = setTimeout(() => {
        this.paintedResolver = null
        resolve()
      }, timeout)

      this.paintedResolver = () => {
        clearTimeout(timer)
        resolve()
      }
    })
  }
}

export const overlay = new Overlay()

async function withOverlay<T>(fn: () => Promise<T>): Promise<T> {
  await overlay.freeze()
  try {
    return await fn()
  } finally {
    await overlay.thaw()
  }
}

function blurActiveElement() {
  const active = document.activeElement
  if (active instanceof HTMLElement) {
    active.blur()
  }
}

/**
 * Show a toast above the plugin page.
 */
export async function notify(content: string, options?: INotifyOptions) {
  return withOverlay(async () => {
    notifyLocal(content, options)
    await sleep((options?.duration ?? NOTIFY_DURATION) + NOTIFY_BUFFER)
  })
}

/**
 * Show a confirm modal above the plugin page.
 */
export async function confirm(message: string): Promise<boolean> {
  return withOverlay(async () => {
    blurActiveElement()
    return await origConfirm(message)
  })
}

/**
 * Show an alert modal above the plugin page.
 */
export async function alert(message: string): Promise<void> {
  await withOverlay(async () => {
    blurActiveElement()
    await origAlert(message)
  })
}

LunaModal.alert = alert
LunaModal.confirm = confirm
