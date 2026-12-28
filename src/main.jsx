import { StrictMode, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { email, linkedin, jobs, skills, education } from './data'
import { Incident, Terminal } from './widgets'
import './style.css'

const sections = ['experience', 'skills', 'terminal', 'education', 'contact']

function App() {
  const [theme, setTheme] = useState(() => matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark')
  const [playing, setPlaying] = useState(false)
  const [menu, setMenu] = useState(false)
  const [group, setGroup] = useState('Observability')
  const [open, setOpen] = useState(0)
  const video = useRef(null)
  useEffect(() => { document.documentElement.dataset.theme = theme }, [theme])
  useEffect(() => {
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData)
      video.current.play().catch(() => {})
  }, [])

  return (
    <>
      <video ref={video} className="bg" muted loop playsInline preload="none" poster="./poster.jpg" aria-hidden="true"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
        <source src="./background.mp4" type="video/mp4" />
      </video>
      <nav>
        <a href="#top" className="logo">Pasan Karunasekara</a>
        <button className="chip menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>Menu</button>
        <div className={menu ? 'links open' : 'links'} onClick={() => setMenu(false)}>
          {sections.map(s => <a key={s} href={'#' + s}>{s[0].toUpperCase() + s.slice(1)}</a>)}
        </div>
        <button className="chip" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? 'Light' : 'Dark'} mode</button>
      </nav>
      <img className="figure" src="./pasan.webp" alt="Pasan Karunasekara in a black suit" />
      <main id="top">
        <header>
          <div>
            <h1>Pasan Karunasekara</h1>
            <p className="lead">I’m an Associate Site Reliability Engineer at IFS. I keep cloud-hosted systems reliable, observable and recoverable.</p>
            <a className="btn" href="#contact">Get in touch</a>
          </div>
          <Incident />
        </header>

        <section id="experience">
          <h2>Where I’ve worked</h2>
          {jobs.map(([date, role, co, text], i) => (
            <div className="job" key={role}>
              <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                <time>{date}</time><strong>{role}, {co}</strong><span>{open === i ? '−' : '+'}</span>
              </button>
              {open === i && <p>{text}</p>}
            </div>
          ))}
        </section>

        <section id="skills">
          <h2>Tools and practices</h2>
          <div className="row">{Object.keys(skills).map(k => <button key={k} className="chip" aria-pressed={k === group} onClick={() => setGroup(k)}>{k}</button>)}</div>
          <ul className="skills">{skills[group].map(s => <li key={s}>{s}</li>)}</ul>
        </section>

        <section id="terminal"><h2>Ask my terminal</h2><Terminal /></section>

        <section id="education">
          <h2>Education and leadership</h2>
          <dl>{education.map(([t, w]) => <div key={t}><dt>{t}</dt><dd>{w}</dd></div>)}</dl>
        </section>

        <section id="contact">
          <h2>Let’s talk</h2>
          <p>Open to conversations about reliability engineering, observability or cloud operations.</p>
          <div className="row">
            <a className="btn" href={linkedin} target="_blank" rel="noopener noreferrer">Message me on LinkedIn</a>
            {email && <a className="chip" href={'mailto:' + email}>Email me</a>}
          </div>
        </section>
      </main>
      <button className="chip motion" onClick={() => playing ? video.current.pause() : video.current.play()}>{playing ? 'Pause' : 'Play'} background</button>
    </>
  )
}
createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
