import { useState } from 'react'
import { Copy, Github, MessageCircle, Check } from 'lucide-react'
import { contatoHandle, githubUrl } from '../services/api'
import SectionTitle from '../components/SectionTitle'
export default function Contact() {
 const [copied,setCopied] = useState(false)
 async function copyHandle() {
  try { await navigator.clipboard.writeText(contatoHandle); setCopied(true); setTimeout(()=>setCopied(false),1800) }
  catch { setCopied(false) }
 }
 return <section className="mx-auto max-w-4xl pb-12">
  <SectionTitle eyebrow="VAMOS CONVERSAR" title="Entre em contato" subtitle="Estou aberta a trocar experiências, aprender com outras pessoas e conhecer oportunidades."/>
  <div className="grid gap-5 md:grid-cols-2">
   <article className="surface rounded-3xl p-7 sm:p-9"><div className="inline-flex rounded-2xl bg-violet-500/10 p-4 text-violet-600 dark:text-fuchsia-300"><MessageCircle size={27}/></div><h2 className="mt-5 text-xl font-bold">Meu identificador de contato</h2><p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">Para manter meu contato padronizado, utilizo este identificador:</p><p className="my-5 break-all text-2xl font-black tracking-wide text-violet-600 dark:text-fuchsia-300">{contatoHandle}</p><button onClick={copyHandle} className="rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 px-5 py-3 text-sm font-bold text-white">{copied?<Check size={16} className="mr-2 inline"/>:<Copy size={16} className="mr-2 inline"/>}{copied?'Copiado!':'Copiar identificador'}</button></article>
   <article className="surface rounded-3xl p-7 sm:p-9"><div className="inline-flex rounded-2xl bg-violet-500/10 p-4 text-violet-600 dark:text-fuchsia-300"><Github size={27}/></div><h2 className="mt-5 text-xl font-bold">Meu GitHub</h2><p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">Acompanhe meus repositórios, estudos e projetos em desenvolvimento.</p><a href={githubUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full border border-violet-400/50 px-5 py-3 text-sm font-bold text-violet-700 dark:text-violet-200">Acessar GitHub <Github size={16}/></a></article>
  </div>
  <p className="mt-8 text-center text-xs text-slate-500 dark:text-slate-400">O identificador acima é exibido exatamente como informado. Nenhum endereço de e-mail foi inventado.</p>
 </section>
}
