import { useState, useEffect } from 'react'
import { supabase } from './supabaseClient'
import Auth from './Auth'
import Dashboard from './Dashboard'

export default function App() {
  const [session, setSession] = useState(null)

  useEffect(() => {
    // Check current session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
    })

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    return () => subscription.unsubscribe()
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Universal Header */}
      <header className="sticky top-0 w-full z-50 bg-white/70 backdrop-blur-xl border-b border-outline-variant/30">
        <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center">
              <span className="material-symbols-outlined text-primary">account_balance</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-on-surface">Barangay Batinguel</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <button className="text-primary font-bold text-sm">Home</button>
            <button className="text-on-surface-variant font-medium text-sm">Services</button>
            <button className="text-on-surface-variant font-medium text-sm">News</button>
          </nav>
        </div>
      </header>

      <main className="flex-grow">
        {!session ? <Auth /> : <Dashboard session={session} />}
      </main>

      {/* Universal Footer */}
      <footer className="bg-on-surface text-white py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-outline-variant">© 2026 Barangay Batinguel. Digitally Integrated Governance.</p>
          <div className="flex gap-6 text-sm text-outline-variant">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </footer>
    </div>
  )
}