import { Link, useLocation } from 'react-router-dom'
import './Layout.css'

export default function Layout({ children }) {
  const location = useLocation()
  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/')

  return (
    <div className="layout">
      <header className="header">
        <div className="container header-inner">
          <Link to="/" className="logo">个人空间</Link>
          <nav className="nav">
            <Link to="/" className={isActive('/') && location.pathname === '/' ? 'active' : ''}>首页</Link>
            <Link to="/portfolio" className={isActive('/portfolio') ? 'active' : ''}>作品集</Link>
            <Link to="/life" className={isActive('/life') ? 'active' : ''}>生活记录</Link>
            <Link to="/resume" className={isActive('/resume') ? 'active' : ''}>简历</Link>
          </nav>
        </div>
      </header>
      <main className="main">
        {children}
      </main>
      <footer className="footer">
        <div className="container">
          <p>© {new Date().getFullYear()} 个人空间 · 作品与日常</p>
        </div>
      </footer>
    </div>
  )
}
