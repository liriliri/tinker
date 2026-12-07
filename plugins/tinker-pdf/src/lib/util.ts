import range from 'licia/range'

/**
 * Copy text to the system clipboard.
 *
 * The async clipboard API is rejected when the renderer lost focus, which
 * happens while a native context menu is open, so a synchronous fallback is
 * used to keep the copy action working.
 */
export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (!text) return false

  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return execCopy(text)
  }
}

function execCopy(text: string): boolean {
  const selection = window.getSelection()
  const ranges = selection
    ? range(selection.rangeCount).map((index) => selection.getRangeAt(index))
    : []

  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.top = '-1000px'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()

  let copied = false
  try {
    copied = document.execCommand('copy')
  } catch {
    // The command is rejected when the document is not focused.
  }
  textarea.remove()

  if (selection) {
    selection.removeAllRanges()
    ranges.forEach((range) => selection.addRange(range))
  }

  return copied
}
