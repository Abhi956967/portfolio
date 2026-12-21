'use client'

import { RefreshRouteOnSave } from '@payloadcms/live-preview-react'
import { usePathname, useRouter } from 'next/navigation'

/**
 * Shown only in draft preview: a small bar that says so, with a way out. Inside Studio's live
 * preview it also reloads the page's data each time the form saves.
 */
export function PreviewBar({ serverURL }: { serverURL: string }) {
  const router = useRouter()
  const pathname = usePathname()
  return (
    <>
      <RefreshRouteOnSave refresh={() => router.refresh()} serverURL={serverURL} />
      <p className="fixed bottom-5 left-5 z-50 flex items-center gap-3 rounded-full bg-text py-2 pr-2 pl-4 text-[13px] text-bg shadow-float">
        <span>Draft preview</span>
        {/* A plain link: leaving draft mode needs a full page load. */}
        <a
          href={`/preview/exit?path=${encodeURIComponent(pathname)}`}
          className="rounded-full border border-bg/40 px-3 py-1 hover:bg-bg/15"
        >
          Exit
        </a>
      </p>
    </>
  )
}
