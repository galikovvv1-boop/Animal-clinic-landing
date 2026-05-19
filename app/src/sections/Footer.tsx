import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const serviceLinks = ['Терапия', 'Хирургия', 'Вакцинация', 'Груминг', 'УЗИ', 'Стационар']
const clinicLinks = [
  { label: 'О нас', href: '#stats' },
  { label: 'Команда', href: '#team' },
  { label: 'Отзывы', href: '#testimonials' },
  { label: 'Контакты', href: '#contact' },
]

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        footerRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
          },
        }
      )
    }, footerRef)

    return () => ctx.revert()
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer
      ref={footerRef}
      className="w-full py-12 lg:py-16"
      style={{ background: '#2C2420' }}
    >
      <div className="max-w-[1200px] mx-auto px-5">
        {/* Top Row */}
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-10 lg:gap-8 mb-10">
          {/* Logo + Tagline */}
          <div className="lg:max-w-[280px]">
            <a href="#hero" onClick={(e) => handleNavClick(e, '#hero')} className="flex items-center gap-2.5 no-underline">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <ellipse cx="8" cy="9" rx="3" ry="3.5" fill="#FDFBF7" />
                <ellipse cx="20" cy="9" rx="3" ry="3.5" fill="#FDFBF7" />
                <ellipse cx="5" cy="18" rx="2.5" ry="3" fill="#FDFBF7" />
                <ellipse cx="23" cy="18" rx="2.5" ry="3" fill="#FDFBF7" />
                <ellipse cx="14" cy="16" rx="5" ry="5.5" fill="#FDFBF7" />
              </svg>
              <span className="text-xl font-bold" style={{ color: '#FDFBF7' }}>
                Хвост и Лапа
              </span>
            </a>
            <p
              className="text-xs mt-2 leading-relaxed"
              style={{ color: '#A09B8C' }}
            >
              Ваш питомец — в надёжных руках
            </p>
          </div>

          {/* Navigation Columns */}
          <div className="flex flex-col sm:flex-row gap-8 lg:gap-16">
            <div>
              <p
                className="text-xs font-medium uppercase tracking-[0.15em] mb-4"
                style={{ color: '#4C956C' }}
              >
                Услуги
              </p>
              <ul className="space-y-2.5">
                {serviceLinks.map((link) => (
                  <li key={link}>
                    <a
                      href="#services"
                      onClick={(e) => handleNavClick(e, '#services')}
                      className="text-sm no-underline transition-colors duration-250"
                      style={{ color: '#A09B8C' }}
                      onMouseEnter={(e) => { e.currentTarget.style.color = '#FDFBF7' }}
                      onMouseLeave={(e) => { e.currentTarget.style.color = '#A09B8C' }}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p
                className="text-xs font-medium uppercase tracking-[0.15em] mb-4"
                style={{ color: '#4C956C' }}
              >
                Клиника
              </p>
              <ul className="space-y-2.5">
                {clinicLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="text-sm no-underline transition-colors duration-250"
                      style={{ color: '#A09B8C' }}
                      onMouseEnter={(e) => { e.currentTarget.style.color = '#FDFBF7' }}
                      onMouseLeave={(e) => { e.currentTarget.style.color = '#A09B8C' }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <p
              className="text-xs font-medium uppercase tracking-[0.15em] mb-4"
              style={{ color: '#4C956C' }}
            >
              Контакты
            </p>
            <a
              href="tel:+74951234567"
              className="text-base no-underline font-medium block"
              style={{ color: '#FDFBF7' }}
            >
              +7 (495) 123-45-67
            </a>
            <p className="text-xs mt-2" style={{ color: '#A09B8C' }}>
              Москва, ул. Пушкинская, д. 15
            </p>
            <p className="text-xs mt-1" style={{ color: '#A09B8C' }}>
              Ежедневно 08:00–22:00
            </p>
          </div>
        </div>

        {/* Divider */}
        <div
          className="w-full h-px mb-8"
          style={{ background: 'rgba(253, 251, 247, 0.1)' }}
        />

        {/* Bottom Row */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p
            className="text-xs"
            style={{ color: 'rgba(253, 251, 247, 0.5)' }}
          >
            © 2024 Ветклиника "Хвост и Лапа". Все права защищены.
          </p>
          <a
            href="#"
            className="text-xs no-underline transition-colors duration-250"
            style={{ color: 'rgba(253, 251, 247, 0.5)' }}
            onMouseEnter={(e) => { e.currentTarget.style.color = '#FDFBF7' }}
            onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(253, 251, 247, 0.5)' }}
          >
            Политика конфиденциальности
          </a>
        </div>
      </div>
    </footer>
  )
}
