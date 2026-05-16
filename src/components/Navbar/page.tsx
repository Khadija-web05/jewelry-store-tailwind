import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [dark, setDark] = useState(() => {
    return localStorage.getItem('theme') === 'dark'
  })

  useEffect(() => {
    const root = document.documentElement
    if (dark) {
      root.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, [dark])

  return (
    <nav className="bg-[#8b3a4a] dark:bg-gray-900 px-5 py-3 shadow-md transition-colors duration-300">
      <div className="flex justify-between items-center">
        {/* Brand */}
        <Link to="/" className="text-white text-2xl no-underline font-semibold tracking-wide hover:text-[#c89b3c] transition-colors duration-200">
          💎 Jewelry Store
        </Link>

        <div className="flex items-center gap-3">
          {/* Dark / Light toggle */}
          <button
            id="theme-toggle"
            onClick={() => setDark(!dark)}
            className="text-white bg-white/10 hover:bg-white/20 border border-white/30 rounded-full px-3 py-1 text-sm transition-all duration-200 cursor-pointer"
            aria-label="Toggle dark mode"
          >
            {dark ? '☀ Light' : '🌙 Dark'}
          </button>

          {/* Hamburger — visible on small screens */}
          <button
            id="hamburger-btn"
            className="md:hidden text-white bg-transparent border-none p-1 text-2xl leading-none cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            ☰
          </button>
        </div>

        {/* Desktop nav links */}
        <ul className="hidden md:flex list-none gap-4 m-0 p-0">
          {navLinks.map(({ to, label }) => (
            <li key={to}>
              <Link
                to={to}
                className="text-white no-underline hover:text-[#c89b3c] transition-colors duration-200 text-sm font-medium"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <ul className="flex flex-col list-none gap-2 mt-3 p-0 md:hidden text-center border-t border-white/20 pt-3">
          {navLinks.map(({ to, label }) => (
            <li key={to}>
              <Link
                to={to}
                onClick={() => setMenuOpen(false)}
                className="text-white no-underline hover:text-[#c89b3c] transition-colors duration-200 block py-1 text-sm"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}

const navLinks = [
  { to: '/',          label: 'Home'      },
  { to: '/rings',     label: 'Rings'     },
  { to: '/necklaces', label: 'Necklaces' },
  { to: '/bracelets', label: 'Bracelets' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/cart',      label: 'Cart'      },
  { to: '/reviews',   label: 'Reviews'   },
  { to: '/profile',   label: 'Profile'   },
  { to: '/about',     label: 'About'     },
  { to: '/login',     label: 'Login'     },
  { to: '/register',  label: 'Register'  },
  { to: '/contact',   label: 'Feedback'  },
]

export default Navbar
