import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const doctors = [
  {
    name: 'Елена Морозова',
    specialty: 'Главный врач · Терапевт',
    bio: 'Более 15 лет в ветеринарии. Специализируется на диагностике и лечении внутренних болезней кошек и собак. Убеждена, что терпение и внимание — половина успеха в лечении.',
    experience: '15 лет стажа',
    photo: '/assets/doctor-elena.jpg',
  },
  {
    name: 'Дмитрий Соколов',
    specialty: 'Хирург · Ортопед',
    bio: 'Выпускник МГАВМиБ с красным дипломом. Провёл более 2000 операций — от стерилизации до сложных ортопедических вмешательств.',
    experience: '12 лет стажа',
    photo: '/assets/doctor-dmitry.jpg',
  },
  {
    name: 'Анна Петрова',
    specialty: 'Анестезиолог · Диагност',
    bio: 'Отвечает за безопасность наркоза и проводит УЗИ-диагностику. Завершает обучение по кардиологии — сердце питомцев — её особая страсть.',
    experience: '8 лет стажа',
    photo: '/assets/doctor-anna.jpg',
  },
]

export default function TeamSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header fade in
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

      // Cards stagger
      cardRefs.current.forEach((card, i) => {
        if (!card) return
        gsap.fromTo(
          card,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay: i * 0.15,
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
      id="team"
      className="w-full py-16 lg:py-[120px]"
      style={{ background: '#D7E4CC' }}
    >
      <div className="max-w-[1200px] mx-auto px-5">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-12 lg:mb-16">
          <p
            className="text-xs font-medium uppercase tracking-[0.2em] mb-4"
            style={{ color: '#4C956C' }}
          >
            НАША КОМАНДА
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-[56px] font-bold leading-tight"
            style={{ color: '#2C2420' }}
          >
            Врачи, которые любят свою работу
          </h2>
          <p
            className="text-base lg:text-lg mt-4 max-w-[600px] mx-auto"
            style={{ color: '#A09B8C' }}
          >
            Каждый из наших специалистов — не просто профессионал, но и настоящий друг для вашего питомца
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {doctors.map((doctor, i) => (
            <div
              key={doctor.name}
              ref={(el) => { cardRefs.current[i] = el }}
              className="group rounded-2xl overflow-hidden transition-all duration-350"
              style={{
                background: '#FDFBF7',
                boxShadow: '0 2px 12px rgba(44, 36, 32, 0.06)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-6px)'
                e.currentTarget.style.boxShadow = '0 12px 32px rgba(44, 36, 32, 0.12)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = '0 2px 12px rgba(44, 36, 32, 0.06)'
              }}
            >
              {/* Photo */}
              <div className="relative overflow-hidden" style={{ aspectRatio: '3/4' }}>
                <img
                  src={doctor.photo}
                  alt={doctor.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Info */}
              <div className="p-6 lg:p-7">
                <h3
                  className="text-xl lg:text-2xl font-semibold"
                  style={{ color: '#2C2420' }}
                >
                  {doctor.name}
                </h3>
                <p
                  className="text-xs font-medium uppercase tracking-[0.1em] mt-1"
                  style={{ color: '#4C956C' }}
                >
                  {doctor.specialty}
                </p>

                <div
                  className="w-full h-px my-4"
                  style={{ background: '#D7E4CC' }}
                />

                <p
                  className="text-sm lg:text-base leading-relaxed"
                  style={{ color: '#A09B8C' }}
                >
                  {doctor.bio}
                </p>

                <span
                  className="inline-block mt-3 px-3 py-1 rounded-lg text-xs font-medium"
                  style={{
                    background: '#D7E4CC',
                    color: '#4C956C',
                  }}
                >
                  {doctor.experience}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
