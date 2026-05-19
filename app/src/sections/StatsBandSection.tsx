import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface StatItemProps {
  target: number
  suffix: string
  label: string
  delay: number
  triggerRef: React.RefObject<HTMLDivElement | null>
}

function StatItem({ target, suffix, label, delay, triggerRef }: StatItemProps) {
  const [count, setCount] = useState(0)
  const [showSuffix, setShowSuffix] = useState(false)
  const hasAnimated = useRef(false)

  useEffect(() => {
    if (!triggerRef.current) return

    const st = ScrollTrigger.create({
      trigger: triggerRef.current,
      start: 'top 80%',
      onEnter: () => {
        if (hasAnimated.current) return
        hasAnimated.current = true

        const obj = { val: 0 }
        gsap.to(obj, {
          val: target,
          duration: 2,
          delay,
          ease: 'power2.out',
          onUpdate: () => {
            setCount(Math.round(obj.val))
          },
          onComplete: () => {
            setShowSuffix(true)
          },
        })
      },
    })

    return () => st.kill()
  }, [target, delay, triggerRef])

  return (
    <div className="text-center">
      <div className="flex items-center justify-center">
        <span
          className="text-4xl sm:text-5xl lg:text-[64px] font-bold"
          style={{ color: '#FDFBF7' }}
        >
          {count}
        </span>
        <span
          className="text-4xl sm:text-5xl lg:text-[64px] font-bold transition-transform duration-300"
          style={{
            color: '#FDFBF7',
            opacity: showSuffix ? 1 : 0,
            transform: showSuffix ? 'scale(1)' : 'scale(0)',
          }}
        >
          {suffix}
        </span>
      </div>
      <p
        className="text-sm sm:text-base lg:text-lg mt-2"
        style={{ color: '#D7E4CC' }}
      >
        {label}
      </p>
    </div>
  )
}

export default function StatsBandSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  return (
    <section
      ref={sectionRef}
      id="stats"
      className="relative w-full py-16 lg:py-20"
      style={{ background: '#4C956C' }}
    >
      {/* Subtle dot pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='12' cy='12' r='2' fill='%23ffffff'/%3E%3C/svg%3E")`,
          backgroundSize: '24px 24px',
        }}
      />

      <div className="max-w-[1200px] mx-auto px-5 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          <StatItem
            target={15}
            suffix="+"
            label="лет опыта"
            delay={0}
            triggerRef={sectionRef}
          />
          <StatItem
            target={5000}
            suffix="+"
            label="вылеченных пациентов"
            delay={0.15}
            triggerRef={sectionRef}
          />
          <StatItem
            target={6}
            suffix=""
            label="врачей в штате"
            delay={0.3}
            triggerRef={sectionRef}
          />
          <div className="text-center">
            <span
              className="text-4xl sm:text-5xl lg:text-[64px] font-bold block"
              style={{ color: '#FDFBF7' }}
            >
              24/7
            </span>
            <p
              className="text-sm sm:text-base lg:text-lg mt-2"
              style={{ color: '#D7E4CC' }}
            >
              экстренная помощь
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
