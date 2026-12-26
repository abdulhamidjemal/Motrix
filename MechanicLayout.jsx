import { NavLink, Outlet } from 'react-router-dom'
import { Bell, ClipboardList, History, LayoutDashboard, User } from 'lucide-react'
import { useMechanicState } from '../pages/mechanic/store.js'

const LINKS = [
  ['/mechanic', 'Overview', LayoutDashboard],
  ['/mechanic/tasks', 'My tasks', ClipboardList],
  ['/mechanic/history', 'History', History],
  ['/mechanic/notifications', 'Notifications', Bell],
  ['/mechanic/profile', 'Profile', User],
]

export default function MechanicLayout() {
  const store = useMechanicState()
  const unread = store.notifications.filter((n) => !n.read).length
  return (
    <div className="min-h-screen bg-background md:flex">
      <aside className="bg-primary p-3 md:w-60 md:shrink-0 md:p-4">
        <p className="px-3 py-2 text-lg font-bold text-white">MOTRIX</p>
        <nav aria-label="Mechanic" className="flex gap-1 overflow-x-auto md:flex-col">
          {LINKS.map(([to, label, Icon]) => (
            <NavLink key={to} to={to} end={to === '/mechanic'}
              className={({ isActive }) => `flex shrink-0 items-center gap-2 rounded-md px-3 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-accent ${isActive ? 'bg-accent text-primary' : 'text-white hover:bg-primary-light'}`}>
              <Icon className="h-4 w-4" aria-hidden="true" />
              {label}
              {label === 'Notifications' && unread > 0 && <span className="rounded-full bg-surface px-1.5 text-xs text-primary">{unread}</span>}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="mx-auto w-full max-w-4xl min-w-0 space-y-5 p-4 sm:p-8">
        <Outlet context={store} />
      </main>
    </div>
  )
}
