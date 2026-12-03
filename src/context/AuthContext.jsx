import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { supabase } from '../lib/supabase'

const Ctx = createContext(null)
export const useAuth = () => useContext(Ctx)

export function AuthProvider({ children }) {
  const [state, setState] = useState({ loading: Boolean(supabase), session: null, role: null, nama: null })

  const muat = useCallback(async (session) => {
    if (!session) return setState({ loading: false, session: null, role: null, nama: null })
    setState((s) => ({ ...s, loading: true, session }))
    const { data } = await supabase.from('profiles').select('role, nama').eq('id', session.user.id).maybeSingle()
    setState({ loading: false, session, role: data?.role ?? null, nama: data?.nama ?? null })
  }, [])

  useEffect(() => {
    if (!supabase) return
    supabase.auth.getSession().then(({ data }) => muat(data.session))
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, s) => {
      setTimeout(() => muat(s), 0) // jangan memanggil Supabase langsung di dalam callback ini
    })
    return () => subscription.unsubscribe()
  }, [muat])

  const value = useMemo(() => ({
    ...state,
    signIn: (email, password) => supabase.auth.signInWithPassword({ email, password }),
    signOut: () => supabase.auth.signOut(),
  }), [state])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
