export default function SectionTitle({ eyebrow, title, subtitle }) {
  return <div className="mb-9 text-center">
    {eyebrow && <p className="mb-3 text-[10px] font-extrabold tracking-[.22em] text-fuchsia-500">{eyebrow}</p>}
    <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
    {subtitle && <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-500 dark:text-slate-400">{subtitle}</p>}
  </div>
}
