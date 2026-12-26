import { useState } from 'react'
import { Card, Input, SectionHeading } from '../../components/ui'
import { APPROVAL, READY } from '../../data/mechanic.js'
import { useMechanic } from './store.js'
import JobList from './JobList.jsx'

const today = () => new Date().toLocaleDateString('en-CA')

export function Overview() {
  const { jobs, notifications, profile } = useMechanic()
  const open = jobs.filter((j) => j.stage < READY)
  const stats = [
    ['Assigned', open.length],
    ['Pending', open.filter((j) => j.stage <= APPROVAL).length],
    ['Active', open.filter((j) => j.stage > APPROVAL).length],
    ['Completed', jobs.length - open.length],
  ]
  return (
    <>
      <SectionHeading as="h1" title={`Hello, ${profile.name}`} description="Your work at a glance." />
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map(([label, n]) => (
          <Card key={label} padding="sm"><dt className="motrix-meta">{label}</dt><dd className="motrix-page-title">{n}</dd></Card>
        ))}
      </dl>
      <SectionHeading title="Due now" />
      <JobList jobs={open.filter((j) => j.date <= today())} empty="Nothing due today." />
      <SectionHeading title="Upcoming" />
      <JobList jobs={open.filter((j) => j.date > today())} empty="No upcoming assignments." />
      <SectionHeading title="Recent activity" />
      <Card padding="sm">{notifications.slice(0, 4).map((n) => <p key={n.id} className="motrix-supporting">{n.text}</p>)}</Card>
    </>
  )
}

export function Tasks({ history = false }) {
  const { jobs } = useMechanic()
  const [query, setQuery] = useState('')
  const shown = jobs.filter((j) => (j.stage >= READY) === history &&
    `${j.id} ${j.title} ${j.vehicle} ${j.plate}`.toLowerCase().includes(query.toLowerCase()))
  return (
    <>
      <SectionHeading as="h1" title={history ? 'Repair history' : 'My tasks'} />
      <Input label="Search repairs" placeholder="Job number, vehicle or plate" value={query} onChange={(e) => setQuery(e.target.value)} />
      <JobList jobs={shown} empty={query ? 'No repairs match your search.' : 'No repairs here yet.'} />
    </>
  )
}
