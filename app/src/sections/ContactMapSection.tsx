import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ContactMapSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const leftRef = useRef<HTMLDivElement>(null)
  const rightRef = useRef<HTMLDivElement>(null)
  const mapContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        leftRef.current,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      )

      gsap.fromTo(
        rightRef.current,
        { opacity: 0, x: 30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          delay: 0.2,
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

      // Initialize Yandex Map
      useEffect(() => {
        if (!mapContainerRef.current) return

        const initMap = () => {
          try {
            // @ts-ignore
            if (typeof ymaps === 'undefined') return
            // @ts-ignore
            ymaps.ready(() => {
              // @ts-ignore
              const map = new ymaps.Map(mapContainerRef.current, {
                center: [55.7658, 37.6086], // Pushkinskaya st, Moscow
                zoom: 16,
                controls: ['zoomControl'],
              })

              // @ts-ignore
              const placemark = new ymaps.Placemark(
                [55.7658, 37.6086],
                {
                  balloonContent: 'Ветклиника "Хвост и Лапа"<br>ул. Пушкинская, д. 15, стр. 2',
                },
                {
                  preset: 'islands#greenIcon',
                }
              )

              map.geoObjects.add(placemark)
            })
          } catch (e) {
            console.warn('Yandex Maps failed to initialize:', e)
          }
        }

        // Check if ymaps script is already loaded
        // @ts-ignore
        if (window.ymaps) {
          initMap()
        } else {
          // Load Yandex Maps script
          const script = document.createElement('script')
          script.src = 'https://api-maps.yandex.ru/2.1/?lang=ru_RU'
          script.onload = initMap
          document.head.appendChild(script)

          return () => {
            document.head.removeChild(script)
          }
        }
      }, [])

      return (
        <section
          ref={sectionRef}
          id="contact"
          className="w-full"
          style={{ background: '#FDFBF7', minHeight: '500px' }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left - Contact Info */}
            <div
              ref={leftRef}
              className="flex flex-col justify-center py-16 lg:py-[120px] px-5 lg:pl-[max(calc((100vw-1200px)/2+20px),20px)] lg:pr-[60px]"
            >
              <p
                className="text-xs font-medium uppercase tracking-[0.2em] mb-4"
                style={{ color: '#4C956C' }}
              >
                КОНТАКТЫ
              </p>
              <h2
                className="text-3xl sm:text-4xl lg:text-[56px] font-bold leading-tight"
                style={{ color: '#2C2420' }}
              >
                Приходите в гости
              </h2>
              <p
                className="text-base lg:text-lg mt-4"
                style={{ color: '#A09B8C' }}
              >
                Мы рядом с метро и всегда рады вас видеть
              </p>

              <div className="flex flex-col gap-6 mt-10">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4C956C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0 mt-0.5">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.1em] mb-1" style={{ color: '#4C956C' }}>
                      Адрес
                    </p>
                    <p className="text-base" style={{ color: '#2C2420' }}>
                      Москва, ул. Пушкинская, д. 15, стр. 2
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4C956C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0 mt-0.5">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.1em] mb-1" style={{ color: '#4C956C' }}>
                      Телефон
                    </p>
                    <a
                      href="tel:+74951234567"
                      className="text-base no-underline font-medium"
                      style={{ color: '#2C2420' }}
                    >
                      +7 (495) 123-45-67
                    </a>
                    <p className="text-xs mt-0.5" style={{ color: '#4C956C' }}>
                      Круглосуточно
                    </p>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex items-start gap-4">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4C956C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0 mt-0.5">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.1em] mb-1" style={{ color: '#4C956C' }}>
                      Режим работы
                    </p>
                    <p className="text-base" style={{ color: '#2C2420' }}>
                      Пн–Пт: 08:00 – 22:00
                    </p>
                    <p className="text-base" style={{ color: '#2C2420' }}>
                      Сб–Вс: 09:00 – 20:00
                    </p>
                    <p className="text-xs font-medium mt-1" style={{ color: '#F2C94C' }}>
                      Экстренная помощь — 24/7
                    </p>
                  </div>
                </div>
              </div>

              <a
                href="tel:+74951234567"
                className="btn-primary mt-8 self-start"
              >
                Записаться на приём
              </a>
            </div>

            {/* Right - Map */}
            <div
              ref={rightRef}
              className="relative min-h-[300px] lg:min-h-[500px]"
            >
              <div
                ref={mapContainerRef}
                className="absolute inset-0 w-full h-full"
              />
            </div>
          </div>
        </section>
      )
    }
