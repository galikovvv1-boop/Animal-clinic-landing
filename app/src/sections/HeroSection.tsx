import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const sublineRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const trustRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const blob1Ref = useRef<HTMLDivElement>(null)
  const blob2Ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 })

      tl.to(headlineRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
      })
      .to(sublineRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
      }, '-=0.4')
      .to(ctaRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
      }, '-=0.4')
      .to(imageRef.current, {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: 'power3.out',
      }, '-=0.6')
      .to(trustRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
      }, '-=0.6')
      .to([blob1Ref.current, blob2Ref.current], {
        opacity: 1,
        duration: 1,
        ease: 'power2.out',
      }, '-=0.8')

      // Parallax on image
      gsap.to(imageRef.current, {
        yPercent: -8,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full overflow-hidden"
      style={{ height: '100vh', background: '#FDFBF7' }}
    >
      {/* Blob 1 - Pale Moss */}
      <div
        ref={blob1Ref}
        className="absolute opacity-0"
        style={{
          width: '600px',
          height: '500px',
          top: '5%',
          left: '-5%',
          background: '#D7E4CC',
          borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%',
          opacity: 0,
          zIndex: 0,
          animation: 'floatBlob1 8s ease-in-out infinite',
        }}
      />

      {/* Blob 2 - Golden Honey */}
      <div
        ref={blob2Ref}
        className="absolute"
        style={{
          width: '400px',
          height: '350px',
          bottom: '10%',
          right: '5%',
          background: '#F2C94C',
          borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%',
          opacity: 0,
          zIndex: 0,
          animation: 'floatBlob2 7s ease-in-out infinite 1s',
        }}
      />

      <div className="max-w-[1200px] mx-auto h-full flex items-center px-5 relative z-10">
        <div className="flex flex-col lg:flex-row items-center w-full gap-8 lg:gap-0">
          {/* Left Column - Text */}
          <div className="w-full lg:w-[55%] lg:pr-[60px] text-center lg:text-left pt-20 lg:pt-0">
            <p
              className="text-xs font-medium uppercase tracking-[0.15em] mb-4"
              style={{ color: '#4C956C' }}
            >
              Ветеринарная клиника в Москве
            </p>

            <h1
              ref={headlineRef}
              className="text-4xl sm:text-5xl lg:text-[84px] font-bold leading-[1.05] opacity-0 translate-y-[30px]"
              style={{ color: '#2C2420' }}
            >
              Ваш питомец — в{' '}
              <span style={{ color: '#4C956C' }}>надёжных</span>{' '}
              руках
            </h1>

            <p
              ref={sublineRef}
              className="text-base lg:text-lg mt-6 max-w-[480px] mx-auto lg:mx-0 opacity-0 translate-y-[30px] leading-relaxed"
              style={{ color: '#A09B8C' }}
            >
              Современное оборудование, опытные врачи и забота о каждом пациенте — от хомячка до мейн-куна
            </p>

            <div
              ref={ctaRef}
              className="flex flex-col sm:flex-row gap-4 mt-10 justify-center lg:justify-start opacity-0 translate-y-[30px]"
            >
              <a
                href="#contact"
                onClick={(e) => handleClick(e, '#contact')}
                className="btn-primary"
              >
                Записаться на приём
              </a>
              <a
                href="#services"
                onClick={(e) => handleClick(e, '#services')}
                className="btn-ghost"
              >
                Наши услуги
              </a>
            </div>

            {/* Trust Indicators */}
            <div
              ref={trustRef}
              className="flex flex-col sm:flex-row gap-6 sm:gap-8 mt-12 justify-center lg:justify-start opacity-0 translate-y-[30px]"
            >
              <div>
                <p className="text-xl lg:text-2xl font-semibold" style={{ color: '#2C2420' }}>
                  15 лет опыта
                </p>
                <p className="text-xs" style={{ color: '#A09B8C' }}>
                  работы с животными
                </p>
              </div>
              <div className="hidden sm:block w-px" style={{ background: '#D7E4CC' }} />
              <div>
                <p className="text-xl lg:text-2xl font-semibold" style={{ color: '#2C2420' }}>
                  5000+ пациентов
                </p>
                <p className="text-xs" style={{ color: '#A09B8C' }}>
                  вылечено за всё время
                </p>
              </div>
              <div className="hidden sm:block w-px" style={{ background: '#D7E4CC' }} />
              <div>
                <p className="text-xl lg:text-2xl font-semibold" style={{ color: '#2C2420' }}>
                  Круглосуточно
                </p>
                <p className="text-xs" style={{ color: '#A09B8C' }}>
                  экстренная помощь
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="w-full lg:w-[45%] relative">
            <div
              ref={imageRef}
              className="relative rounded-2xl overflow-hidden opacity-0 translate-x-[60px]"
              style={{ maxHeight: '75vh', aspectRatio: '3/4' }}
            >
              <img
                src="/assets/hero-veterinarian.jpg"
                alt="Ветеринар с собакой"
                className="w-full h-full object-cover"
                style={{ filter: 'saturate(0.95) contrast(1.02)' }}
              />
            </div>

            {/* Experience Badge */}
            <div
              className="absolute bottom-10 -left-5 px-5 py-2 rounded-full text-xs font-medium"
              style={{
                background: '#F2C94C',
                color: '#2C2420',
                boxShadow: '0 4px 12px rgba(242, 201, 76, 0.4)',
              }}
            >
              С 2008 года
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
