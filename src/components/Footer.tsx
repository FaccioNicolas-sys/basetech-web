const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs text-[#9CA3AF] sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <p>
          <span className="font-heading font-medium text-white">BaseTech</span>{' '}
          · © {CURRENT_YEAR} Todos los derechos reservados.
        </p>
        <p className="font-mono text-[11px] text-[#9CA3AF]">
          Desarrollado por NIRA
        </p>
      </div>
    </footer>
  )
}
