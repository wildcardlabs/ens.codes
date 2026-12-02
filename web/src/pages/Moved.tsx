import { ArrowRight } from 'lucide-react'
import { Logo } from '@/components/ds/Wordmark'
import { buttonVariants } from '@/components/ui/button'
import { SITE_URL } from '@/lib/site'

/** The site's old address. It shows only the page below, never the app. */
export const OLD_HOSTS = ['ens.codes', 'www.ens.codes']

/**
 * What the old address shows instead of the app: a note that the site has moved, and a link to the
 * same page there. The link keeps the path and the fragment, so a redeem link (whose code is in the
 * fragment) still opens that code. It is a link, not a redirect, on purpose: the old address is still
 * on some blocklists, and scanners that follow redirects pass a listing on to where they lead.
 */
export function Moved() {
  const path = location.pathname === '/' ? '' : location.pathname
  const target = `${SITE_URL}${path}${location.search}${location.hash}`
  return (
    <main className="grid min-h-dvh place-items-center px-5 py-16">
      <div className="w-full max-w-[420px]">
        <Logo className="h-[34px]" />
        <h1 className="t-page mt-8">We’ve moved to enscodes.com.</h1>
        <p className="mt-4 text-[17px] leading-[1.55] text-body">
          ens.codes is now enscodes.com. It’s the same site and the same contract, and every claim code works there as it did here.
        </p>
        <a href={target} className={buttonVariants({ size: 'lg', className: 'mt-8' })}>
          Go to enscodes.com
          <ArrowRight aria-hidden="true" />
        </a>
      </div>
    </main>
  )
}

/** Keep search engines from listing the old address's pages. */
export function hideFromSearch() {
  document.title = 'We’ve moved to enscodes.com'
  document.querySelector('meta[name="robots"]')?.remove()
  document.head.append(Object.assign(document.createElement('meta'), { name: 'robots', content: 'noindex' }))
}
