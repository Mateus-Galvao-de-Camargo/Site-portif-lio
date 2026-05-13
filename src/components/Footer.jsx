export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="mt-16 pb-10 pt-8 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 md:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-sm text-slate-400">
        <p>
          © {year} Mateus Galvão de Camargo · Construído com React, Vite, Tailwind e
          Framer Motion.
        </p>
        <p className="font-mono text-xs text-slate-500">
          Deploy: Vercel
        </p>
      </div>
    </footer>
  )
}
