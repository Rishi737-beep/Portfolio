import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

const NAV_ITEMS = ['Projects', 'About', 'Skills', 'Contact']

export function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = e => {
      if (e.key === 'Escape') setOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return (
    <nav aria-label="Primary" className="relative z-30 border-b-2 border-white/20">
      <div className="mx-auto flex w-full max-w-[96rem] items-center justify-between gap-4 px-4 py-4 sm:px-6 md:px-10 md:py-5 lg:px-12">
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="text-[clamp(1.35rem,2.4vw,1.875rem)] font-extrabold leading-none tracking-tight text-white transition-opacity hover:opacity-90"
        >
          Rishi Solanki<span className="text-[var(--sun)]">.</span>
        </a>

        {/* Desktop horizontal navigation */}
        <div className="hidden items-center gap-6 text-[clamp(0.95rem,1.2vw,1.125rem)] font-semibold md:flex lg:gap-8">
          {NAV_ITEMS.map(item => (
            <a
              key={item}
              href={'#' + item.toLowerCase()}
              className="whitespace-nowrap transition-colors hover:text-[var(--sun)]"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Mobile hamburger toggle */}
        <button
          type="button"
          onClick={() => setOpen(prev => !prev)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-md border-2 border-white/40 text-white transition-colors hover:border-[var(--sun)] hover:text-[var(--sun)] md:hidden"
        >
          {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile collapsible menu */}
      <div
        id="mobile-nav"
        hidden={!open}
        className="border-t-2 border-white/20 bg-[var(--blue)] md:hidden"
      >
        <div className="mx-auto flex w-full max-w-[96rem] flex-col px-4 py-2 sm:px-6">
          {NAV_ITEMS.map(item => (
            <a
              key={item}
              href={'#' + item.toLowerCase()}
              onClick={() => setOpen(false)}
              className="border-b border-white/15 py-3.5 text-lg font-semibold text-white transition-colors last:border-b-0 hover:text-[var(--sun)]"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}
