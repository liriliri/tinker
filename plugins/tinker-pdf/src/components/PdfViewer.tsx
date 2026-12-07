import { observer } from 'mobx-react-lite'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import toInt from 'licia/toInt'
import SharePdfViewer from 'share/components/PdfViewer'
import FileOpen from 'share/components/FileOpen'
import { showContextMenu } from 'share/components/ContextMenu'
import store from '../store'

function selectAllText() {
  const layers = document.querySelectorAll<HTMLElement>('.textLayer')
  if (layers.length === 0) return

  const range = document.createRange()
  range.setStartBefore(layers[0])
  range.setEndAfter(layers[layers.length - 1])

  const selection = window.getSelection()
  if (!selection) return
  selection.removeAllRanges()
  selection.addRange(range)
}

export default observer(function PdfViewer() {
  const { t } = useTranslation()

  useEffect(() => {
    const handleContextMenu = (event: MouseEvent) => {
      const target = event.target
      if (!(target instanceof Element)) return

      const pageEl = target.closest<HTMLElement>('[data-page-number]')
      if (!pageEl) return

      const pageNum = toInt(pageEl.dataset.pageNumber)
      if (!pageNum) return

      // The native menu knows nothing about the document, so it is replaced by
      // a menu that can copy the selected or the whole page text.
      event.preventDefault()

      const selection = window.getSelection()?.toString() || ''

      showContextMenu(event.clientX, event.clientY, [
        {
          label: t('copySelection'),
          enabled: selection.length > 0,
          click: () => store.copyText(selection),
        },
        {
          label: t('copyPageText'),
          click: () => store.copyPageText(pageNum),
        },
        {
          label: t('selectAllText'),
          click: selectAllText,
        },
      ])
    }

    document.addEventListener('contextmenu', handleContextMenu)
    return () => document.removeEventListener('contextmenu', handleContextMenu)
  }, [t])

  return (
    <SharePdfViewer
      className="flex-1"
      pdfDoc={store.pdfDoc}
      loading={store.isLoading}
      empty={
        <FileOpen
          onOpenFile={(file) => store.openFileFromFile(file)}
          openTitle={t('openTitle')}
          accept=".pdf"
          fileName={store.fileName}
        />
      }
      scale={store.scale}
      onScaleChange={(scale, isUserAction) =>
        store.setScale(scale, isUserAction)
      }
      userHasZoomed={store.userHasZoomed}
      onCurrentPageChange={(page) => store.setCurrentPage(page)}
      scrollToPage={store.scrollToPage}
      enableTextSelection
      enableKeyboardShortcuts
      onPrevPage={() => store.prevPage()}
      onNextPage={() => store.nextPage()}
      onZoomIn={() => store.zoomIn()}
      onZoomOut={() => store.zoomOut()}
      onResetZoom={() => store.resetZoom()}
      onContainerWidthChange={(width) => store.setContainerWidth(width)}
    />
  )
})
