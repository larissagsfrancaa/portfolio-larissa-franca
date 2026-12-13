export default function Button({ children, href, variant = 'primary', ...props }) {
  const styles = variant === 'secondary'
    ? 'border border-emerald-400/40 text-emerald-200 hover:bg-emerald-400/10'
    : 'bg-emerald-700 text-white hover:bg-emerald-600 shadow-lg shadow-emerald-950/30'

  const className = `inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition duration-200 ${styles}`

  if (href) return <a className={className} href={href} {...props}>{children}</a>
  return <button className={className} {...props}>{children}</button>
}