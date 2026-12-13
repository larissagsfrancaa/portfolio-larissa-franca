export default function Card({ children, className = '' }) {
  return <article className={`surface rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-emerald-400/40 ${className}`}>{children}</article>
}