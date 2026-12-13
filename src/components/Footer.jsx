import { Github, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-violet-100/55">© {new Date().getFullYear()} Larissa França. Feito com React.</p>
        <div className="flex gap-4 text-violet-100/70">
          <a aria-label="GitHub" href="https://github.com/larissagsfrancaa" target="_blank" rel="noreferrer" className="hover:text-emerald-300"><Github size={18}/></a>
          <a aria-label="LinkedIn" href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className="hover:text-emerald-300"><Linkedin size={18}/></a>
          <a aria-label="E-mail" href="mailto:contato@exemplo.com" className="hover:text-emerald-300"><Mail size={18}/></a>
        </div>
      </div>
    </footer>
  )
}