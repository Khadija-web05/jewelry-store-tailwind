import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-[#8b3a4a] dark:bg-gray-900 text-white mt-12 transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Column 1 — Brand & About */}
        <div>
          <h2 className="text-xl font-semibold mb-3 text-white">💎 Jewelry Store</h2>
          <p className="text-white/80 text-sm leading-relaxed mb-3">
            Elegant jewelry for every occasion. Discover our rings, necklaces, and bracelets crafted with love.
          </p>
          <p className="text-white/60 text-xs">© 2026 Jewelry Store. All rights reserved.</p>
        </div>

        {/* Column 2 — Quick Links */}
        <div>
          <h3 className="text-base font-semibold mb-3 text-white uppercase tracking-wide">Quick Links</h3>
          <ul className="list-none p-0 m-0 space-y-2">
            {quickLinks.map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  className="text-white/80 hover:text-[#c89b3c] no-underline text-sm transition-colors duration-200"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3 — Contact & Social */}
        <div>
          <h3 className="text-base font-semibold mb-3 text-white uppercase tracking-wide">Contact Us</h3>
          <ul className="list-none p-0 m-0 space-y-2 text-sm text-white/80">
            <li>📍 123 Jewel Street, Lahore, Pakistan</li>
            <li>📧 info@jewelrystore.com</li>
            <li>📞 +92 300 1234567</li>
          </ul>

          <h3 className="text-base font-semibold mt-5 mb-3 text-white uppercase tracking-wide">Follow Us</h3>
          <div className="flex gap-3">
            {socialLinks.map(({ href, label, icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#c89b3c] flex items-center justify-center text-white text-base transition-colors duration-200 no-underline"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/20 text-center py-4 text-white/50 text-xs">
        Designed with ❤ for elegance | Jewelry Store 2026
      </div>
    </footer>
  )
}

const quickLinks = [
  { to: '/',          label: 'Home'      },
  { to: '/rings',     label: 'Rings'     },
  { to: '/necklaces', label: 'Necklaces' },
  { to: '/bracelets', label: 'Bracelets' },
  { to: '/cart',      label: 'Cart'      },
  { to: '/reviews',   label: 'Reviews'   },
  { to: '/about',     label: 'About Us'  },
  { to: '/contact',   label: 'Feedback'  },
]

const socialLinks = [
  { href: 'https://facebook.com',  label: 'Facebook',  icon: 'f'  },
  { href: 'https://instagram.com', label: 'Instagram', icon: '📸' },
  { href: 'https://twitter.com',   label: 'Twitter',   icon: '🐦' },
  { href: 'https://pinterest.com', label: 'Pinterest', icon: '📌' },
]

export default Footer
