import {
  IpcCaptureScreen,
  IpcGetCaptureSources,
  ISetCaptureSourceOptions,
} from 'common/types'
import { clipboard, desktopCapturer, session, webContents } from 'electron'
import type { WebFrameMain } from 'electron'
import isMac from 'licia/isMac'
import isWindows from 'licia/isWindows'
import startWith from 'licia/startWith'
import log from 'share/common/log'
import { exec, resolveResources } from 'share/main/lib/util'
import { imageDataUrl, loadMod } from '../util'
import { execFile } from 'child_process'
import { PLUGIN_PARTITION } from './view/state'

const THUMBNAIL_SIZE = { width: 320, height: 320 }

const logger = log('screen')

type NodeMacPermissions = {
  getAuthStatus: (type: string) => string
  askForScreenCaptureAccess: (openPreferences?: boolean) => void
}

let nodeMacPermissions: NodeMacPermissions | null = null

async function ensureScreenCaptureAccess() {
  if (!isMac) return

  if (!nodeMacPermissions) {
    nodeMacPermissions = await loadMod('node-mac-permissions')
  }
  if (!nodeMacPermissions) return

  const status = nodeMacPermissions.getAuthStatus('screen')
  if (status === 'authorized') return

  nodeMacPermissions.askForScreenCaptureAccess(status !== 'not determined')
}

export const captureScreen: IpcCaptureScreen = async () => {
  if (isMac) {
    await exec('screencapture -i -r -c')
    const image = clipboard.readImage()
    if (!image.isEmpty()) {
      return image.toDataURL()
    }
  } else if (isWindows) {
    const exePath = resolveResources('ScreenCapture.exe')
    return new Promise((resolve) => {
      const screenCapture = execFile(exePath)
      screenCapture.on('exit', (code) => {
        if (code) {
          const image = clipboard.readImage()
          if (!image.isEmpty()) {
            return resolve(image.toDataURL())
          }
        }

        resolve('')
      })
    })
  }

  return ''
}

export const getCaptureSources: IpcGetCaptureSources = async (options = {}) => {
  await ensureScreenCaptureAccess()

  const sources = await desktopCapturer.getSources({
    types: options.types ?? ['screen', 'window'],
    thumbnailSize: THUMBNAIL_SIZE,
    fetchWindowIcons: true,
  })

  return sources.map((source) => ({
    id: source.id,
    name: source.name,
    type: startWith(source.id, 'screen:') ? 'screen' : 'window',
    thumbnail: imageDataUrl(source.thumbnail),
    appIcon: imageDataUrl(source.appIcon),
  }))
}

/** Capture source requested by each web content, keyed by its id */
const pending = new Map<number, ISetCaptureSourceOptions>()

/**
 * Resolves the web content owning the given frame.
 *
 * Frames must not be matched by `routingId`: it is allocated per render
 * process, so frames from different sessions collide.
 */
function findWebContentsId(frame: WebFrameMain | null): number | undefined {
  if (!frame) return undefined
  return webContents.fromFrame(frame)?.id
}

export function setCaptureSource(
  webContentsId: number,
  options: ISetCaptureSourceOptions
) {
  for (const id of pending.keys()) {
    if (!webContents.fromId(id)) {
      pending.delete(id)
    }
  }
  pending.set(webContentsId, options)
}

export function init() {
  const pluginSession = session.fromPartition(PLUGIN_PARTITION)

  pluginSession.setDisplayMediaRequestHandler(
    async (request, callback) => {
      const id = findWebContentsId(request.frame)
      const options = id === undefined ? undefined : pending.get(id)

      if (id === undefined || !options) {
        logger.warn('display media request without a capture source')
        callback({})
        return
      }
      pending.delete(id)

      try {
        const sources = await desktopCapturer.getSources({
          types: ['screen', 'window'],
        })
        const source = sources.find((item) => item.id === options.sourceId)
        if (!source) {
          logger.warn('capture source not found', options.sourceId)
          callback({})
          return
        }
        callback({
          video: source,
          audio: options.audio ? 'loopback' : undefined,
        })
      } catch (err) {
        logger.error('failed to grant display media', err)
        callback({})
      }
    },
    { useSystemPicker: false }
  )
}
