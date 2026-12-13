import { ExternalLink, Github, Code2, Star, GitFork } from 'lucide-react'
import Card from '../components/Card'
import { useProjects } from '../hooks/useProjects'

const examples = [
  { name: 'Portfólio pessoal', description: 'Meu espaço na web para apresentar minha trajetória, habilidades e projetos.', tech: ['React', 'Tailwind CSS'], number: '01', color: 'from-violet-900/80 to-emerald-950/80' },
  { name: 'Aplicação interativa', description: 'Projeto de estudos com componentes reutilizáveis e gerenciamento de estado.', tech: ['JavaScript', 'React'], number: '02', color: 'from-emerald-900/80 to-[#2c1740]' },
  { name: 'Experimento web', description: 'Um espaço para praticar interfaces, responsividade e integração de dados.', tech: ['HTML', 'CSS', 'JavaScript'], number: '03', color: 'from-[#43215c] to-[#174b38]' },
]

export default function Projects() {
  const { projects, loading, error } = useProjects()
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 md:py-24">
      <p className="section-kicker">01 / PORTFÓLIO</p>
      <div className="mt-4 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div><h1 className="display-font text-4xl font-bold tracking-tight sm:text-5xl">Projetos<span className="gradient-text"> & experiências.</span></h1><p className="muted mt-4 max-w-2xl leading-7">Cada projeto é uma oportunidade de aprender, testar ideias e transformar conhecimento em prática.</p></div>
        <a href="https://github.com/larissagsfrancaa" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 px-4 py-3 text-xs font-semibold text-emerald-200 transition hover:border-emerald-300/40 sm:self-auto"><Github size={16}/> Meu GitHub <ExternalLink size={13}/></a>
      </div>
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {examples.map(project => <Card key={project.number} className="group overflow-hidden !p-0">
          <div className={`relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br ${project.color}`}>
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full border border-white/10"/><div className="absolute -bottom-16 -left-8 h-48 w-48 rounded-full border border-white/10"/>
            <Code2 size={48} className="relative text-white/75 transition duration-300 group-hover:scale-110 group-hover:text-emerald-200"/>
            <span className="absolute left-5 top-5 font-mono text-xs text-white/45">PROJECT_{project.number}</span>
            <span className="absolute bottom-4 right-5 text-[10px] font-bold tracking-widest text-white/50">LARISSA.DEV</span>
          </div>
          <div className="p-6"><div className="flex items-center justify-between"><span className="text-[10px] font-bold tracking-[.16em] text-emerald-300">PROJETO EM DESTAQUE</span><span className="font-mono text-xs text-violet-200/40">{project.number}</span></div><h2 className="display-font mt-3 text-xl font-bold">{project.name}</h2><p className="muted mt-3 min-h-[72px] text-sm leading-6">{project.description}</p><div className="mt-5 flex flex-wrap gap-2">{project.tech.map(t => <span key={t} className="rounded-full border border-white/10 px-3 py-1 text-[10px] text-violet-100/70">{t}</span>)}</div></div>
        </Card>)}
      </div>
      <div className="mt-20 border-t border-white/10 pt-12">
        <div className="flex items-center gap-3"><div className="rounded-xl bg-emerald-400/10 p-3 text-emerald-300"><Github size={22}/></div><div><h2 className="display-font text-2xl font-bold">Do GitHub direto para cá</h2><p className="muted mt-1 text-sm">Repositórios públicos carregados pela API do GitHub.</p></div></div>
        {loading && <p className="muted mt-6 text-sm">Buscando repositórios...</p>}
        {error && <p className="mt-6 text-sm text-amber-300">{error} Os projetos de exemplo continuam visíveis acima.</p>}
        {!loading && projects.length > 0 && <div className="mt-6 grid gap-4 md:grid-cols-2">{projects.map(repo => <Card key={repo.id}><div className="flex items-start justify-between gap-3"><div><h3 className="font-semibold">{repo.name}</h3><p className="muted mt-2 text-sm">{repo.description || 'Repositório público no GitHub.'}</p></div><a href={repo.html_url} target="_blank" rel="noreferrer" aria-label={`Abrir ${repo.name}`} className="text-emerald-300"><ExternalLink size={18}/></a></div><div className="mt-4 flex gap-4 text-xs text-violet-200/65"><span>{repo.language || 'Código'}</span><span><Star className="mr-1 inline" size={12}/>{repo.stargazers_count}</span><span><GitFork className="mr-1 inline" size={12}/>{repo.forks_count}</span></div></Card>)}</div>}
      </div>
    </section>
  )
}