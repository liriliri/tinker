import fixWebmDuration from 'fix-webm-duration'
import each from 'licia/each'
import find from 'licia/find'
import max from 'licia/max'
import now from 'licia/now'

const MIME_TYPES = [
  'video/webm;codecs=vp9,opus',
  'video/webm;codecs=vp8,opus',
  'video/webm;codecs=vp9',
  'video/webm;codecs=vp8',
  'video/webm',
]

const VIDEO_BITS_PER_SECOND = 16_000_000

function pickMimeType() {
  return (
    find(MIME_TYPES, (type) => MediaRecorder.isTypeSupported(type)) ||
    'video/webm'
  )
}

export interface StartOptions {
  /** Capture the system audio together with the video */
  audio?: boolean
  /** Called when the audio track is interrupted while recording */
  onAudioLost?: () => void
}

export interface CaptureResult {
  /** Whether the recording contains a live audio track */
  hasAudio: boolean
}

export default class ScreenRecorder {
  private mediaRecorder: MediaRecorder | null = null
  private chunks: Blob[] = []
  private stream: MediaStream | null = null
  private startedAt = 0
  private audioTrack: MediaStreamTrack | null = null
  private onAudioLost: (() => void) | null = null

  getStream() {
    return this.stream
  }

  private hasAudio() {
    return !!this.audioTrack && this.audioTrack.readyState === 'live'
  }

  async start(
    sourceId: string,
    options: StartOptions = {}
  ): Promise<CaptureResult> {
    this.dispose()

    this.onAudioLost = options.onAudioLost || null

    const stream = await this.captureDisplayMedia(sourceId, !!options.audio)

    this.stream = stream
    this.attachAudioTrack(stream)

    const mimeType = pickMimeType()
    this.mediaRecorder = new MediaRecorder(this.stream, {
      mimeType,
      videoBitsPerSecond: VIDEO_BITS_PER_SECOND,
    })
    this.chunks = []
    this.startedAt = now()

    this.mediaRecorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        this.chunks.push(event.data)
      }
    }

    this.mediaRecorder.start(200)

    return { hasAudio: this.hasAudio() }
  }

  async stop(): Promise<Blob> {
    const recorder = this.mediaRecorder
    if (!recorder) {
      throw new Error('No media recorder')
    }

    const mimeType = recorder.mimeType || 'video/webm'
    const durationMs = max(0, now() - this.startedAt)

    const makeBlob = () => new Blob(this.chunks, { type: mimeType })

    const raw = await new Promise<Blob>((resolve, reject) => {
      recorder.onstop = () => {
        resolve(makeBlob())
      }
      recorder.onerror = () => {
        reject(new Error('Recording error'))
      }

      if (recorder.state !== 'inactive') {
        try {
          recorder.requestData()
        } catch {
          // ignore
        }
        recorder.stop()
      } else {
        resolve(makeBlob())
      }
    })

    this.mediaRecorder = null

    return fixWebmDuration(raw, durationMs, { logger: false })
  }

  dispose() {
    if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
      try {
        this.mediaRecorder.stop()
      } catch {
        // ignore
      }
    }
    this.mediaRecorder = null

    if (this.audioTrack) {
      this.audioTrack.onended = null
      this.audioTrack = null
    }
    this.onAudioLost = null

    if (this.stream) {
      each(this.stream.getTracks(), (track) => track.stop())
      this.stream = null
    }

    this.chunks = []
    this.startedAt = 0
  }

  /**
   * Captures the video and, when requested, the system audio through the
   * standard display media API. The main process grants the loopback audio
   * device, which is the only way to record system sound on macOS and Windows.
   */
  private async captureDisplayMedia(
    sourceId: string,
    audio: boolean
  ): Promise<MediaStream> {
    await tinker.setCaptureSource({ sourceId, audio })

    const stream = await navigator.mediaDevices.getDisplayMedia({
      audio,
      video: {
        width: { max: 3840 },
        height: { max: 2160 },
        frameRate: { max: 60 },
      },
    })

    const audioTrack = stream.getAudioTracks()[0]
    if (audioTrack && audioTrack.readyState === 'ended') {
      stream.removeTrack(audioTrack)
    }

    return stream
  }

  private attachAudioTrack(stream: MediaStream) {
    const track = stream.getAudioTracks()[0]
    if (!track) {
      this.audioTrack = null
      return
    }

    this.audioTrack = track
    track.onended = () => {
      this.audioTrack = null
      this.onAudioLost?.()
    }
  }
}
