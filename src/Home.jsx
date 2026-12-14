import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Code2, Github, Layers3, Palette, Sparkles } from 'lucide-react'
import { buscarPerfil, buscarRepositorios, githubUrl } from '../services/api'
import { useTyping } from '../hooks/useTyping'
import ProjectCard from '../components/ProjectCard'
import SectionTitle from '../components/SectionTitle'
import Status from '../components/Status'
const phrases = ['Estudante de Engenharia de Software', 'Desenvolvimento Front-end', 'Aprendendo e criando com código']
const technologies = ['React', 'JavaScript', 'Python', 'Tailwind CSS', 'HTML', 'CSS', 'Git & GitHub']
const areas = [
 { icon: Code2, title: 'Desenvolvimento Front-end', text: 'Construção de interfaces com componentes, páginas e atenção à experiência de quem usa.', tags: ['React', 'JavaScript', 'HTML', 'CSS'] },
 { icon: Layers3, title: 'Aplicações Web', text: 'Organização de projetos, navegação entre páginas e integração com serviços externos.', tags: ['React Router', 'APIs', 'Vite'] },
 { icon: Palette, title: 'Interface & experiência', text: 'Estudo de layouts responsivos, hierarquia visual e interfaces fáceis de utilizar.', tags: ['Tailwind CSS', 'Responsividade', 'UI'] },
]
export default function Home() {
 const [profile,setProfile] = useState(null)
 const [repos,setRepos] = useState([])
 const [status,setStatus] = useState('loading')
 const typed = useTyping(phrases)
 useEffect(() => {
  let active = true
  Promise.all([buscarPerfil(),buscarRepositorios()]).then(([p,r]) => { if(active){setProfile(p);setRepos(r);setStatus('success')} }).catch(() => { if(active)setStatus('error') })
  return () => { active = false }
 },[])
 const languages = [...new Set(repos.map(r=>r.language).filter(Boolean))]
 return <div className="space-y-20 sm:space-y-28">
  <section className="relative py-5 text-center">
   <div className="pointer-events-none absolute left-1/2 top-10 -z-0 h-72 w-72 -translate-x-1/2 rounded-full bg-fuchsia-600/10 blur-3xl"/>
   <span className="relative rounded-full border border-violet-400/40 bg-violet-500/10 px-4 py-2 text-xs font-bold text-violet-700 dark:text-violet-200"><span className="mr-2 inline-block h-2 w-2 rounded-full bg-emerald-400"/> Em constante aprendizado</span>
   <h1 className="relative mt-7 text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">Oi, eu sou a <span className="bg-gradient-to-r from-violet-500 to-fuchsia-500 bg-clip-text text-transparent">Larissa França</span></h1>
   <p className="mt-4 min-h-9 text-xl font-bold text-violet-600 sm:text-2xl dark:text-fuchsia-300">{typed}<span className="typing-cursor">|</span></p>
   <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-300">Sou estudante de Engenharia de Software e estou construindo minha trajetória na tecnologia. Aqui compartilho meus estudos, projetos e cada passo da minha evolução em desenvolvimento.</p>
   <div className="mt-8 flex flex-wrap justify-center gap-3">
    <Link to="/projetos" className="rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-violet-900/20 transition hover:-translate-y-0.5">Ver meus projetos <ArrowUpRight size={16} className="ml-1 inline"/></Link>
    <a href={githubUrl} target="_blank" rel="noreferrer" className="rounded-full border border-violet-400/60 px-7 py-3 text-sm font-bold text-violet-700 transition hover:bg-violet-500/10 dark:text-violet-200"><Github size={16} className="mr-2 inline"/> GitHub</a>
   </div>
   <div className="mx-auto mt-12 flex max-w-3xl flex-wrap justify-center gap-x-7 gap-y-3 text-xs font-semibold text-slate-500 dark:text-slate-400">{technologies.map(t=><span key={t} className="flex items-center gap-2"><i className="h-1.5 w-1.5 rounded-full bg-fuchsia-500"/>{t}</span>)}</div>
   <div className="mx-auto mt-12 flex max-w-2xl items-center justify-center gap-3">
    {status === 'loading' && <Status/>}
    {profile && <><img src={profile.avatar_url} alt="Avatar do perfil GitHub de Larissa" className="h-24 w-24 rounded-3xl border-2 border-violet-400 object-cover shadow-xl sm:h-32 sm:w-32"/><div className="text-left"><p className="font-bold">{profile.name || 'Larissa França'}</p><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">@{profile.login}</p><p className="mt-2 max-w-sm text-xs leading-5 text-slate-500 dark:text-slate-400">{profile.bio || 'Estudante e desenvolvedora em formação.'}</p></div></>}
   </div>
  </section>
  <section>
   <SectionTitle eyebrow="01 / MINHA JORNADA" title="Aprendendo, praticando e evoluindo" subtitle="Cada etapa representa uma oportunidade de transformar conhecimento em experiência."/>
   {status === 'error' ? <Status type="error"/> : profile && <div className="grid grid-cols-3 gap-3 sm:gap-6">
    {[{value:profile.public_repos,label:'repositórios públicos'},{value:languages.length,label:'linguagens identificadas'},{value:profile.followers,label:'seguidores no GitHub'}].map(x=><div key={x.label} className="surface rounded-2xl p-4 text-center sm:p-7"><p className="bg-gradient-to-r from-violet-500 to-fuchsia-500 bg-clip-text text-3xl font-black text-transparent sm:text-5xl">{x.value}</p><p className="mt-2 text-[10px] leading-4 text-slate-500 sm:text-xs dark:text-slate-400">{x.label}</p></div>)}
   </div>}
  </section>
  <section>
   <SectionTitle eyebrow="02 / O QUE ESTOU EXPLORANDO" title="Áreas de interesse" subtitle="Conhecimentos que venho desenvolvendo durante minha formação e prática."/>
   <div className="grid gap-4 md:grid-cols-3">{areas.map(({icon:Icon,title,text,tags})=><article key={title} className="surface rounded-2xl p-6 transition hover:-translate-y-1 hover:border-violet-400/60"><div className="mb-5 inline-flex rounded-2xl bg-violet-500/10 p-3 text-violet-600 dark:text-fuchsia-300"><Icon size={23}/></div><h3 className="text-lg font-bold">{title}</h3><p className="mt-3 min-h-20 text-sm leading-6 text-slate-500 dark:text-slate-400">{text}</p><div className="mt-4 flex flex-wrap gap-2">{tags.map(tag=><span key={tag} className="rounded-full border border-violet-300/30 px-3 py-1 text-[10px] text-violet-700 dark:text-violet-200">{tag}</span>)}</div></article>)}</div>
  </section>
  <section>
   <SectionTitle eyebrow="03 / DIRETO DO GITHUB" title="Projetos recentes" subtitle="Uma seleção dos repositórios públicos atualizados recentemente."/>
   {status === 'loading' && <Status/>}
   {status === 'error' && <Status type="error"/>}
   {status === 'success' && <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{repos.slice(0,3).map(repo=><ProjectCard key={repo.id} repo={repo}/>)}</div>}
   <div className="mt-8 text-center"><Link to="/projetos" className="inline-flex items-center gap-2 text-sm font-bold text-violet-600 hover:underline dark:text-fuchsia-300">Explorar todos os projetos <ArrowRight size={16}/></Link></div>
  </section>
  <section className="rounded-3xl bg-gradient-to-r from-violet-700 to-fuchsia-600 px-6 py-12 text-center text-white shadow-xl sm:px-12"><Sparkles size={28} className="mx-auto"/><h2 className="mt-4 text-3xl font-extrabold">Vamos construir algo juntos?</h2><p className="mt-3 text-sm text-violet-100">Estou aberta a aprender, trocar ideias e conhecer novas oportunidades.</p><Link to="/contato" className="mt-7 inline-block rounded-full bg-white px-7 py-3 text-sm font-bold text-violet-700 hover:bg-violet-50">Entre em contato</Link></section>
 </div>
}
