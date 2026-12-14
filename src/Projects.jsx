import { useEffect, useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { buscarRepositorios } from '../services/api'
import ProjectCard from '../components/ProjectCard'
import SectionTitle from '../components/SectionTitle'
import Status from '../components/Status'
export default function Projects() {
 const [repos,setRepos] = useState([])
 const [status,setStatus] = useState('loading')
 const [query,setQuery] = useState('')
 const [language,setLanguage] = useState('Todas')
 useEffect(()=>{let active=true; buscarRepositorios().then(data=>{if(active){setRepos(data);setStatus('success')}}).catch(()=>{if(active)setStatus('error')});return()=>{active=false}},[])
 const languages = useMemo(()=>['Todas',...new Set(repos.map(r=>r.language).filter(Boolean))],[repos])
 const filtered = repos.filter(r=>(r.name.toLowerCase().includes(query.toLowerCase()) || (r.description||'').toLowerCase().includes(query.toLowerCase())) && (language==='Todas'||r.language===language))
 return <section className="pb-10">
  <SectionTitle eyebrow="REPOSITÓRIOS PÚBLICOS" title="Meus projetos" subtitle="Projetos e exercícios publicados no GitHub. Use a busca e os filtros para explorar."/>
  <div className="mx-auto mb-6 max-w-2xl"><label className="flex items-center gap-3 rounded-full border border-violet-300/40 bg-white px-5 py-3 dark:bg-white/[.04]"><Search size={17} className="text-violet-500"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar por nome ou descrição..." className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400" aria-label="Buscar projetos"/></label>
   <div className="mt-4 flex flex-wrap justify-center gap-2">{languages.map(l=><button key={l} onClick={()=>setLanguage(l)} className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${language===l?'border-violet-600 bg-violet-600 text-white':'border-violet-300/50 text-slate-600 hover:border-violet-500 dark:text-slate-300'}`}>{l}</button>)}</div>
  </div>
  {status==='loading'&&<Status/>}{status==='error'&&<Status type="error" message="A API do GitHub não respondeu. Confira sua conexão e tente novamente."/>}
  {status==='success'&&filtered.length===0&&<p className="py-12 text-center text-sm text-slate-500">Nenhum projeto encontrado com esses filtros.</p>}
  {status==='success'&&<><p className="mb-4 text-center text-xs text-slate-500">{filtered.length} projeto(s) encontrado(s)</p><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{filtered.map(repo=><ProjectCard key={repo.id} repo={repo}/>)}</div></>}
 </section>
}
