import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useTheme } from '../contexts/ThemeContext'
const links = [
  { to: '/', label: 'Início', end: true },
  { to: '/sobre', label: 'Sobre' },
  { to: '/projetos', label: 'Projetos' },
  { to: '/contato', label: 'Contato' },
]
export default function Header() {
  const [open, setOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const linkClass = ({ isActive }) => `rounded-full px-4 py-2 text-sm font-semibold transition ${isActive ? 'bg-violet-600 text-white' : 'text-slate-600 hover:text-violet-600 dark:text-slate-300 dark:hover:text-violet-300'}`
  return <header className="sticky top-3 z-50 px-4">
    <nav className="mx-auto flex max-w-5xl items-center justify-between gap-3 rounded-full border border-violet-300/40 bg-white/90 px-5 py-3 shadow-xl backdrop-blur-xl dark:border-violet-400/25 dark:bg-[#171020]/90">
      <Link to="/" className="text-xl font-extrabold tracking-tight">Larissa<span className="text-fuchsia-500">.</span></Link>
      <ul className="hidden items-center gap-1 sm:flex">{links.map(item => <li key={item.to}><NavLink to={item.to} end={item.end} className={linkClass}>{item.label}</NavLink></li>)}</ul>
      <div className="flex items-center gap-2">
        <Link to="/contato" className="hidden rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 px-4 py-2 text-sm font-bold text-white sm:block">Fale comigo</Link>
        <button onClick={toggleTheme} aria-label="Alternar tema" className="rounded-full border border-violet-300/50 p-2.5 text-violet-600 dark:text-violet-200">{theme === 'dark' ? <Sun size={17}/> : <Moon size={17}/>}</button>
        <button onClick={() => setOpen(!open)} aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} className="rounded-full border border-violet-300/50 p-2.5 sm:hidden">{open ? <X size={17}/> : <Menu size={17}/>}</button>
      </div>
    </nav>
    {open && <ul className="mx-auto mt-2 flex max-w-5xl flex-col gap-2 rounded-2xl border border-violet-300/40 bg-white p-4 shadow-xl dark:bg-[#211333] sm:hidden">{links.map(item => <li key={item.to}><NavLink to={item.to} end={item.end} onClick={() => setOpen(false)} className={linkClass}>{item.label}</NavLink></li>)}</ul>}
  </header>
}
