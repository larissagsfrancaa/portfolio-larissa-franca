import { Github, Heart } from 'lucide-react'
import { githubUrl } from '../services/api'
export default function Footer() {
  return <footer className="mt-20 border-t border-violet-200/40 py-7 dark:border-white/10">
    <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-5 text-center text-xs text-slate-500 sm:flex-row dark:text-slate-400">
      <p>© {new Date().getFullYear()} Larissa França · Feito com <Heart size={12} className="inline text-fuchsia-500"/> e React.</p>
      <a href={githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-violet-500"><Github size={15}/> github.com/larissagsfrancaa</a>
    </div>
  </footer>
}
