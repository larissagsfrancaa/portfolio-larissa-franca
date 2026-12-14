import { ArrowUpRight, Github } from 'lucide-react'
import { Link } from 'react-router-dom'
export default function ProjectCard({ repo }) {
  return <article className="surface group flex h-full flex-col rounded-2xl p-5 transition hover:-translate-y-1 hover:border-violet-400/60 hover:shadow-xl">
    <div className="flex h-28 items-center justify-center rounded-xl bg-gradient-to-br from-violet-700 to-fuchsia-600 text-4xl font-black text-white"><span>&lt;/&gt;</span></div>
    <div className="mt-4 flex items-start justify-between gap-2"><h3 className="font-bold">{repo.name}</h3><span className="rounded-full bg-violet-100 px-2 py-1 text-[10px] font-bold text-violet-700 dark:bg-violet-400/15 dark:text-violet-200">{repo.language || 'Projeto'}</span></div>
    <p className="mt-2 flex-1 text-sm leading-6 text-slate-600 dark:text-slate-300">{repo.description || 'Repositório público com código e experimentos de desenvolvimento.'}</p>
    <div className="mt-5 flex flex-wrap gap-3 text-xs font-semibold">
      <Link to={`/projetos/${repo.name}`} className="inline-flex items-center gap-1 text-violet-600 hover:underline dark:text-violet-300">Detalhes <ArrowUpRight size={14}/></Link>
      <a href={repo.html_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-slate-500 hover:text-fuchsia-500"><Github size={14}/> Código</a>
    </div>
  </article>
}
