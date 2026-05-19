import { useState, useEffect } from 'react'

const navLinks = [
  { label: 'Главная', href: '#hero' },
  { label: 'Услуги', href: '#services' },
  { label: 'О нас', href: '#stats' },
  { label: 'Команда', href: '#team' },
  { label: 'Отзывы', href: '#testimonials' },
  { label: 'Контакты', href: '#contact' },
]

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setMobileOpen(false)
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <nav
        className="fixed top-0 left-0 w-full z-[1000] transition-all duration-400"
        style={{
          height: '64px',
          background: scrolled ? 'rgba(253,251,247,0.95)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
        }}
      >
        <div className="max-w-[1200px] mx-auto h-full flex items-center justify-between px-5">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="flex items-center gap-2.5 text-[#4C956C] font-bold text-xl no-underline z-10"
          >
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <ellipse cx="8" cy="9" rx="3" ry="3.5" fill="currentColor" />
              <ellipse cx="20" cy="9" rx="3" ry="3.5" fill="currentColor" />
              <ellipse cx="5" cy="18" rx="2.5" ry="3" fill="currentColor" />
              <ellipse cx="23" cy="18" rx="2.5" ry="3" fill="currentColor" />
              <ellipse cx="14" cy="16" rx="5" ry="5.5" fill="currentColor" />
            </svg>
            <span className="text-[20px] font-bold" style={{ color: '#4C956C' }}>
              Хвост и Лапа
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="relative text-[15px] font-medium no-underline group"
                style={{ color: '#A09B8C' }}
                onMouseEnter={(e) => { e.currentTarget.style.color = '#4C956C' }}
                onMouseLeave={(e) => { e.currentTarget.style.color = '#A09B8C' }}
              >
                {link.label}
                <span
                  className="absolute bottom-[-4px] left-0 w-full h-[2px] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-250"
                  style={{ background: '#4C956C' }}
                />
              </a>
            ))}
          </div>

          {/* CTA Button - Desktop */}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="hidden lg:inline-flex items-center justify-center h-10 px-6 rounded-xl text-[14px] font-semibold no-underline transition-all duration-300 hover:scale-[1.03]"
            style={{
              background: '#F2C94C',
              color: '#2C2420',
            }}
          >
            Записаться
          </a>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden flex flex-col gap-1.5 p-2 bg-transparent border-none cursor-pointer z-10"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            <span
              className="block w-6 h-0.5 transition-all duration-300"
              style={{
                background: '#2C2420',
                transform: mobileOpen ? 'rotate(45deg) translate(4px, 4px)' : 'none',
              }}
            />
            <span
              className="block w-6 h-0.5 transition-all duration-300"
              style={{
                background: '#2C2420',
                opacity: mobileOpen ? 0 : 1,
              }}
            />
            <span
              className="block w-6 h-0.5 transition-all duration-300"
              style={{
                background: '#2C2420',
                transform: mobileOpen ? 'rotate(-45deg) translate(4px, -4px)' : 'none',
              }}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[999] flex flex-col items-center justify-center gap-8 lg:hidden"
          style={{ background: '#D7E4CC' }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-2xl font-semibold no-underline"
              style={{ color: '#2C2420' }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="btn-primary mt-4"
          >
            Записаться на приём
          </a>
        </div>
      )}
    </>
  )
}
