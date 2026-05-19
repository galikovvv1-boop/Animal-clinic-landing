import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function EmergencyStripSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-10 lg:py-12 overflow-hidden"
      style={{ background: '#F2C94C' }}
    >
      {/* Pulse animation */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="w-[300px] h-[300px] lg:w-[500px] lg:h-[500px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(253,251,247,0.15) 0%, transparent 70%)',
            animation: 'emergencyPulse 3s ease-out infinite',
          }}
        />
      </div>

      <div
        ref={contentRef}
        className="max-w-[1200px] mx-auto px-5 text-center relative z-10"
      >
        {/* Phone Icon */}
        <svg
          className="mx-auto mb-3"
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#2C2420"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>

        <h2
          className="text-xl sm:text-2xl lg:text-[36px] font-semibold"
          style={{ color: '#2C2420' }}
        >
          Экстренная помощь — круглосуточно
        </h2>

        <a
          href="tel:+74951234567"
          className="block mt-2 text-3xl sm:text-4xl lg:text-[48px] font-bold tracking-[0.02em] no-underline transition-transform duration-200 hover:scale-[1.02]"
          style={{ color: '#2C2420' }}
        >
          +7 (495) 123-45-67
        </a>

        <p
          className="text-sm lg:text-base mt-2"
          style={{ color: 'rgba(44, 36, 32, 0.7)' }}
        >
          Звоните в любое время — мы всегда рядом
        </p>

        <a
          href="tel:+74951234567"
          className="inline-flex items-center justify-center h-12 px-8 rounded-xl text-sm font-semibold mt-5 no-underline transition-all duration-300 hover:scale-[1.03]"
          style={{
            background: '#2C2420',
            color: '#F2C94C',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#3D332E'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#2C2420'
          }}
        >
          Позвонить сейчас
        </a>
      </div>
    </section>
  )
}
