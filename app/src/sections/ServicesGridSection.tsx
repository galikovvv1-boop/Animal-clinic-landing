import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    title: 'Терапия',
    description: 'Диагностика и лечение заболеваний внутренних органов, консультации, назначение лечения.',
    price: 'от 1 500 ₽',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#4C956C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 20c0-4 3-7 7-7h2c2 0 3-1 3-3s-1-3-3-3h-2c-1 0-2-1-2-2s1-2 2-2h4" />
        <circle cx="20" cy="8" r="2" />
        <path d="M16 28v-8M12 24h8" />
        <path d="M24 28c2-4 4-8 4-12a8 8 0 00-16 0c0 4 2 8 4 12" />
      </svg>
    ),
  },
  {
    title: 'Хирургия',
    description: 'Плановые и экстренные операции, стерилизация, кастрация, удаление новообразований.',
    price: 'от 2 000 ₽',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#4C956C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 26L26 6" />
        <path d="M26 6l-4-2M26 6l-2 4" />
        <path d="M8 20l4 4M12 16l4 4" />
      </svg>
    ),
  },
  {
    title: 'Вакцинация',
    description: 'Прививки для собак, кошек, грызунов и птиц. Составление графика вакцинации.',
    price: 'от 1 200 ₽',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#4C956C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 4v4M16 24v4M8 12l3 3M21 17l3 3M8 20l3-3M21 15l3-3" />
        <rect x="13" y="10" width="6" height="12" rx="1" />
        <path d="M13 14h6M13 18h6" />
      </svg>
    ),
  },
  {
    title: 'Груминг',
    description: 'Стрижка, мытьё, чистка ушей, подстригание когтей, обработка от паразитов.',
    price: 'от 1 800 ₽',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#4C956C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="10" cy="10" r="3" />
        <circle cx="22" cy="22" r="3" />
        <path d="M7 13l18 6M25 19l-4 4" />
        <path d="M13 7l-4 4" />
      </svg>
    ),
  },
  {
    title: 'УЗИ-диагностика',
    description: 'Ультразвуковое исследование внутренних органов, беременности, сердца.',
    price: 'от 1 000 ₽',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#4C956C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="6" width="24" height="18" rx="2" />
        <path d="M4 22l6-6 4 4 8-10 6 6" />
        <path d="M12 28h8" />
      </svg>
    ),
  },
  {
    title: 'Стационар',
    description: 'Круглосуточное наблюдение после операций, инфузионная терапия, уход за тяжёлыми пациентами.',
    price: 'от 3 500 ₽/сутки',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#4C956C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 26V12a2 2 0 012-2h20a2 2 0 012 2v14" />
        <path d="M4 26h24" />
        <path d="M10 26v-8h4v8" />
        <circle cx="8" cy="8" r="2" />
        <path d="M22 10h4" />
      </svg>
    ),
  },
]

export default function ServicesGridSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      )

      cardsRef.current.forEach((card, i) => {
        if (!card) return
        gsap.fromTo(
          card,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            delay: i * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="services"
      className="w-full py-16 lg:py-[120px]"
      style={{ background: '#FDFBF7' }}
    >
      <div className="max-w-[1200px] mx-auto px-5">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-12 lg:mb-16">
          <p
            className="text-xs font-medium uppercase tracking-[0.2em] mb-4"
            style={{ color: '#4C956C' }}
          >
            ПОЛНЫЙ СПЕКТР УСЛУГ
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-[56px] font-bold leading-tight"
            style={{ color: '#2C2420' }}
          >
            Всё для здоровья вашего питомца
          </h2>
          <p
            className="text-base lg:text-lg mt-4 max-w-[600px] mx-auto"
            style={{ color: '#A09B8C' }}
          >
            От профилактики до реабилитации — заботимся на каждом этапе
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div
              key={service.title}
              ref={(el) => { cardsRef.current[i] = el }}
              className="relative p-8 lg:p-9 rounded-2xl transition-all duration-300"
              style={{
                background: '#FDFBF7',
                border: '1px solid rgba(215, 228, 204, 0.6)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#4C956C'
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(44, 36, 32, 0.08)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(215, 228, 204, 0.6)'
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              {/* Decorative watermark icon */}
              <div
                className="absolute top-5 right-5 pointer-events-none opacity-10"
                style={{ color: '#4C956C' }}
              >
                <svg width="48" height="48" viewBox="0 0 48 48" fill="currentColor">
                  <ellipse cx="14" cy="15" rx="5" ry="6" />
                  <ellipse cx="34" cy="15" rx="5" ry="6" />
                  <ellipse cx="10" cy="32" rx="4" ry="5" />
                  <ellipse cx="38" cy="32" rx="4" ry="5" />
                  <ellipse cx="24" cy="28" rx="8" ry="9" />
                </svg>
              </div>

              <div className="mb-4">{service.icon}</div>
              <h3
                className="text-xl lg:text-2xl font-semibold"
                style={{ color: '#2C2420' }}
              >
                {service.title}
              </h3>
              <p
                className="text-sm lg:text-base mt-2 leading-relaxed"
                style={{ color: '#A09B8C' }}
              >
                {service.description}
              </p>
              <p
                className="text-sm font-medium mt-4"
                style={{ color: '#4C956C' }}
              >
                {service.price}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-base" style={{ color: '#A09B8C' }}>
            Не нашли нужную услугу?{' '}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="font-medium underline underline-offset-4 transition-colors duration-250"
              style={{ color: '#4C956C' }}
              onMouseEnter={(e) => { e.currentTarget.style.color = '#3a7a56' }}
              onMouseLeave={(e) => { e.currentTarget.style.color = '#4C956C' }}
            >
              Позвоните нам — подскажем!
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
