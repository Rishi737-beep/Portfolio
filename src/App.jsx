import { useEffect, useState } from 'react'
import { Pip } from './Robot'
import { Navbar } from './components/Navbar'
import { KaiMascot } from './components/KaiMascot'
import { skills, projects } from './data'

const EMAIL = 'rishicsolanki1548@gmail.com', GH = 'https://github.com/Rishi737-beep', LI = 'https://www.linkedin.com/in/rishi-solanki-860b80319/'
const ext = { target: '_blank', rel: 'noreferrer' }
const H = ({ children }) => (
  <h2 className="mb-8 text-[clamp(2rem,4.5vw,3.75rem)] font-extrabold leading-[1.08] tracking-tight md:mb-10">
    {children}
  </h2>
)

export default function App() {
  const on = true
  useEffect(() => { document.documentElement.dataset.motion = on ? 'on' : 'off' }, [on])
  const [i, setI] = useState(0), [copied, setCopied] = useState(false), p = projects[i]
  const [intro, setIntro] = useState(true)
  useEffect(() => { const t = setTimeout(() => setIntro(false), 2000); return () => clearTimeout(t) }, [])
  const copy = () => navigator.clipboard.writeText(EMAIL).then(() => setCopied(true))
  return <>
    {intro && on && <button onClick={() => setIntro(false)} aria-label="Skip intro" className="intro fixed inset-0 z-[70] grid cursor-pointer place-items-center bg-[var(--blue)]"><span className="splash"><span>Hi, I’m<br/>Rish!</span></span></button>}
    <Pip on={on}/>
    <div className="relative flex min-h-[100svh] flex-col overflow-x-clip bg-[var(--blue)] text-white">
      <Navbar />
      <header id="top" className="relative mx-auto flex w-full max-w-[96rem] flex-1 flex-col justify-between gap-8 px-4 pb-8 pt-6 sm:px-6 md:px-10 md:pb-10 md:pt-8 lg:px-12 [text-shadow:0_2px_12px_#2337c6]">
        <div className="my-auto grid items-center gap-8 md:grid-cols-[minmax(0,1.15fr)_minmax(250px,0.85fr)] lg:grid-cols-[minmax(0,1.1fr)_minmax(380px,0.9fr)] xl:grid-cols-[minmax(0,1fr)_minmax(460px,580px)] lg:gap-12">
          <h1 key={String(intro && on)} aria-label="I build AI that does the work." className="text-[clamp(2.5rem,11vw,4.5rem)] font-extrabold leading-[.94] tracking-tight md:text-[clamp(3rem,6.4vw,7.5rem)]">{['I build AI', 'that does', 'the work.'].map((l, n) =>
            <span key={l} aria-hidden className={'block pb-1.5 sm:pb-2 ' + (n === 2 ? 'text-[var(--sun)]' : '')}>{l.split(' ').map((w, k) =>
              <span key={k} className="mr-[.25em] inline-block whitespace-nowrap">{[...w].map((c, j) =>
                <span key={j} className="drop" style={{ animationDelay: (n * .25 + k * .15 + j * .05) + 's' }}><span className="wavy" style={{ animationDelay: (2 + n * .2 + k * .2 + j * .07) + 's' }}><span className="hop">{c}</span></span></span>)}</span>)}</span>)}</h1>
          <KaiMascot />
        </div>
        <div className="grid gap-5 border-t-2 border-white/40 pt-5 sm:gap-6 sm:pt-6 md:grid-cols-2 md:items-start">
          <p className="max-w-[54ch] text-[clamp(0.95rem,1.25vw,1.25rem)] leading-relaxed">AI Engineer and AI Agent Developer, learning by building with LLMs, agents and automation.</p>
          <div className="flex flex-wrap items-start gap-2.5 sm:gap-3 md:justify-end">
            <a className="btn bg-[var(--sun)] text-[#14161f]" href="#projects">View projects</a><a className="btn" href="#contact">Contact me</a>
            <a className="btn" href={GH} {...ext}>GitHub</a><a className="btn" href={LI} {...ext}>LinkedIn</a>
          </div>
        </div>
      </header>
    </div>
    <main className="overflow-x-clip">
      <section id="projects" className="wrap py-16 sm:py-20 md:py-24 lg:py-28">
        <H>Selected work</H>
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:gap-10 lg:gap-12">
          <div className="border-t-2">{projects.map((q, n) => <button key={q.name} aria-pressed={n === i} onClick={() => setI(n)}
            className={'block w-full cursor-pointer border-b-2 px-3 py-4 text-left text-[clamp(1.125rem,1.8vw,1.5rem)] font-semibold transition-all sm:py-5 ' + (n === i ? 'bg-[var(--sun)] text-[#14161f]' : 'hover:pl-5')}>{q.name}</button>)}</div>
          <article aria-live="polite" className="min-w-0">
            {p.image && <img src={p.image} alt={p.name + ' screenshot'} className="mb-6 aspect-video w-full border-2 object-cover"/>}
            <p className="text-[clamp(1.35rem,2.4vw,1.875rem)] font-semibold leading-tight">{p.about}</p>
            <p className="mt-4 text-[clamp(0.95rem,1.2vw,1.125rem)] leading-relaxed opacity-75">{p.problem}</p>
            <ul className="my-6 text-[clamp(0.95rem,1.1vw,1.05rem)]">{p.features.map(f => <li key={f} className="border-t py-2.5">{f}</li>)}</ul>
            <p className="mb-6 text-[clamp(0.95rem,1.1vw,1.05rem)] font-semibold">Built with {p.tech}</p>
            <div className="flex flex-wrap gap-3">{p.github && <a className="btn" href={p.github} {...ext}>View code</a>}{p.demo && <a className="btn" href={p.demo} {...ext}>Live demo</a>}</div>
          </article>
        </div>
      </section>
      <section id="about" className="bg-[var(--sun)] py-16 text-[#14161f] sm:py-20 md:py-24 lg:py-28">
        <div className="wrap">
          <H>Hello, I'm Rish.</H>
          <div className="grid gap-6 text-[clamp(0.95rem,1.2vw,1.25rem)] leading-relaxed md:grid-cols-2 md:gap-8">
            <p>I'm passionate about building intelligent systems that solve real-world problems. I explore Artificial Intelligence, Machine Learning and emerging AI technologies to turn ideas into practical applications.</p>
            <p>My interests are AI-powered applications, intelligent automation, Large Language Models and AI Agents. I want to create technology that is meaningful, useful and impactful.</p>
          </div>
          <p className="mt-10 text-[clamp(1.35rem,2.8vw,2rem)] font-extrabold leading-snug md:mt-12">Always learning. Always building. Always exploring what's next in AI.</p>
          <p className="mt-8 border-t-2 border-[#14161f] pt-4 text-[clamp(0.95rem,1.15vw,1.1rem)] font-semibold md:mt-10">B.Tech in Information Technology, UPL University of Sustainable Technology. Expected 2028.</p>
        </div>
      </section>
      <section id="skills" className="wrap py-16 sm:py-20 md:py-24 lg:py-28">
        <H>What I work with</H>
        {Object.entries(skills).map(([k, v]) => <div key={k} className="grid gap-1.5 border-t-2 py-4 sm:py-5 md:grid-cols-[minmax(0,1fr)_minmax(0,2.5fr)] md:gap-6">
          <h3 className="text-[clamp(0.95rem,1.15vw,1.05rem)] font-semibold">{k}</h3><p className="break-words text-[clamp(1.05rem,1.7vw,1.5rem)] leading-snug">{v}</p></div>)}
      </section>
    </main>
    <footer id="contact" className="overflow-x-clip bg-[var(--blue)] pb-28 pt-16 text-white sm:pt-20 md:pb-32 md:pt-24">
      <div className="wrap">
        <H>Have an idea? Let's talk.</H>
        <a href={'mailto:' + EMAIL} className="break-all text-[clamp(1.15rem,3vw,2.25rem)] font-semibold underline">{EMAIL}</a>
        <div className="mt-8 flex flex-wrap gap-2.5 sm:gap-3"><button className="btn cursor-pointer" onClick={copy}>{copied ? 'Email copied' : 'Copy email'}</button>
          <a className="btn" href={GH} {...ext}>GitHub</a><a className="btn" href={LI} {...ext}>LinkedIn</a></div>
      </div>
    </footer>
  </>
}
