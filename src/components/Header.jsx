import { NavLink } from 'react-router-dom'
import { Moon, Sun, Menu, X, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { useTheme } from '../contexts/ThemeContext'

const links = [
  { to: '/', label: 'Início' },
  { to: '/projetos', label: 'Projetos' },
  { to: '/contato', label: 'Contato' },
]

export default function Header() {
  const { theme, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/[.08] bg-[#171020]/80 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <NavLink to="/" className="display-font flex items-center gap-2 text-lg font-bold tracking-tight">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-emerald-700 text-sm text-white">L</span>
          Larissa<span className="-ml-2 text-emerald-400">.</span>França
        </NavLink>
        <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[.035] p-1 md:flex">
          {links.map(link => <NavLink key={link.to} to={link.to} className={({ isActive }) => `rounded-full px-5 py-2 text-xs font-semibold transition ${isActive ? 'bg-emerald-700 text-white shadow-lg shadow-emerald-950/30' : 'text-violet-100/65 hover:text-white'}`}>{link.label}</NavLink>)}
        </nav>
        <div className="flex items-center gap-2">
          <span className="mr-2 hidden items-center gap-1.5 text-[10px] font-semibold tracking-widest text-emerald-300/70 lg:flex"><Sparkles size={12}/> PORTFÓLIO 2026</span>
          <button onClick={toggleTheme} aria-label="Alternar tema" className="rounded-full border border-white/15 p-2.5 text-emerald-200 transition hover:border-emerald-300/40 hover:bg-white/10">
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu" className="rounded-full border border-white/15 p-2.5 md:hidden">{menuOpen ? <X size={17}/> : <Menu size={17}/>}</button>
        </div>
      </div>
      {menuOpen && <nav className="flex flex-col gap-2 border-t border-white/10 px-5 py-4 md:hidden">{links.map(link => <NavLink onClick={() => setMenuOpen(false)} key={link.to} to={link.to} className="rounded-lg px-3 py-3 text-sm text-violet-100 hover:bg-white/5">{link.label}</NavLink>)}</nav>}
    </header>
  )
}