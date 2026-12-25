import { useEffect, useState } from 'react'
import { Pip } from './Robot'
import { Navbar } from './components/Navbar'
import { KaiMascot } from './components/KaiMascot'
import { skills, projects } from './data'

const EMAIL = 'rishicsolanki1548@gmail.com', GH = 'https://github.com/Rishi737-beep', LI = 'https://www.linkedin.com/in/rishi-solanki-860b80319/'
const ext = { target: '_blank', rel: 'noreferrer' }
const H = ({ children }) => (
  <h2 className="mb-6 text-[clamp(1.75rem,3.6vw,3.1rem)] font-extrabold leading-[1.08] tracking-tight md:mb-8">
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
      <header id="top" className="relative mx-auto flex w-full max-w-[82rem] flex-1 flex-col justify-between gap-5 px-4 pb-6 pt-4 sm:px-6 md:px-10 md:pb-8 md:pt-5 lg:gap-6 lg:px-12 [text-shadow:0_2px_12px_#2337c6]">
        <div className="my-auto grid items-center gap-6 md:grid-cols-[minmax(0,1.18fr)_minmax(240px,0.82fr)] lg:grid-cols-[minmax(0,1.15fr)_minmax(340px,0.85fr)] xl:grid-cols-[minmax(0,1.12fr)_minmax(380px,440px)] lg:gap-10">
          <h1 key={String(intro && on)} aria-label="I build AI that does the work." className="text-[clamp(2.3rem,10vw,3.8rem)] font-extrabold leading-[.94] tracking-tight md:text-[clamp(2.75rem,5.4vw,6.2rem)]">{['I build AI', 'that does', 'the work.'].map((l, n) =>
            <span key={l} aria-hidden className={'block pb-1 sm:pb-1.5 ' + (n === 2 ? 'text-[var(--sun)]' : '')}>{l.split(' ').map((w, k) =>
              <span key={k} className="mr-[.25em] inline-block whitespace-nowrap">{[...w].map((c, j) =>
                <span key={j} className="drop" style={{ animationDelay: (n * .25 + k * .15 + j * .05) + 's' }}><span className="wavy" style={{ animationDelay: (2 + n * .2 + k * .2 + j * .07) + 's' }}><span className="hop">{c}</span></span></span>)}</span>)}</span>)}</h1>
          <KaiMascot />
        </div>
        <div className="grid gap-4 border-t-2 border-white/40 pt-4 sm:gap-5 sm:pt-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <p className="max-w-[52ch] text-[clamp(0.9rem,1.08vw,1.08rem)] leading-relaxed">AI Engineer and AI Agent Developer, learning by building with LLMs, agents and automation.</p>
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 md:justify-end">
            <a className="btn bg-[var(--sun)] text-[#14161f]" href="#projects">View projects</a><a className="btn" href="#contact">Contact me</a>
            <a className="btn" href={GH} {...ext}>GitHub</a><a className="btn" href={LI} {...ext}>LinkedIn</a>
          </div>
        </div>
      </header>
    </div>
    <main className="overflow-x-clip">
      <section id="projects" className="wrap py-14 sm:py-16 md:py-20 lg:py-[5.25rem]">
        <H>Selected work</H>
        <div className="grid gap-6 md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.48fr)] md:gap-8 lg:gap-10">
          <div className="flex flex-col gap-2.5" role="tablist" aria-label="Projects">
            {projects.map((q, n) => {
              const active = n === i
              return (
                <button
                  key={q.name}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setI(n)}
                  className={
                    'group flex w-full cursor-pointer items-center justify-between gap-3 border-2 border-[var(--ink)] px-3.5 py-3.5 text-left transition-all sm:px-4 sm:py-4 ' +
                    (active
                      ? 'bg-[var(--sun)] text-[#14161f] shadow-[4px_4px_0_var(--ink)] -translate-x-0.5 -translate-y-0.5'
                      : 'bg-transparent hover:bg-[var(--sun)]/15 hover:translate-x-1')
                  }
                >
                  <span className="flex min-w-0 items-baseline gap-2.5">
                    <span className="text-xs font-extrabold opacity-60 sm:text-sm">0{n + 1}</span>
                    <span className="truncate text-[clamp(0.98rem,1.35vw,1.18rem)] font-bold leading-snug">{q.name}</span>
                  </span>
                  {q.flagship && (
                    <span className="shrink-0 rounded-full border-2 border-[#14161f] bg-white px-2 py-0.5 text-[11px] font-extrabold text-[#14161f]">
                      Flagship
                    </span>
                  )}
                </button>
              )
            })}
          </div>
          <article aria-live="polite" className="card min-w-0 bg-[var(--paper)] p-5 sm:p-6 md:p-7">
            {p.image && <img src={p.image} alt={p.name + ' screenshot'} className="mb-5 aspect-video w-full border-2 border-[var(--ink)] object-cover"/>}
            <div className="mb-2.5 flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-extrabold uppercase tracking-wider opacity-60 sm:text-xs">Project 0{i + 1} / 0{projects.length}</span>
              {p.flagship && (
                <span className="rounded-full border-2 border-[#14161f] bg-[var(--sun)] px-2 py-0.5 text-[11px] font-extrabold text-[#14161f]">
                  Flagship
                </span>
              )}
            </div>
            <p className="text-[clamp(1.2rem,1.9vw,1.6rem)] font-extrabold leading-tight">{p.about}</p>
            <p className="mt-3 border-l-4 border-[var(--sun)] pl-3.5 text-[clamp(0.9rem,1.05vw,1rem)] leading-relaxed opacity-80">{p.problem}</p>
            <ul className="my-5 divide-y divide-[var(--ink)]/20 border-y-2 border-[var(--ink)]/20 text-[clamp(0.88rem,1vw,0.96rem)]">
              {p.features.map(f => (
                <li key={f} className="flex items-start gap-2.5 py-2 leading-snug">
                  <span aria-hidden="true" className="mt-0.5 font-extrabold text-[var(--blue)] dark:text-[var(--sun)]">→</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <div className="mb-5">
              <p className="mb-2 text-[11px] font-extrabold uppercase tracking-wider opacity-60">Built with</p>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {p.tech.split(',').map(t => (
                  <span key={t} className="chip">{t.trim()}</span>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {p.github && <a className="btn bg-[var(--sun)] text-[#14161f]" href={p.github} {...ext}>View code</a>}
              {p.demo && <a className="btn" href={p.demo} {...ext}>Live demo</a>}
              {!p.github && !p.demo && <span className="text-xs font-semibold opacity-60 sm:text-sm">Source & demo coming soon</span>}
            </div>
          </article>
        </div>
      </section>
      <section id="about" className="bg-[var(--sun)] py-14 text-[#14161f] sm:py-16 md:py-20 lg:py-[5.25rem]">
        <div className="wrap">
          <H>Hello, I'm Rish.</H>
          <div className="grid gap-5 text-[clamp(0.92rem,1.08vw,1.08rem)] leading-relaxed md:grid-cols-2 md:gap-8">
            <p>I'm passionate about building intelligent systems that solve real-world problems. I explore Artificial Intelligence, Machine Learning and emerging AI technologies to turn ideas into practical applications.</p>
            <p>My interests are AI-powered applications, intelligent automation, Large Language Models and AI Agents. I want to create technology that is meaningful, useful and impactful.</p>
          </div>
          <div className="mt-8 grid gap-3.5 sm:grid-cols-3 md:mt-10 md:gap-4">
            <div className="border-2 border-[#14161f] bg-white p-4 shadow-[4px_4px_0_#14161f]">
              <p className="text-[11px] font-extrabold uppercase tracking-wider opacity-60">Role</p>
              <p className="mt-1 text-[clamp(0.95rem,1.15vw,1.08rem)] font-extrabold leading-snug">AI Engineer &amp; Agent Developer</p>
            </div>
            <div className="border-2 border-[#14161f] bg-white p-4 shadow-[4px_4px_0_#14161f]">
              <p className="text-[11px] font-extrabold uppercase tracking-wider opacity-60">Core Focus</p>
              <p className="mt-1 text-[clamp(0.95rem,1.15vw,1.08rem)] font-extrabold leading-snug">LLMs, RAG, LangGraph &amp; Automation</p>
            </div>
            <div className="border-2 border-[#14161f] bg-white p-4 shadow-[4px_4px_0_#14161f]">
              <p className="text-[11px] font-extrabold uppercase tracking-wider opacity-60">Education</p>
              <p className="mt-1 text-[clamp(0.95rem,1.15vw,1.08rem)] font-extrabold leading-snug">B.Tech IT, UPL University (2028)</p>
            </div>
          </div>
          <p className="mt-8 border-t-2 border-[#14161f] pt-5 text-[clamp(1.15rem,2.1vw,1.65rem)] font-extrabold leading-snug md:mt-10">Always learning. Always building. Always exploring what's next in AI.</p>
        </div>
      </section>
      <section id="skills" className="wrap py-14 sm:py-16 md:py-20 lg:py-[5.25rem]">
        <H>What I work with</H>
        <div className="grid gap-3.5 sm:grid-cols-2 md:gap-4 xl:grid-cols-3">
          {Object.entries(skills).map(([k, v]) => (
            <div key={k} className="card flex h-full flex-col gap-3 bg-[var(--paper)] p-4 sm:p-5">
              <h3 className="border-b-2 border-[var(--ink)]/20 pb-2.5 text-[clamp(0.98rem,1.18vw,1.12rem)] font-extrabold">{k}</h3>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {v.split(',').map(skill => (
                  <span key={skill} className="chip">{skill.trim()}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
    <footer id="contact" className="overflow-x-clip bg-[var(--blue)] pb-20 pt-14 text-white sm:pt-16 md:pb-12 md:pt-20">
      <div className="wrap">
        <div className="inline-flex items-center gap-2 rounded-full border-2 border-white/40 px-3 py-1 text-[11px] font-bold uppercase tracking-wider sm:text-xs">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--sun)]"/>
          Open to collaborations &amp; AI roles
        </div>
        <div className="mt-5">
          <H>Have an idea? Let's talk.</H>
        </div>
        <a href={'mailto:' + EMAIL} className="inline-block break-all text-[clamp(1.05rem,2.4vw,1.85rem)] font-bold underline decoration-[var(--sun)] decoration-2 underline-offset-4 transition-opacity hover:opacity-85">{EMAIL}</a>
        <div className="mt-6 flex flex-wrap gap-2 sm:gap-2.5">
          <button className="btn cursor-pointer bg-[var(--sun)] text-[#14161f]" onClick={copy}>{copied ? 'Email copied ✓' : 'Copy email'}</button>
          <a className="btn" href={GH} {...ext}>GitHub</a>
          <a className="btn" href={LI} {...ext}>LinkedIn</a>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t-2 border-white/25 pt-5 text-xs font-semibold text-white/85 sm:text-sm">
          <span>© 2026 Rishi Solanki. Built with React &amp; Tailwind.</span>
          <a href="#top" className="transition-colors hover:text-[var(--sun)]">Back to top ↑</a>
        </div>
      </div>
    </footer>
  </>
}
