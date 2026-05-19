import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    number: '01',
    title: 'Терапия',
    description: 'Диагностика и лечение заболеваний внутренних органов. От простуд до хронических состояний — находим причину и подбираем индивидуальную терапию для вашего питомца.',
    note: 'Приём 30–45 мин · от 1 500 ₽',
    image: '/assets/service-therapy.jpg',
  },
  {
    number: '02',
    title: 'Хирургия',
    description: 'Плановые и экстренные операции любой сложности. Современный операционный блок, ингаляционный наркоз и круглосуточный послеоперационный уход.',
    note: 'Консультация хирурга · от 2 000 ₽',
    image: '/assets/service-surgery.jpg',
  },
  {
    number: '03',
    title: 'Вакцинация',
    description: 'Полный комплекс прививок для собак, кошек, грызунов и птиц. Составляем индивидуальный график вакцинации и напоминаем о сроках ревакцинации.',
    note: 'Комплексная вакцинация · от 1 200 ₽',
    image: '/assets/service-vaccination.jpg',
  },
  {
    number: '04',
    title: 'Груминг',
    description: 'Стрижка, мытьё, чистка ушей и когтей. Профессиональные грумеры работают без стресса — ваш питомец будет выглядеть и чувствовать себя отлично.',
    note: 'Комплексный уход · от 1 800 ₽',
    image: '/assets/service-grooming.jpg',
  },
  {
    number: '05',
    title: 'УЗИ-диагностика',
    description: 'Аппарат УЗИ экспертного класса для точной диагностики состояния внутренних органов, беременности и выявления патологий на ранней стадии.',
    note: 'УЗИ одного органа · от 1 000 ₽',
    image: '/assets/service-ultrasound.jpg',
  },
  {
    number: '06',
    title: 'Стационар',
    description: 'Круглосуточное наблюдение и уход за пациентами после операций и при тяжёлых состояниях. Тёплые боксы, видеонаблюдение и регулярные обходы врача.',
    note: 'Сутки пребывания · от 3 500 ₽',
    image: '/assets/service-inpatient.jpg',
  },
]

export default function PinnedServicesSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const imageRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const section = sectionRef.current
    const sticky = stickyRef.current
    if (!section || !sticky) return

    const cleanups: (() => void)[] = []

    const ctx = gsap.context(() => {
      // Check viewport width
      const isMobile = window.innerWidth < 480

      if (!isMobile) {
        // Desktop: pinned scroll
        // Set initial states - hide all except first
        cardRefs.current.forEach((card, i) => {
          if (card) gsap.set(card, { opacity: i === 0 ? 1 : 0 })
        })
        imageRefs.current.forEach((img, i) => {
          if (img) gsap.set(img, { opacity: i === 0 ? 1 : 0, scale: i === 0 ? 1 : 1.05 })
        })

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom bottom',
            pin: sticky,
            scrub: 1,
          },
        })

        // For each service transition (5 transitions between 6 cards)
        for (let i = 0; i < services.length - 1; i++) {
          const progress = (i + 1) / (services.length - 1)

          tl.to(cardRefs.current[i], {
            opacity: 0,
            duration: 0.15,
          }, progress - 0.15)

          tl.to(cardRefs.current[i + 1], {
            opacity: 1,
            duration: 0.15,
          }, progress - 0.05)

          tl.to(imageRefs.current[i], {
            opacity: 0,
            duration: 0.2,
          }, progress - 0.2)

          tl.to(imageRefs.current[i + 1], {
            opacity: 1,
            scale: 1,
            duration: 0.2,
          }, progress - 0.1)
        }
      } else {
        // Mobile: no pinning, show all cards
        cardRefs.current.forEach((card) => {
          if (card) gsap.set(card, { opacity: 1 })
        })
        imageRefs.current.forEach((img) => {
          if (img) gsap.set(img, { opacity: 1, scale: 1 })
        })
      }
    }, section)

    cleanups.push(() => ctx.revert())

    return () => {
      cleanups.forEach((fn) => fn())
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="services-showcase"
      className="relative w-full"
      style={{ height: '300vh', background: '#2C2420' }}
    >
      <div
        ref={stickyRef}
        className="w-full min-h-[100dvh] flex flex-col lg:grid lg:grid-cols-[5fr_7fr]"
      >
        {/* Left Column - Text */}
        <div className="relative flex flex-col justify-center p-8 lg:p-[80px_60px] order-2 lg:order-1">
          <p
            className="text-xs font-medium uppercase tracking-[0.2em] mb-5"
            style={{ color: '#4C956C' }}
          >
            НАШИ УСЛУГИ
          </p>

          <div className="relative">
            {services.map((service, i) => (
              <div
                key={service.number}
                ref={(el) => { cardRefs.current[i] = el }}
                className="lg:absolute lg:inset-0 lg:w-full"
                style={{ opacity: i === 0 ? 1 : 0 }}
              >
                <span
                  className="text-5xl lg:text-[64px] font-bold block mb-4"
                  style={{ color: '#F2C94C', opacity: 0.4 }}
                >
                  {service.number}
                </span>
                <h2
                  className="text-3xl lg:text-[56px] font-bold leading-tight mb-4"
                  style={{ color: '#FDFBF7' }}
                >
                  {service.title}
                </h2>
                <p
                  className="text-base lg:text-lg leading-relaxed max-w-[400px] mb-6"
                  style={{ color: '#A09B8C' }}
                >
                  {service.description}
                </p>
                <p className="text-sm font-medium" style={{ color: '#4C956C' }}>
                  {service.note}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column - Images */}
        <div className="relative overflow-hidden order-1 lg:order-2 min-h-[250px] lg:min-h-0">
          {services.map((service, i) => (
            <div
              key={service.number}
              ref={(el) => { imageRefs.current[i] = el }}
              className="absolute inset-0"
              style={{ opacity: i === 0 ? 1 : 0 }}
            >
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover"
              />
              {/* Dark overlay blending with left column */}
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(to right, rgba(44,36,32,0.7) 0%, rgba(44,36,32,0.1) 40%, transparent 100%)',
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
