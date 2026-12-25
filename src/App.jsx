import { useEffect, useState } from 'react'
import { Pip } from './Robot'
import { skills, projects } from './data'

const EMAIL = 'rishicsolanki1548@gmail.com', GH = 'https://github.com/Rishi737-beep', LI = 'https://www.linkedin.com/in/rishi-solanki-860b80319/'
const ext = { target: '_blank', rel: 'noreferrer' }
const H = ({ children }) => <h2 className="mb-10 text-4xl font-extrabold md:text-6xl">{children}</h2>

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
    <div className="relative overflow-hidden bg-[var(--blue)] text-white">
      <nav className="wrap relative flex flex-wrap justify-between gap-4 py-5 font-semibold">
        <span>Rish Solanki</span>
        <span className="flex flex-wrap gap-5">{['Projects', 'About', 'Skills', 'Contact'].map(n => <a key={n} href={'#' + n.toLowerCase()} className="hover:underline">{n}</a>)}</span>
      </nav>
      <header id="top" className="wrap relative flex min-h-[85vh] flex-col justify-end pb-16 pt-16 [text-shadow:0_2px_12px_#2337c6]">
        <h1 key={String(intro && on)} aria-label="I build AI that does the work." className="text-[clamp(3rem,11vw,8.5rem)] font-extrabold leading-[.92] tracking-tight">{['I build AI', 'that does', 'the work.'].map((l, n) =>
          <span key={l} aria-hidden className={'block pb-2 ' + (n === 2 ? 'text-[var(--sun)]' : '')}>{l.split(' ').map((w, k) =>
            <span key={k} className="mr-[.25em] inline-block whitespace-nowrap">{[...w].map((c, j) =>
              <span key={j} className="drop" style={{ animationDelay: (n * .25 + k * .15 + j * .05) + 's' }}><span className="wavy" style={{ animationDelay: (2 + n * .2 + k * .2 + j * .07) + 's' }}><span className="hop">{c}</span></span></span>)}</span>)}</span>)}</h1>
        <div className="mt-10 grid gap-6 border-t-2 border-white/40 pt-6 md:grid-cols-2">
          <p className="text-xl">AI Engineer and AI Agent Developer, learning by building with LLMs, agents and automation.</p>
          <div className="flex flex-wrap items-start gap-3 md:justify-end">
            <a className="btn bg-[var(--sun)] text-[#14161f]" href="#projects">View projects</a><a className="btn" href="#contact">Contact me</a>
            <a className="btn" href={GH} {...ext}>GitHub</a><a className="btn" href={LI} {...ext}>LinkedIn</a>
          </div>
        </div>
      </header>
    </div>
    <main>
      <section id="projects" className="wrap py-24">
        <H>Selected work</H>
        <div className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
          <div className="border-t-2">{projects.map((q, n) => <button key={q.name} aria-pressed={n === i} onClick={() => setI(n)}
            className={'block w-full cursor-pointer border-b-2 px-3 py-5 text-left text-2xl font-semibold ' + (n === i ? 'bg-[var(--sun)] text-[#14161f]' : 'hover:pl-6')}>{q.name}</button>)}</div>
          <article aria-live="polite">
            {p.image && <img src={p.image} alt={p.name + ' screenshot'} className="mb-6 border-2"/>}
            <p className="text-3xl font-semibold leading-tight">{p.about}</p>
            <p className="mt-4 text-lg opacity-75">{p.problem}</p>
            <ul className="my-6">{p.features.map(f => <li key={f} className="border-t py-2">{f}</li>)}</ul>
            <p className="mb-6 font-semibold">Built with {p.tech}</p>
            <div className="flex gap-3">{p.github && <a className="btn" href={p.github} {...ext}>View code</a>}{p.demo && <a className="btn" href={p.demo} {...ext}>Live demo</a>}</div>
          </article>
        </div>
      </section>
      <section id="about" className="bg-[var(--sun)] py-24 text-[#14161f]">
        <div className="wrap">
          <H>Hello, I'm Rish.</H>
          <div className="grid gap-8 text-xl leading-relaxed md:grid-cols-2">
            <p>I'm passionate about building intelligent systems that solve real-world problems. I explore Artificial Intelligence, Machine Learning and emerging AI technologies to turn ideas into practical applications.</p>
            <p>My interests are AI-powered applications, intelligent automation, Large Language Models and AI Agents. I want to create technology that is meaningful, useful and impactful.</p>
          </div>
          <p className="mt-12 text-3xl font-extrabold">Always learning. Always building. Always exploring what's next in AI.</p>
          <p className="mt-10 border-t-2 border-[#14161f] pt-4 font-semibold">B.Tech in Information Technology, UPL University of Sustainable Technology. Expected 2028.</p>
        </div>
      </section>
      <section id="skills" className="wrap py-24">
        <H>What I work with</H>
        {Object.entries(skills).map(([k, v]) => <div key={k} className="grid gap-2 border-t-2 py-5 md:grid-cols-[1fr_2.5fr]">
          <h3 className="font-semibold">{k}</h3><p className="text-2xl">{v}</p></div>)}
      </section>
    </main>
    <footer id="contact" className="bg-[var(--blue)] pb-32 pt-24 text-white">
      <div className="wrap">
        <H>Have an idea? Let's talk.</H>
        <a href={'mailto:' + EMAIL} className="break-all text-2xl font-semibold underline md:text-4xl">{EMAIL}</a>
        <div className="mt-8 flex flex-wrap gap-3"><button className="btn cursor-pointer" onClick={copy}>{copied ? 'Email copied' : 'Copy email'}</button>
          <a className="btn" href={GH} {...ext}>GitHub</a><a className="btn" href={LI} {...ext}>LinkedIn</a></div>
      </div>
    </footer>
  </>
}
