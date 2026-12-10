const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-white/15 pt-8 pb-24 md:pb-8">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-3 px-4 text-xs text-[#A1A1AA] sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <p>
          <span className="font-heading font-medium text-white">BaseTech</span>{' '}
          · © {CURRENT_YEAR}
        </p>
        <p className="font-mono text-[11px] text-[#A1A1AA]">
          Desarrollado por NIRA
        </p>
      </div>
    </footer>
  )
}
