import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Layout.scss'

interface LayoutProps {
  children: React.ReactNode
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation()

  return (
    <div className="layout">
      <nav className="layout__nav">
        <div className="layout__nav-container">
          <Link to="/" className="layout__logo">
            AFS Test
          </Link>
          <div className="layout__nav-links">
            <Link 
              to="/" 
              className={`layout__nav-link ${location.pathname === '/' ? 'active' : ''}`}
            >
              Главная
            </Link>
            <Link 
              to="/about" 
              className={`layout__nav-link ${location.pathname === '/about' ? 'active' : ''}`}
            >
              О нас
            </Link>
          </div>
        </div>
      </nav>
      <main className="layout__main">
        {children}
      </main>
    </div>
  )
}

export default Layout
