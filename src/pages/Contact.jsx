import { Mail, Github, Linkedin, ArrowUpRight, MessageCircle } from 'lucide-react'
import Card from '../components/Card'

const contacts = [
  { icon: Github, title: 'GitHub', detail: 'Veja meus códigos e acompanhe meus projetos.', link: 'https://github.com/larissagsfrancaa', label: 'Acessar perfil' },
  { icon: Linkedin, title: 'LinkedIn', detail: 'Vamos construir conexões profissionais.', link: 'https://www.linkedin.com/', label: 'Adicionar meu perfil' },
  { icon: Mail, title: 'E-mail', detail: 'Entre em contato para conversar ou compartilhar oportunidades.', link: 'mailto:seuemail@exemplo.com', label: 'Enviar mensagem' },
]

export default function Contact() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 md:py-24">
      <p className="section-kicker">02 / CONTATO</p>
      <div className="mt-4 grid gap-12 md:grid-cols-[1fr_.8fr]">
        <div><h1 className="display-font text-4xl font-bold leading-tight tracking-tight sm:text-6xl">Vamos criar algo <span className="gradient-text">incrível?</span></h1><p className="muted mt-6 max-w-lg text-base leading-8">Estou aberta a trocar ideias, conhecer pessoas da área e descobrir novas oportunidades de aprendizado. Me encontre por aqui.</p><div className="mt-9 inline-flex items-center gap-3 rounded-full border border-emerald-300/20 bg-emerald-300/[.07] px-5 py-3 text-sm text-emerald-200"><span className="h-2 w-2 rounded-full bg-emerald-400"/> Aberta a conexões e aprendizado</div></div>
        <div className="grid gap-4">{contacts.map(({ icon: Icon, title, detail, link, label }) => <Card key={title} className="group flex items-center gap-4"><div className="rounded-2xl bg-emerald-400/10 p-4 text-emerald-300"><Icon size={23}/></div><div className="min-w-0 flex-1"><h2 className="font-semibold">{title}</h2><p className="muted mt-1 text-xs leading-5">{detail}</p><a href={link} target={link.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-emerald-300">{label} <ArrowUpRight size={13}/></a></div></Card>)}</div>
      </div>
      <div className="mt-20 rounded-[2rem] border border-white/10 bg-gradient-to-r from-violet-950/60 to-emerald-950/50 p-8 sm:p-12"><MessageCircle className="text-emerald-300" size={28}/><h2 className="display-font mt-5 text-2xl font-bold">Toda conexão começa com um oi.</h2><p className="muted mt-3 max-w-xl text-sm leading-7">Se você também gosta de tecnologia, desenvolvimento e boas ideias, será um prazer trocar experiências.</p></div>
    </section>
  )
}