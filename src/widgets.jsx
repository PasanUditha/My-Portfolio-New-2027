import { useEffect, useRef, useState } from 'react'
import { jobs, skills, linkedin } from './data'

const steps = [
  ['Detect','An alert fires: latency is above its threshold.'],
  ['Triage','Check dashboards and find which service is affected.'],
  ['Restore','Bring in the resolver group and recover the service.'],
  ['Document','Write it up so the next person on call is faster.'],
]
export function Incident() {
  const [step, setStep] = useState(-1)
  const done = step === steps.length - 1
  const live = step >= 0 && step < 2
  return (
    <div className={'panel incident' + (live ? ' alerting' : '')}>
      <h2>{step < 0 ? 'How I handle an alert' : live ? 'Demo alert active' : 'Demo service recovered'}</h2>
      <svg viewBox="0 0 300 70" role="img" aria-label="Simulated latency graph">
        <path d={live ? 'M0 52L60 50L100 54L140 48L170 10L200 18L230 8L260 16L300 12' : 'M0 52L60 50L100 54L140 48L170 52L200 49L230 53L260 50L300 51'} />
      </svg>
      <ol>{steps.map(([n, t], i) => <li key={n} className={i <= step ? 'on' : ''}><b>{n}</b>{i === step && <span>{t}</span>}</li>)}</ol>
      <button className="btn" onClick={() => setStep(done ? -1 : step + 1)}>
        {step < 0 ? 'Trigger a test alert' : done ? 'Reset demo' : 'Next step'}
      </button>
    </div>
  )
}

const commands = {
  help: 'Try: whoami, skills, jobs, contact, clear',
  whoami: 'Pasan Karunasekara, Associate SRE at IFS',
  skills: Object.values(skills).flat().join(', '),
  jobs: jobs.map(j => `${j[0]}: ${j[1]}, ${j[2]}`).join('\n'),
  contact: linkedin,
}
export function Terminal() {
  const [log, setLog] = useState([['help', commands.help]])
  const [value, setValue] = useState('')
  const box = useRef(null)
  useEffect(() => { box.current.scrollTop = box.current.scrollHeight }, [log])
  const run = e => {
    if (e.key !== 'Enter') return
    const c = value.trim().toLowerCase()
    setLog(c === 'clear' ? [] : [...log, [c, Object.hasOwn(commands, c) ? commands[c] : 'Command not found. Type help.']])
    setValue('')
  }
  return (
    <div className="panel term" ref={box}>
      <div aria-live="polite">{log.map(([c, out], i) => <div key={i}><em>$ {c}</em><p>{out}</p></div>)}</div>
      <label>$ <input value={value} onChange={e => setValue(e.target.value)} onKeyDown={run} aria-label="Terminal command" placeholder="type a command" spellCheck="false" autoCapitalize="off" /></label>
    </div>
  )
}
