import { useState, useEffect, useRef, useCallback } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const testimonials = [
  {
    quote: 'Когда наш Барсик заболел, мы привезли его в "Хвост и Лапу" в три часа ночи. Врач приняла нас сразу, провела обследование и успокоила — оказалось, не так страшно, как мы думали. Спасибо за вашу заботу в любое время суток!',
    author: 'Марина Козлова',
    pet: 'Барсик, британский кот',
    avatar: '/assets/avatar-marina.jpg',
  },
  {
    quote: 'Доктор Морозова вылечила нашу Лайму от хронического дерматита, с которым мы мучились полгода. Другие клиники просто выписывали кремы, а здесь нашли причину и устранили. Лайма снова бегает по квартире с блестящей шерстью!',
    author: 'Игорь и Светлана Васильевы',
    pet: 'Лайма, лабрадор',
    avatar: '/assets/avatar-vasilievs.jpg',
  },
  {
    quote: 'Хирург Соколов оперировал нашего кролика Маршалла — удалили зубы мудрости. Мы очень переживали из-за наркоза, но Анна Петрова провела анестезию идеально. Маршалл отошёл за два часа и уже вечером ел морковку. Настоящие профессионалы!',
    author: 'Ксения Орлова',
    pet: 'Маршалл, декоративный кролик',
    avatar: '/assets/avatar-ksenia.jpg',
  },
]

const Star = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="#F2C94C">
    <polygon points="10 1 12.39 6.36 18.18 7.27 14.09 11.45 14.97 17.27 10 14.77 5.03 17.27 5.91 11.45 1.82 7.27 7.61 6.36" />
  </svg>
)

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const goTo = useCallback((index: number) => {
    if (isTransitioning || index === activeIndex) return
    setIsTransitioning(true)
    setActiveIndex(index)
    setTimeout(() => setIsTransitioning(false), 400)
  }, [activeIndex, isTransitioning])

  const goNext = useCallback(() => {
    goTo((activeIndex + 1) % testimonials.length)
  }, [activeIndex, goTo])

  const goPrev = useCallback(() => {
    goTo((activeIndex - 1 + testimonials.length) % testimonials.length)
  }, [activeIndex, goTo])

  // Auto-advance
  useEffect(() => {
    intervalRef.current = setInterval(goNext, 5000)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [goNext])

  // Entrance animation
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
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="w-full py-16 lg:py-[120px]"
      style={{ background: '#D7E4CC' }}
    >
      <div className="max-w-[900px] mx-auto px-5">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-10 lg:mb-12">
          <p
            className="text-xs font-medium uppercase tracking-[0.2em] mb-4"
            style={{ color: '#4C956C' }}
          >
            ОТЗЫВЫ
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-[56px] font-bold leading-tight"
            style={{ color: '#2C2420' }}
          >
            Что говорят хозяева
          </h2>
        </div>

        {/* Carousel */}
        <div className="relative">
          {/* Navigation Arrows - Desktop */}
          <button
            onClick={() => {
              goPrev()
              if (intervalRef.current) clearInterval(intervalRef.current)
            }}
            className="hidden lg:flex absolute left-[-60px] top-1/2 -translate-y-1/2 w-12 h-12 rounded-full items-center justify-center border-2 transition-all duration-250 z-10"
            style={{
              borderColor: '#4C956C',
              background: 'transparent',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#4C956C'
              e.currentTarget.querySelector('svg')!.style.stroke = '#FDFBF7'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent'
              e.currentTarget.querySelector('svg')!.style.stroke = '#4C956C'
            }}
            aria-label="Предыдущий отзыв"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4C956C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <button
            onClick={() => {
              goNext()
              if (intervalRef.current) clearInterval(intervalRef.current)
            }}
            className="hidden lg:flex absolute right-[-60px] top-1/2 -translate-y-1/2 w-12 h-12 rounded-full items-center justify-center border-2 transition-all duration-250 z-10"
            style={{
              borderColor: '#4C956C',
              background: 'transparent',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#4C956C'
              e.currentTarget.querySelector('svg')!.style.stroke = '#FDFBF7'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent'
              e.currentTarget.querySelector('svg')!.style.stroke = '#4C956C'
            }}
            aria-label="Следующий отзыв"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4C956C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>

          {/* Cards Container */}
          <div className="relative overflow-hidden min-h-[300px]">
            {testimonials.map((testimonial, i) => (
              <div
                key={i}
                className="w-full transition-all duration-400 ease-in-out"
                style={{
                  position: i === activeIndex ? 'relative' : 'absolute',
                  top: 0,
                  left: 0,
                  opacity: i === activeIndex ? 1 : 0,
                  transform: i === activeIndex ? 'translateX(0)' : (i < activeIndex ? 'translateX(-40px)' : 'translateX(40px)'),
                  pointerEvents: i === activeIndex ? 'auto' : 'none',
                }}
              >
                <div
                  className="rounded-[20px] p-8 lg:p-12 relative"
                  style={{
                    background: '#FDFBF7',
                    boxShadow: '0 4px 20px rgba(44, 36, 32, 0.06)',
                  }}
                >
                  {/* Quote mark */}
                  <span
                    className="absolute top-6 left-8 text-[80px] leading-none font-serif opacity-25 select-none"
                    style={{
                      color: '#F2C94C',
                      fontFamily: 'Georgia, serif',
                    }}
                  >
                    "
                  </span>

                  {/* Stars */}
                  <div className="flex gap-1 mb-5">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} />
                    ))}
                  </div>

                  {/* Quote */}
                  <p
                    className="text-lg lg:text-[22px] leading-relaxed italic"
                    style={{ color: '#2C2420' }}
                  >
                    {testimonial.quote}
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4 mt-8">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.author}
                      className="w-14 h-14 rounded-full object-cover"
                      style={{
                        border: '3px solid #D7E4CC',
                      }}
                    />
                    <div>
                      <p className="text-base font-semibold" style={{ color: '#2C2420' }}>
                        {testimonial.author}
                      </p>
                      <p className="text-xs" style={{ color: '#A09B8C' }}>
                        {testimonial.pet}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Arrows */}
          <div className="flex lg:hidden justify-between absolute top-1/2 -translate-y-1/2 left-4 right-4 z-10 pointer-events-none">
            <button
              onClick={goPrev}
              className="w-10 h-10 rounded-full flex items-center justify-center border-2 pointer-events-auto"
              style={{ borderColor: '#4C956C', background: 'rgba(253,251,247,0.9)' }}
              aria-label="Предыдущий"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4C956C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              onClick={goNext}
              className="w-10 h-10 rounded-full flex items-center justify-center border-2 pointer-events-auto"
              style={{ borderColor: '#4C956C', background: 'rgba(253,251,247,0.9)' }}
              aria-label="Следующий"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4C956C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>

          {/* Dot indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  goTo(i)
                  if (intervalRef.current) clearInterval(intervalRef.current)
                }}
                className="w-2.5 h-2.5 rounded-full transition-all duration-300"
                style={{
                  background: i === activeIndex ? '#4C956C' : '#B8C9AA',
                  transform: i === activeIndex ? 'scale(1.2)' : 'scale(1)',
                }}
                aria-label={`Отзыв ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
