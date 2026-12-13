import { Link } from 'react-router-dom'
export default function NotFound() {
  return <section className="mx-auto max-w-4xl px-5 py-28 text-center"><p className="text-sm font-bold text-emerald-300">ERRO 404</p><h1 className="display-font mt-3 text-4xl font-bold">Página não encontrada</h1><Link to="/" className="mt-6 inline-block text-emerald-300 underline">Voltar ao início</Link></section>
}