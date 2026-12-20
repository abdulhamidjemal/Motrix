import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { ArrowRight, Wrench } from 'lucide-react'
import DesignSystemPreview from './pages/development/DesignSystemPreview.jsx'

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
        <div className="mt-6">
          <Link
            to="/design-system"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-accent px-4 text-sm font-semibold text-primary shadow-xs transition-colors duration-150 hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span>Open Design System Preview</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
        <Route path="/" element={<WelcomePage />} />
        <Route path="/design-system" element={<DesignSystemPreview />} />
        <Route path="*" element={<WelcomePage />} />
      </Routes>
    </BrowserRouter>
  )
}
