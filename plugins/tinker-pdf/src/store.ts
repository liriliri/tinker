import { makeAutoObservable, reaction } from 'mobx'
import BaseStore, { storage } from 'share/store/Base'
import toast from 'react-hot-toast'
import type { PDFDocumentProxy } from 'pdfjs-dist'
import pdfjsLib from 'pdfjs-dist'
import clamp from 'licia/clamp'
import dataUrl from 'licia/dataUrl'
import convertBin from 'licia/convertBin'
import range from 'licia/range'
import splitPath from 'licia/splitPath'
import i18n from 'i18next'
import { copyTextToClipboard } from './lib/util'

const STORAGE_SIDEBAR_OPEN = 'sidebarOpen'
const STORAGE_SIDEBAR_VIEW = 'sidebarView'

type SidebarView = 'thumbnails' | 'outline'

class Store extends BaseStore {
  pdfDoc: PDFDocumentProxy | null = null
  numPages: number = 0
  currentPage: number = 1

  scale: number = 1.0

  isLoading: boolean = false

  fileName: string = ''

  scrollToPage: number = 0

  containerWidth: number = 0

  userHasZoomed: boolean = false

  sidebarOpen: boolean = true
  sidebarView: SidebarView = 'thumbnails'

  exportProgress: { current: number; total: number } | null = null

  constructor() {
    super()
    makeAutoObservable(this)
    this.loadStorage()
    this.bindEvent()
  }

  private loadStorage() {
    const savedSidebarOpen = storage.get(STORAGE_SIDEBAR_OPEN)
    if (savedSidebarOpen !== undefined) {
      this.sidebarOpen = savedSidebarOpen
    }

    const savedSidebarView = storage.get(STORAGE_SIDEBAR_VIEW)
    if (savedSidebarView === 'thumbnails' || savedSidebarView === 'outline') {
      this.sidebarView = savedSidebarView
    }
  }

  private bindEvent() {
    reaction(
      () => this.fileName,
      (fileName) => {
        tinker.setTitle(fileName || '')
      }
    )
  }

  setPdfDoc(doc: PDFDocumentProxy | null) {
    this.pdfDoc = doc
    if (doc) {
      this.numPages = doc.numPages
      this.currentPage = 1
      this.userHasZoomed = false
    } else {
      this.numPages = 0
      this.currentPage = 1
      this.userHasZoomed = false
    }
  }

  get pages(): number[] {
    return range(1, this.numPages + 1)
  }

  setCurrentPage(page: number) {
    if (page >= 1 && page <= this.numPages) {
      this.currentPage = page
    }
  }

  nextPage() {
    if (this.currentPage < this.numPages) {
      this.currentPage++
      this.scrollToPage = this.currentPage
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--
      this.scrollToPage = this.currentPage
    }
  }

  setScale(scale: number, isUserAction: boolean = false) {
    const newScale = Math.round(scale * 100) / 100
    this.scale = clamp(newScale, 0.5, 3)
    if (isUserAction) {
      this.userHasZoomed = true
    }
  }

  zoomIn() {
    const newScale = this.scale + 0.25
    this.setScale(newScale, true)
  }

  zoomOut() {
    const newScale = this.scale - 0.25
    this.setScale(newScale, true)
  }

  async resetZoom() {
    const fitScale = await this.computeFitScale()
    this.setScale(fitScale, true)
  }

  private async computeFitScale(): Promise<number> {
    if (!this.pdfDoc || this.containerWidth <= 0) return 1.0
    try {
      const page = await this.pdfDoc.getPage(1)
      const viewport = page.getViewport({ scale: 1 })
      const availableWidth = Math.max(this.containerWidth - 32, 1)
      return clamp(availableWidth / viewport.width, 0.5, 1.0)
    } catch {
      return 1.0
    }
  }

  setContainerWidth(width: number) {
    this.containerWidth = width
  }

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen
    storage.set(STORAGE_SIDEBAR_OPEN, this.sidebarOpen)
  }

  setSidebarView(view: SidebarView) {
    this.sidebarView = view
    storage.set(STORAGE_SIDEBAR_VIEW, view)
  }

  setLoading(loading: boolean) {
    this.isLoading = loading
  }

  setFileName(name: string) {
    this.fileName = name
  }

  showError(key: string) {
    toast.error(i18n.t(key))
  }

  async copyText(text: string) {
    if (!text) return

    const copied = await copyTextToClipboard(text)
    if (copied) {
      toast.success(i18n.t('copySuccess'))
    } else {
      this.showError('errorCopy')
    }
  }

  async copyPageText(pageNum: number) {
    const text = await this.getPageText(pageNum)
    if (!text.trim()) {
      this.showError('errorNoText')
      return
    }

    await this.copyText(text)
  }

  /**
   * Extract the text of a page.
   *
   * The text layer only holds the pages that were rendered so far and its DOM
   * is not line structured, so the text is read from the document itself.
   */
  async getPageText(pageNum: number): Promise<string> {
    if (!this.pdfDoc) return ''

    try {
      const page = await this.pdfDoc.getPage(pageNum)
      const content = await page.getTextContent()

      let text = ''
      for (const item of content.items) {
        if (!('str' in item)) continue
        text += item.str
        if (item.hasEOL) text += '\n'
      }
      return text
    } catch (error) {
      console.error('Failed to extract page text:', error)
      return ''
    }
  }

  async loadPdfFile(filePath: string) {
    this.setLoading(true)

    try {
      const fileData = await tinker.readFile(filePath)

      const loadingTask = pdfjsLib.getDocument({ data: fileData })
      const pdfDoc = await loadingTask.promise

      this.setPdfDoc(pdfDoc)
      this.setFileName(splitPath(filePath).name)
    } catch (error) {
      console.error('Error loading PDF:', error)
      this.showError('errorLoadPdf')
    } finally {
      this.setLoading(false)
    }
  }

  async openFileFromFile(file: File) {
    const filePath = tinker.getPathForFile(file)
    if (!filePath) {
      this.showError('errorGetFilePath')
      return
    }

    await this.loadPdfFile(filePath)
  }

  async openFile() {
    try {
      const result = await tinker.showOpenDialog({
        filters: [{ name: 'PDF Files', extensions: ['pdf'] }],
        properties: ['openFile'],
      })

      if (result.canceled || !result.filePaths.length) return

      const filePath = result.filePaths[0]
      await this.loadPdfFile(filePath)
    } catch (error) {
      console.error('Error opening file:', error)
    }
  }

  async exportImages(scale: number) {
    if (!this.pdfDoc) return

    try {
      const result = await tinker.showOpenDialog({
        properties: ['openDirectory'],
      })

      if (result.canceled || !result.filePaths.length) return

      const outputDir = result.filePaths[0]
      const { name, ext } = splitPath(this.fileName)
      const baseName = name.slice(0, name.length - ext.length)
      const total = this.numPages

      this.exportProgress = { current: 0, total }

      for (let pageNum = 1; pageNum <= total; pageNum++) {
        const page = await this.pdfDoc.getPage(pageNum)
        const viewport = page.getViewport({ scale })

        const canvas = document.createElement('canvas')
        const dpr = window.devicePixelRatio || 1
        canvas.width = Math.floor(viewport.width * dpr)
        canvas.height = Math.floor(viewport.height * dpr)
        canvas.style.width = `${Math.floor(viewport.width)}px`
        canvas.style.height = `${Math.floor(viewport.height)}px`

        const ctx = canvas.getContext('2d')!
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

        await page.render({ canvas, canvasContext: ctx, viewport }).promise

        const parsed = dataUrl.parse(canvas.toDataURL('image/png'))!
        const buffer = convertBin(parsed.data, 'Uint8Array')

        const outputPath = `${outputDir}/${baseName}-${pageNum}.png`
        await tinker.writeFile(outputPath, buffer)

        this.exportProgress = { current: pageNum, total }
      }

      toast.success(i18n.t('exportSuccess', { total }))
    } catch (error) {
      console.error('Error exporting images:', error)
      this.showError('errorExport')
    } finally {
      this.exportProgress = null
    }
  }
}

export default new Store()
