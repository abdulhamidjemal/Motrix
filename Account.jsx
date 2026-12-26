import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button, Card, Input, SectionHeading } from '../../components/ui'
import { useMechanic } from './store.js'

export function Notifications() {
  const { notifications, setData } = useMechanic()
  const mark = (match) => setData((d) => ({ ...d, notifications: d.notifications.map((n) => (match(n) ? { ...n, read: true } : n)) }))
  return (
    <>
      <SectionHeading as="h1" title="Notifications" action={<Button variant="outline" size="sm" onClick={() => mark(() => true)}>Mark all as read</Button>} />
      {!notifications.length && <Card><p className="motrix-supporting">No notifications.</p></Card>}
      {notifications.map((n) => (
        <Link key={n.id} to={`/mechanic/tasks/${n.jobId}`} onClick={() => mark((x) => x.id === n.id)} className="block">
          <Card interactive padding="sm"><p className={n.read ? 'motrix-supporting' : 'motrix-body font-semibold'}>{!n.read && 'New: '}{n.text}</p></Card>
        </Link>
      ))}
    </>
  )
}

export function Profile() {
  const { profile, setData } = useMechanic()
  const [form, setForm] = useState(profile)
  const [saved, setSaved] = useState(false)
  const change = (key) => (e) => { setForm({ ...form, [key]: e.target.value }); setSaved(false) }
  const save = (e) => {
    e.preventDefault()
    setData((d) => ({ ...d, profile: form }))
    setSaved(true)
  }
  return (
    <>
      <SectionHeading as="h1" title="Profile" />
      <Card>
        <form onSubmit={save} className="space-y-4">
          <Input label="Name" required value={form.name} onChange={change('name')} />
          <Input label="Phone" type="tel" required value={form.phone} onChange={change('phone')} />
          <Input label="Specialty" value={form.specialty} onChange={change('specialty')} />
          <label className="motrix-label block">Availability
            <select className="block h-10 w-full rounded-md border border-border-strong bg-surface px-2" value={form.availability} onChange={change('availability')}>
              <option>Available</option><option>Busy</option><option>Off duty</option>
            </select>
          </label>
          <Button type="submit">Save profile</Button>
          <p role="status" className="motrix-supporting">{saved ? 'Profile saved.' : ''}</p>
        </form>
      </Card>
    </>
  )
}
