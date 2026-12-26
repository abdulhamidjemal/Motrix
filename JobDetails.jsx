import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Badge, Button, Card, Input, SectionHeading } from '../../components/ui'
import { APPROVAL, PARTS, READY, STAGES } from '../../data/mechanic.js'
import { useMechanic } from './store.js'
import { PRIORITY } from './JobList.jsx'

const FIELD = 'w-full rounded-md border border-border-strong bg-surface p-2.5 text-sm focus-visible:outline-2 focus-visible:outline-accent disabled:bg-surface-muted'

export default function JobDetails() {
  const { id } = useParams()
  const { jobs, updateJob, setData } = useMechanic()
  const [part, setPart] = useState(PARTS[0])
  const [qty, setQty] = useState(1)
  const [confirming, setConfirming] = useState(false)
  const job = jobs.find((j) => j.id === id)
  if (!job) return <p>Repair not found. <Link className="underline" to="/mechanic/tasks">Back to my tasks</Link></p>

  const done = job.stage >= READY
  const waiting = job.stage === APPROVAL && !job.approved
  const next = STAGES[job.stage + 1]

  const advance = () => {
    updateJob(id, { stage: job.stage + 1, completedOn: job.stage + 1 === READY ? new Date().toLocaleDateString('en-CA') : undefined })
    setData((d) => ({ ...d, notifications: [{ id: Date.now(), jobId: id, read: false, text: `${id} moved to ${next}.` }, ...d.notifications] }))
    setConfirming(false)
  }
  const addPart = () => {
    const amount = Math.max(1, Math.floor(qty) || 1)
    const found = job.parts.find((p) => p.name === part)
    updateJob(id, { parts: found ? job.parts.map((p) => (p === found ? { ...p, qty: p.qty + amount } : p)) : [...job.parts, { name: part, qty: amount }] })
    setQty(1)
  }

  return (
    <>
      <SectionHeading as="h1" title={job.title} description={`${job.id}: ${job.vehicle}, ${job.plate}`}
        action={<Badge variant={PRIORITY[job.priority]}>{job.priority} priority</Badge>} />
      <Card>
        <p className="motrix-body">{job.description}</p>
        <p className="motrix-supporting mt-2">Customer: {job.customer}, {job.phone}</p>
        {job.completedOn && <p className="motrix-supporting">Completed: {job.completedOn}</p>}
      </Card>

      <Card header={<h2 className="motrix-card-title">Repair progress</h2>}>
        <ol className="space-y-2">
          {STAGES.map((s, i) => (
            <li key={s} aria-current={i === job.stage ? 'step' : undefined} className={`border-l-4 pl-3 text-sm ${i < job.stage ? 'border-success' : i === job.stage ? 'border-accent font-semibold' : 'border-border text-text-secondary'}`}>{s}</li>
          ))}
        </ol>
        {waiting && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <p className="motrix-supporting">Waiting for the customer to approve.</p>
            <Button size="sm" variant="outline" onClick={() => updateJob(id, { approved: true })}>Simulate approval</Button>
          </div>
        )}
        {!done && (
          <div className="mt-4 flex flex-wrap gap-2">
            {confirming ? (
              <>
                <Button onClick={advance}>Confirm completion</Button>
                <Button variant="ghost" onClick={() => setConfirming(false)}>Cancel</Button>
              </>
            ) : (
              <Button disabled={waiting} onClick={() => (job.stage + 1 === READY ? setConfirming(true) : advance())}>Move to {next.toLowerCase()}</Button>
            )}
          </div>
        )}
      </Card>

      <Card header={<h2 className="motrix-card-title">Work record</h2>}>
        <div className="space-y-3">
          {['inspection', 'diagnosis', 'notes'].map((key) => (
            <label key={key} className="motrix-label block capitalize">{key}
              <textarea rows="3" disabled={done} className={FIELD} value={job[key]} onChange={(e) => updateJob(id, { [key]: e.target.value })} />
            </label>
          ))}
          <p className="motrix-meta">Changes save automatically in this browser.</p>
        </div>
      </Card>

      <Card header={<h2 className="motrix-card-title">Parts used</h2>}>
        {!job.parts.length && <p className="motrix-supporting">No parts recorded.</p>}
        <ul>
          {job.parts.map((p) => (
            <li key={p.name} className="flex items-center justify-between gap-2 py-1 text-sm">
              <span>{p.name} × {p.qty}</span>
              {!done && <Button size="sm" variant="ghost" aria-label={`Remove ${p.name}`} onClick={() => updateJob(id, { parts: job.parts.filter((x) => x !== p) })}>Remove</Button>}
            </li>
          ))}
        </ul>
        {!done && (
          <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-end">
            <label className="motrix-label block flex-1">Part
              <select className={`${FIELD} h-10 py-0`} value={part} onChange={(e) => setPart(e.target.value)}>
                {PARTS.map((p) => <option key={p}>{p}</option>)}
              </select>
            </label>
            <Input label="Quantity" type="number" min="1" containerClassName="sm:w-28" value={qty} onChange={(e) => setQty(e.target.value)} />
            <Button variant="secondary" onClick={addPart}>Add part</Button>
          </div>
        )}
      </Card>
    </>
  )
}
