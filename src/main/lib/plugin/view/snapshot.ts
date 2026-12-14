import { BrowserWindow, NativeImage, WebContentsView } from 'electron'
import sleep from 'licia/sleep'
import { IPluginViewStill } from 'common/types'
import * as window from 'share/main/lib/window'
import log from 'share/common/log'
import { getAttachedPlugin } from './lifecycle'
import { pluginViews } from './state'

const logger = log('plugin-snapshot')

/** Upper limit of the pixels of a captured still */
const MAX_STILL_PIXELS = 16_000_000

/** Retry the capture when the plugin page has not painted yet */
const CAPTURE_RETRY = 2
const CAPTURE_RETRY_DELAY = 150

interface IPluginViewTarget {
  view: WebContentsView
  win: BrowserWindow
}

let hidden: IPluginViewTarget | null = null

function getMainPluginView(): IPluginViewTarget | null {
  const win = window.getWin('main')
  if (!win || win.isDestroyed()) {
    return null
  }

  const plugin = getAttachedPlugin(win)
  if (!plugin) {
    return null
  }

  const entry = pluginViews[plugin.id]
  if (!entry?.view || entry.view.webContents.isDestroyed()) {
    return null
  }

  return { view: entry.view, win }
}

function toStillDataUrl(image: NativeImage) {
  const { width, height } = image.getSize()
  if (width * height > MAX_STILL_PIXELS) {
    const ratio = Math.sqrt(MAX_STILL_PIXELS / (width * height))
    image = image.resize({
      width: Math.max(1, Math.round(width * ratio)),
      height: Math.max(1, Math.round(height * ratio)),
      quality: 'good',
    })
  }
  return image.toDataURL()
}

/**
 * Capture the still of the plugin view attached to the main window.
 *
 * The native view is not hidden here, the caller hides it after the still
 * has been painted, so that the plugin page never flickers.
 */
export async function capturePluginView(): Promise<IPluginViewStill | null> {
  const target = getMainPluginView()
  if (!target) {
    return null
  }

  // A hidden window has no surface to capture, and nobody would see the
  // toast anyway.
  if (!target.win.isVisible()) {
    return null
  }

  const { view } = target
  let dataUrl: string | null = null

  for (let i = 0; i < CAPTURE_RETRY; i++) {
    if (i > 0) {
      await sleep(CAPTURE_RETRY_DELAY)
    }

    try {
      const image = await view.webContents.capturePage()
      if (image.isEmpty()) {
        logger.warn('capture empty plugin view')
        continue
      }
      dataUrl = toStillDataUrl(image)
      break
    } catch (e) {
      logger.error('capture plugin view failed', e)
    }
  }

  const { x, y } = view.getBounds()
  return { dataUrl, bounds: { x, y } }
}

/**
 * Hide the plugin view of the main window, so that the dom of the main
 * window can be drawn on top of it.
 */
export function hidePluginView() {
  const target = getMainPluginView()
  if (!target) {
    return
  }

  hidden = { view: target.view, win: target.win }
  target.view.setVisible(false)

  // The dom of the main window takes the keyboard focus, but only when
  // the window is focused already, otherwise the toast would steal it.
  if (target.win.isFocused()) {
    target.win.webContents.focus()
  }
}

/**
 * Restore the plugin view that was hidden before.
 */
export function showPluginView() {
  const entry = hidden
  hidden = null
  if (!entry || entry.view.webContents.isDestroyed()) {
    return
  }

  entry.view.setVisible(true)
  if (!entry.win.isDestroyed() && entry.win.isFocused()) {
    entry.view.webContents.focus()
  }
}
