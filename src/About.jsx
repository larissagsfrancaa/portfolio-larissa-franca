import SectionTitle from '../components/SectionTitle'
const milestones = [
 {date:'Formação atual',title:'Engenharia de Software',detail:'Estudante da Universidade CEUMA, construindo fundamentos de desenvolvimento e engenharia de software.'},
 {date:'Prática',title:'Lógica e programação',detail:'Exercícios e projetos de estudo com Python, JavaScript e fundamentos de desenvolvimento.'},
 {date:'Desenvolvimento web',title:'React e interfaces',detail:'Prática com componentes funcionais, JSX, React Router, Tailwind CSS e consumo de APIs.'},
]
const skills = ['HTML e CSS','JavaScript','React','React Router','Tailwind CSS','Python','Git e GitHub','Consumo de APIs']
export default function About() {
 return <div className="space-y-16">
  <section><SectionTitle eyebrow="UM POUCO SOBRE MIM" title="Minha trajetória" subtitle="Uma história em construção, guiada pela curiosidade e pela vontade de aprender."/>
   <div className="mx-auto max-w-3xl rounded-3xl border border-violet-300/30 bg-white/60 p-7 text-sm leading-8 text-slate-600 shadow-sm dark:bg-white/[.03] dark:text-slate-300 sm:p-10">Sou estudante de Engenharia de Software e estou desenvolvendo minha trajetória na área de tecnologia. Tenho explorado a programação por meio de exercícios, projetos acadêmicos e aplicações web. Gosto de entender como as partes de um sistema se conectam — desde a interface até a lógica e a integração com APIs. Este portfólio reúne um pouco do que venho aprendendo e representa minha evolução como desenvolvedora.</div>
  </section>
  <section><SectionTitle eyebrow="FORMAÇÃO E EXPERIÊNCIAS" title="Etapas da minha jornada"/>
   <div className="mx-auto max-w-3xl space-y-4">{milestones.map((m,i)=><article key={m.title} className="surface relative rounded-2xl p-6 sm:ml-8"><span className="absolute -left-[2.15rem] top-7 hidden h-4 w-4 rounded-full border-4 border-violet-500 bg-white sm:block"/><p className="text-xs font-bold uppercase tracking-widest text-fuchsia-500">{m.date}</p><h3 className="mt-2 text-lg font-bold">{m.title}</h3><p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{m.detail}</p></article>)}</div>
  </section>
  <section><SectionTitle eyebrow="FERRAMENTAS E CONHECIMENTOS" title="Tecnologias que estudo"/>
   <div className="mx-auto flex max-w-3xl flex-wrap justify-center gap-3">{skills.map(skill=><span key={skill} className="rounded-full border border-violet-300/40 bg-violet-500/5 px-5 py-3 text-sm font-semibold text-violet-700 dark:text-violet-200">{skill}</span>)}</div>
   <p className="mt-5 text-center text-xs text-slate-500 dark:text-slate-400">Lista de tecnologias com as quais tenho estudado e praticado; meu nível de experiência está em evolução.</p>
  </section>
 </div>
}
