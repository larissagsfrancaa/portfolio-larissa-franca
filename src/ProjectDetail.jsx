import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ExternalLink, Github } from 'lucide-react'
import { buscarRepositorio } from '../services/api'
import Status from '../components/Status'
export default function ProjectDetail() {
 const { name } = useParams()
 const [repo,setRepo] = useState(null)
 const [status,setStatus] = useState('loading')
 useEffect(()=>{let active=true;setStatus('loading');buscarRepositorio(name).then(data=>{if(active){setRepo(data);setStatus('success')}}).catch(()=>{if(active)setStatus('error')});return()=>{active=false}},[name])
 return <section className="mx-auto max-w-3xl pb-10">
  <Link to="/projetos" className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-violet-600 dark:text-violet-300"><ArrowLeft size={16}/> Voltar aos projetos</Link>
  {status==='loading'&&<Status/>}{status==='error'&&<Status type="error"/>}
  {repo&&<article className="surface rounded-3xl p-7 sm:p-10"><p className="text-xs font-bold uppercase tracking-widest text-fuchsia-500">Detalhes do repositório</p><h1 className="mt-3 break-words text-3xl font-black sm:text-4xl">{repo.name}</h1><p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">{repo.description||'Este repositório ainda não possui uma descrição.'}</p><div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">{[{label:'Linguagem',value:repo.language||'Não informada'},{label:'Estrelas',value:repo.stargazers_count},{label:'Forks',value:repo.forks_count},{label:'Criado em',value:new Date(repo.created_at).toLocaleDateString('pt-BR')},{label:'Atualizado em',value:new Date(repo.updated_at).toLocaleDateString('pt-BR')}].map(x=><div key={x.label} className="rounded-xl bg-violet-500/5 p-4"><p className="text-[10px] uppercase tracking-wider text-slate-500">{x.label}</p><p className="mt-1 text-sm font-bold">{x.value}</p></div>)}</div><div className="mt-8 flex flex-wrap gap-3"><a href={repo.html_url} target="_blank" rel="noreferrer" className="rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 px-5 py-3 text-sm font-bold text-white"><Github size={16} className="mr-2 inline"/> Ver código</a>{repo.homepage&&<a href={repo.homepage} target="_blank" rel="noreferrer" className="rounded-full border border-violet-400/50 px-5 py-3 text-sm font-bold"><ExternalLink size={16} className="mr-2 inline"/> Ver publicação</a>}</div></article>}
 </section>
}
