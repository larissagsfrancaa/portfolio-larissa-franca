import { Link } from 'react-router-dom'
export default function NotFound() {
 return <section className="py-24 text-center"><p className="text-sm font-bold tracking-widest text-fuchsia-500">ERRO 404</p><h1 className="mt-3 text-5xl font-black">Página não encontrada</h1><p className="mt-4 text-sm text-slate-500 dark:text-slate-400">O endereço acessado não existe ou foi alterado.</p><Link to="/" className="mt-7 inline-block rounded-full bg-violet-600 px-6 py-3 text-sm font-bold text-white">Voltar ao início</Link></section>
}
