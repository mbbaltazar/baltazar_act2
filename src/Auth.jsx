import { useState } from 'react'
import { supabase } from './supabaseClient'

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true)
  const [loading, setLoading] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleAuth = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    const { error } = isLogin 
      ? await supabase.auth.signInWithPassword({ email, password })
      : await supabase.auth.signUp({ email, password })

    if (error) alert(error.message)
    else if (!isLogin) alert('Check your email for a confirmation link!')
    setLoading(false)
  }

  return (
    <section className="hero-gradient py-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Branding Side */}
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-[12px] font-bold uppercase tracking-wider mb-6">
            <span className="material-symbols-outlined text-[16px]">verified_user</span>
            Government Excellence
          </div>
          <h1 className="text-5xl lg:text-7xl font-extrabold text-on-surface leading-tight mb-8">
            Your Barangay, <br/><span className="text-primary italic">Digitally Integrated</span>
          </h1>
          <p className="text-lg text-on-surface-variant max-w-md leading-relaxed">
            Experience a more connected, efficient, and transparent community. Access services with ease.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white p-10 rounded-[2.5rem] soft-blue-shadow border border-outline-variant/20 max-w-md w-full mx-auto">
          <h2 className="text-3xl font-bold mb-2 text-primary">{isLogin ? 'Welcome Back' : 'Join Us'}</h2>
          <p className="text-on-surface-variant mb-8 text-sm">Enter your details to access the portal</p>
          
          <form onSubmit={handleAuth} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-on-surface-variant ml-1">EMAIL ADDRESS</label>
              <input 
                type="email" 
                placeholder="name@email.com" 
                className="p-4 rounded-2xl border border-outline-variant bg-surface-container-lowest outline-none focus:ring-2 focus:ring-primary-container"
                onChange={e => setEmail(e.target.value)} 
                required 
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-on-surface-variant ml-1">PASSWORD</label>
              <input 
                type="password" 
                placeholder="••••••••" 
                className="p-4 rounded-2xl border border-outline-variant bg-surface-container-lowest outline-none focus:ring-2 focus:ring-primary-container"
                onChange={e => setPassword(e.target.value)} 
                required 
              />
            </div>
            
            <button className="bg-primary text-white font-bold py-4 rounded-2xl hover:opacity-90 transition-all shadow-md mt-2" disabled={loading}>
              {loading ? 'Processing...' : (isLogin ? 'Login to Portal' : 'Create Citizen Account')}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-on-surface-variant">
            {isLogin ? "New to the digital barangay?" : "Already have an account?"} 
            <button 
              className="text-primary font-bold ml-1 hover:underline" 
              onClick={() => setIsLogin(!isLogin)}
            >
              {isLogin ? 'Register here' : 'Login here'}
            </button>
          </p>
        </div>
      </div>
    </section>
  )
}