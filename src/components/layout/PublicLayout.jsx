import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import Chatbot from '../chatbot/Chatbot'

export default function PublicLayout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <Chatbot />
      <main className="flex-1">
        {/* key membuat animasi masuk berjalan setiap pindah halaman */}
        <div key={pathname} className="animate-page"><Outlet /></div>
      </main>
      <Footer />
    </div>
  )
}
