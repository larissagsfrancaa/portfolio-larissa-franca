import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
export default function Layout() {
  return <div className="site-shell flex min-h-screen flex-col"><Header/><main className="mx-auto w-full max-w-6xl flex-1 px-5 pt-12 sm:pt-16"><Outlet/></main><Footer/></div>
}
