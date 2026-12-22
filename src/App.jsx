
import LogoutButton from './components/LogoutButton.jsx'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { ArrowRight, Wrench } from 'lucide-react'

import DesignSystemPreview from './pages/development/DesignSystemPreview.jsx'
import Login from './pages/public/login.jsx'
import Register from './pages/public/Register.jsx'
import ProtectedRoute from './routes/ProtectedRoute.jsx'

import { USER_ROLES } from './data/role.js'

function WelcomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-12 text-center">
      <div className="w-full max-w-md rounded-lg border border-border bg-surface p-8 shadow-card">
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-md bg-primary text-accent">
          <Wrench className="h-5 w-5" strokeWidth={2.25} aria-hidden="true" />
        </div>

        <h1 className="motrix-page-title mt-5">MOTRIX</h1>

        <p className="mt-1.5 text-sm font-medium text-text-secondary">
          Drive In. We Take Care.
        </p>

        <p className="motrix-supporting mt-4">
          Frontend foundation initialized with Design System v1.0.
        </p>

        <div className="mt-6 flex flex-col gap-3">
          <Link
            to="/login"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-accent px-4 text-sm font-semibold text-primary shadow-xs transition-colors duration-150 hover:bg-accent-hover"
          >
            Sign In
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <Link
            to="/register"
            className="text-sm font-semibold text-text-secondary hover:text-accent"
          >
            Create Customer Account
          </Link>

          <Link
            to="/design-system"
            className="text-sm text-text-secondary underline"
          >
            Open Design System Preview
          </Link>
        </div>
      </div>
    </main>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<WelcomePage />} />
        <Route path="/design-system" element={<DesignSystemPreview />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected dashboard routes */}
        
        {/* Admin Dashboard */}
      <Route element={<ProtectedRoute allowedRoles={[USER_ROLES.ADMIN]} />}>
         <Route
             path="/admin"
            element={
            <div className="min-h-screen flex flex-col items-center justify-center gap-4">
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <LogoutButton />
            </div>
           }
            />
          </Route>

       {/* Mechanic Dashboard */}
     <Route element={<ProtectedRoute allowedRoles={[USER_ROLES.MECHANIC]} />}>
       <Route
       path="/mechanic"
       element={
       <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <h1 className="text-3xl font-bold">Mechanic Dashboard</h1>
        <LogoutButton />
      </div>
      }
      />
    </Route>

      {/* Customer Dashboard */}
    <Route element={<ProtectedRoute allowedRoles={[USER_ROLES.CUSTOMER]} />}>
       <Route
        path="/customer"
        element={
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <h1 className="text-3xl font-bold">Customer Dashboard</h1>
        <LogoutButton />
      </div>
       }
      />
    </Route>


        {/* Fallback */}
        <Route path="*" element={<WelcomePage />} />
      </Routes>
    </BrowserRouter>
  )
}
