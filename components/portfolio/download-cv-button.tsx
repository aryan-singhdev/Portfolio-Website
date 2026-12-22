'use client'

import { useState, type MouseEvent } from 'react'
import { Download, LoaderCircle } from 'lucide-react'

type DownloadCvButtonProps = {
  href: string
  fileName: string
}

export function DownloadCvButton({ href, fileName }: DownloadCvButtonProps) {
  const [isDownloading, setIsDownloading] = useState(false)

  // Embedded previews block `download` links and reopen the URL without the session,
  // so fetch the PDF in-page and save it from a blob URL instead.
  async function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault()
    if (isDownloading) return
    setIsDownloading(true)
    try {
      const response = await fetch(href, { credentials: 'same-origin' })
      if (!response.ok) throw new Error(`Request failed with ${response.status}`)
      const blobUrl = URL.createObjectURL(await response.blob())
      const link = document.createElement('a')
      link.href = blobUrl
      link.download = fileName
      document.body.appendChild(link)
      link.click()
      link.remove()
      setTimeout(() => URL.revokeObjectURL(blobUrl), 1000)
    } catch {
      window.open(href, '_blank', 'noopener')
    } finally {
      setIsDownloading(false)
    }
  }

  return (
    <a
      href={href}
      download={fileName}
      onClick={handleClick}
      aria-busy={isDownloading}
      className="group flex items-center justify-between bg-panel-foreground px-6 py-5 text-sm font-bold tracking-[0.25em] text-panel uppercase transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-panel-foreground"
    >
      {isDownloading ? 'Downloading…' : 'Download CV'}
      {isDownloading ? (
        <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
      ) : (
        <Download className="size-5 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
      )}
    </a>
  )
}
