import { Link } from 'react-router-dom'
import { Badge, Card } from '../../components/ui'
import { STAGES } from '../../data/mechanic.js'

export const PRIORITY = { High: 'danger', Medium: 'warning', Low: 'default' }

export default function JobList({ jobs, empty }) {
  if (!jobs.length) return <Card><p className="motrix-supporting">{empty}</p></Card>
  return (
    <ul className="space-y-3">
      {jobs.map((j) => (
        <li key={j.id}>
          <Link to={`/mechanic/tasks/${j.id}`} className="block rounded-lg focus-visible:outline-2 focus-visible:outline-accent">
            <Card interactive padding="sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="motrix-card-title">{j.title}</h3>
                <Badge variant={PRIORITY[j.priority]}>{j.priority} priority</Badge>
              </div>
              <p className="motrix-supporting">{j.vehicle}, {j.plate}</p>
              <p className="motrix-meta mt-2">{j.id}: {STAGES[j.stage]}, {j.date}</p>
            </Card>
          </Link>
        </li>
      ))}
    </ul>
  )
}
