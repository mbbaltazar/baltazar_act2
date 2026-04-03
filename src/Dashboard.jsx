import { supabase } from './supabaseClient'

export default function Dashboard({ session }) {
  return (
    <section className="py-12 px-6 max-w-7xl mx-auto">
      <div className="bg-white p-10 rounded-[2.5rem] soft-blue-shadow border border-outline-variant/10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-extrabold text-on-surface tracking-tight">Citizen Dashboard</h1>
            <p className="text-on-surface-variant mt-1 italic">Logged in as {session.user.email}</p>
          </div>
          <button 
            onClick={() => supabase.auth.signOut()} 
            className="bg-error-container text-on-error-container px-8 py-3 rounded-full font-bold text-sm shadow-sm hover:opacity-90 transition-all"
          >
            Sign Out
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="p-8 bg-surface-container-low rounded-3xl border border-primary-container/20 group hover:bg-primary-container/10 transition-colors cursor-pointer">
            <span className="material-symbols-outlined text-primary text-5xl mb-6">description</span>
            <h3 className="text-xl font-bold mb-2">Request Documents</h3>
            <p className="text-on-surface-variant text-sm">Apply for Barangay Clearance, Residency, and Indigency certificates online.</p>
          </div>

          {/* Card 2 */}
          <div className="p-8 bg-surface-container-low rounded-3xl border border-primary-container/20 group hover:bg-primary-container/10 transition-colors cursor-pointer">
            <span className="material-symbols-outlined text-primary text-5xl mb-6">campaign</span>
            <h3 className="text-xl font-bold mb-2">File a Report</h3>
            <p className="text-on-surface-variant text-sm">Submit community concerns or incident reports directly to the barangay office.</p>
          </div>

          {/* Card 3 */}
          <div className="p-8 bg-surface-container-low rounded-3xl border border-primary-container/20 group hover:bg-primary-container/10 transition-colors cursor-pointer">
            <span className="material-symbols-outlined text-primary text-5xl mb-6">event</span>
            <h3 className="text-xl font-bold mb-2">Community Events</h3>
            <p className="text-on-surface-variant text-sm">Stay updated with the upcoming assembly meetings and local programs.</p>
          </div>
        </div>
      </div>
    </section>
  )
}