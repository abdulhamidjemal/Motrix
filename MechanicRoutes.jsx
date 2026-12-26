import { Route, Routes } from 'react-router-dom'
import MechanicLayout from '../../layouts/MechanicLayout.jsx'
import { Overview, Tasks } from './Lists.jsx'
import JobDetails from './JobDetails.jsx'
import { Notifications, Profile } from './Account.jsx'

export default function MechanicRoutes() {
  return (
    <Routes>
      <Route element={<MechanicLayout />}>
        <Route index element={<Overview />} />
        <Route path="tasks" element={<Tasks key="tasks" />} />
        <Route path="tasks/:id" element={<JobDetails />} />
        <Route path="history" element={<Tasks key="history" history />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="profile" element={<Profile />} />
      </Route>
    </Routes>
  )
}
