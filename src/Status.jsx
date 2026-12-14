export default function Status({ type = 'loading', message }) {
  if (type === 'loading') return <div className="py-12 text-center text-sm text-violet-500" role="status">Carregando informações do GitHub...</div>
  return <div className="rounded-2xl border border-amber-400/30 bg-amber-400/10 p-5 text-center text-sm text-amber-700 dark:text-amber-200" role="alert">{message || 'Não foi possível carregar os dados. Tente novamente mais tarde.'}</div>
}
