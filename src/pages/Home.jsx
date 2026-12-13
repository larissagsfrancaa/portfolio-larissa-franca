import { ArrowRight, ArrowUpRight, Code2, Database, Layers3, Sparkles, Terminal, Braces, Github, Linkedin, Mail, MoveDown } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../components/Button'
import Card from '../components/Card'

const skills = [
  { icon: Code2, title: 'Front-end', text: 'Interfaces responsivas, acessíveis e com atenção a cada detalhe.', tags: ['React', 'JavaScript', 'Tailwind'] },
  { icon: Database, title: 'Back-end', text: 'Lógica, integração de APIs e organização de dados.', tags: ['Node.js', 'APIs', 'Banco de dados'] },
  { icon: Layers3, title: 'Full Stack', text: 'Conectando interface e servidor para criar experiências completas.', tags: ['Componentes', 'Rotas', 'Integrações'] },
]

const highlights = [
  { value: '01', label: 'Curiosidade para aprender' },
  { value: '02', label: 'Atenção aos detalhes' },
  { value: '03', label: 'Evolução constante' },
]

export default function Home() {
  return (
    <div className="overflow-hidden">
      <section className="hero-grid relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-24 pt-20 md:min-h-[680px] md:grid-cols-[1.1fr_.9fr] md:pt-24">
        <div className="pointer-events-none absolute -left-48 top-10 h-80 w-80 rounded-full bg-violet-700/20 blur-[100px]" />
        <div className="relative z-10">
          <div className="eyebrow mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/[.08] px-4 py-2 text-[11px] font-bold tracking-[.18em] text-emerald-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> DISPONÍVEL PARA APRENDER E CRIAR
          </div>
          <p className="mb-4 text-sm font-medium text-violet-200/70">Olá, mundo! Eu sou</p>
          <h1 className="display-font max-w-3xl text-5xl font-bold leading-[1.04] tracking-[-.045em] sm:text-6xl lg:text-[4.6rem]">
            Larissa <span className="gradient-text">França.</span>
            <br />
            <span className="text-white/90">Desenvolvedora</span>
            <br />
            <span className="text-emerald-300">Full Stack</span>
          </h1>
          <p className="muted mt-7 max-w-xl text-base leading-8 sm:text-lg">
            Gosto de transformar desafios em soluções digitais. Aqui compartilho minha jornada, meus estudos e projetos enquanto evoluo no universo do desenvolvimento.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="/projetos">Explorar projetos <ArrowUpRight size={17}/></Button>
            <Button href="/contato" variant="secondary">Vamos conversar</Button>
          </div>
          <div className="mt-10 flex items-center gap-4 text-violet-100/60">
            <a href="https://github.com/larissagsfrancaa" target="_blank" rel="noreferrer" aria-label="GitHub" className="social-link"><Github size={18}/></a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="social-link"><Linkedin size={18}/></a>
            <a href="mailto:seuemail@exemplo.com" aria-label="E-mail" className="social-link"><Mail size={18}/></a>
            <span className="ml-1 h-px w-12 bg-white/15" />
            <span className="text-xs tracking-wide">São Luís · Brasil</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[440px]">
          <div className="absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-violet-600/25 via-transparent to-emerald-400/20 blur-3xl" />
          <div className="profile-panel relative rounded-[2rem] border border-white/15 bg-[#241832]/90 p-5 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-7">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-rose-400"/><i className="h-2.5 w-2.5 rounded-full bg-amber-300"/><i className="h-2.5 w-2.5 rounded-full bg-emerald-400"/></div>
              <span className="font-mono text-[10px] tracking-widest text-violet-200/50">LARISSA.DEV</span>
              <Terminal size={16} className="text-emerald-300"/>
            </div>
            <div className="relative flex min-h-[300px] flex-col items-center justify-center py-8">
              <div className="absolute h-52 w-52 rounded-full border border-dashed border-emerald-300/25" />
              <div className="absolute h-64 w-64 rounded-full border border-violet-300/15" />
              <div className="relative flex h-40 w-40 items-center justify-center rounded-[2.5rem] border border-emerald-200/30 bg-gradient-to-br from-violet-700 via-[#38204f] to-emerald-900 shadow-[0_20px_70px_rgba(16,185,129,.18)]">
                <span className="display-font text-6xl font-bold tracking-tighter text-white">LF<span className="text-emerald-300">.</span></span>
                <span className="absolute -right-4 top-5 rounded-xl border border-white/10 bg-[#171020] p-3 text-emerald-300 shadow-xl"><Braces size={21}/></span>
                <span className="absolute -bottom-3 -left-4 rounded-xl border border-white/10 bg-[#171020] p-3 text-violet-200 shadow-xl"><Code2 size={21}/></span>
              </div>
              <p className="display-font mt-8 text-xl font-semibold">Criatividade + código</p>
              <p className="mt-1 text-xs tracking-wider text-violet-200/55">CONSTRUINDO O PRÓXIMO PASSO</p>
            </div>
            <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-5">
              {['FOCO', 'ESTUDO', 'PRÁTICA'].map((item, i) => <div key={item} className="rounded-xl bg-white/[.04] p-3 text-center"><p className="text-[9px] font-bold tracking-[.16em] text-emerald-300">{item}</p><p className="mt-1 text-xs text-white/75">{['Full Stack', 'Sempre', 'Todo dia'][i]}</p></div>)}
            </div>
          </div>
          <div className="float-chip absolute -right-3 top-16 hidden rounded-xl border border-emerald-300/20 bg-[#174b38] px-4 py-3 text-xs font-semibold text-emerald-50 shadow-xl sm:block"><Sparkles className="mr-2 inline" size={14}/> Feito com propósito</div>
          <div className="float-chip float-delay absolute -bottom-5 -left-5 hidden rounded-xl border border-violet-300/20 bg-[#38204f] px-4 py-3 font-mono text-xs text-violet-100 shadow-xl sm:block">const future = 'bright';</div>
        </div>
        <a href="#sobre" className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[10px] font-bold tracking-[.2em] text-violet-100/40 transition hover:text-emerald-300 md:flex">ROLE PARA DESCOBRIR <MoveDown size={14}/></a>
      </section>

      <section id="sobre" className="section-band border-y border-white/[.07]">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[.8fr_1.2fr] md:py-24">
          <div><p className="section-kicker">01 / UM POUCO SOBRE MIM</p><h2 className="display-font mt-4 text-3xl font-bold leading-tight sm:text-4xl">Aprendendo hoje para construir o <span className="gradient-text">amanhã.</span></h2></div>
          <div><p className="muted text-base leading-8">Sou estudante e estou desenvolvendo minhas habilidades em tecnologia, com interesse em entender como cada parte de uma aplicação funciona — da interface à lógica por trás dela. Este portfólio é um registro da minha evolução e um espaço para compartilhar o que venho criando.</p><div className="mt-8 grid gap-3 sm:grid-cols-3">{highlights.map(item => <div key={item.value} className="rounded-xl border border-white/10 bg-white/[.025] p-4"><p className="display-font text-2xl font-bold text-emerald-300">{item.value}</p><p className="mt-2 text-xs leading-5 text-violet-100/65">{item.label}</p></div>)}</div></div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 md:py-24">
        <div className="mb-11 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="section-kicker">02 / ÁREAS DE INTERESSE</p><h2 className="display-font mt-4 text-3xl font-bold sm:text-4xl">O que estou explorando<span className="text-emerald-400">.</span></h2></div><p className="muted max-w-sm text-sm leading-6">Uma jornada em construção, com curiosidade em cada camada do desenvolvimento.</p></div>
        <div className="grid gap-4 md:grid-cols-3">
          {skills.map(({ icon: Icon, title, text, tags }, index) => <Card key={title} className="skill-card group"><div className="mb-6 flex items-center justify-between"><div className="rounded-2xl border border-emerald-300/15 bg-emerald-300/[.08] p-3 text-emerald-300 transition group-hover:bg-emerald-300 group-hover:text-[#14251d]"><Icon size={23}/></div><span className="font-mono text-xs text-violet-200/35">0{index + 1}</span></div><h3 className="display-font text-xl font-bold">{title}</h3><p className="muted mt-3 min-h-[72px] text-sm leading-6">{text}</p><div className="mt-5 flex flex-wrap gap-2">{tags.map(tag => <span key={tag} className="rounded-full border border-white/10 px-3 py-1 text-[10px] text-violet-100/65">{tag}</span>)}</div></Card>)}
        </div>
        <div className="mt-12 flex justify-center"><Link to="/projetos" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 transition hover:gap-3">Conheça meus projetos <ArrowRight size={17}/></Link></div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24">
        <div className="cta-panel relative overflow-hidden rounded-[2rem] border border-emerald-300/15 px-7 py-12 text-center sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-emerald-400/15 blur-[80px]"/>
          <p className="section-kicker">03 / PRÓXIMO CAPÍTULO</p>
          <h2 className="display-font relative mt-4 text-3xl font-bold sm:text-4xl">Toda grande ideia começa com <span className="gradient-text">um primeiro passo.</span></h2>
          <p className="muted relative mx-auto mt-4 max-w-xl text-sm leading-7">Explore meus projetos ou entre em contato. Será ótimo trocar ideias e aprender junto.</p>
          <div className="relative mt-8 flex justify-center"><Button href="/contato">Vamos conversar <ArrowUpRight size={17}/></Button></div>
        </div>
      </section>
    </div>
  )
}