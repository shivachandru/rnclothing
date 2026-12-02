import { ArrowDown, ArrowRight } from 'lucide-react'
import { useGsap } from '../hooks/useGsap'
import { gsap } from '../animations/gsapConfig'

const image = 'https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=2200&q=88'

export function Hero() {
  const ref = useGsap<HTMLElement>(scope => {
    const media = gsap.matchMedia()
    media.add('(min-width: 769px)', () => {
      const intro = gsap.timeline({ delay: 1.65, defaults: { ease: 'power3.out' } })
      intro.fromTo('.hero-image', { scale: 1.12 }, { scale: 1, duration: 1.8, ease: 'power2.out' }, 0)
        .fromTo('.hero-kicker', { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7 }, 0.15)
        .fromTo('.hero-line', { yPercent: 108, rotate: 2 }, { yPercent: 0, rotate: 0, duration: 0.9, stagger: 0.12 }, 0.2)
        .fromTo('.hero-support, .hero-ctas', { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.16 }, 0.85)
        .fromTo('.hero-rule', { scaleX: 0 }, { scaleX: 1, duration: 0.7, transformOrigin: 'left center' }, 1.15)
      gsap.to('.hero-image', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: scope, start: 'top top', end: 'bottom top', scrub: true } })
    })
    media.add('(max-width: 768px)', () => {
      gsap.fromTo('.hero-image', { scale: 1.08 }, { scale: 1, duration: 1.5, delay: 1.65, ease: 'power2.out' })
      gsap.fromTo('.hero-line', { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.75, delay: 1.8, stagger: 0.12, ease: 'power3.out' })
    })
    return () => media.revert()
  }, [])

  return <section className="hero" id="home" ref={ref}>
    <div className="hero-media"><img className="hero-image" src={image} alt="Male model in a leather jacket photographed on an urban rooftop" fetchPriority="high" /></div>
    <div className="hero-overlay" />
    <div className="hero-meta"><span>CHENNAI · INDIA</span><span>RNCC — 001 / 2026</span></div>
    <div className="hero-content">
      <p className="hero-kicker"><i /> CLOTHING FOR THE EVERYDAY ORIGINAL</p>
      <h1><span className="hero-line">BEYOND</span><span className="hero-line">EVERYDAY</span><span className="hero-line hero-line--accent">STYLE<span className="period">.</span></span></h1>
      <span className="hero-rule" />
      <p className="hero-support">Designed for confidence.<br />Made for your identity.</p>
      <div className="hero-ctas"><a className="button button--light" href="#collections">Explore collection <ArrowRight size={16} /></a><a className="button-text" href="#story">Discover RN <ArrowDown size={14} /></a></div>
    </div>
    <div className="hero-side-label">FORM, FEEL, AND THE WAY YOU MOVE</div>
    <a className="hero-scroll-cue" href="#story"><span>SCROLL TO EXPLORE</span><i /></a>
    <span className="hero-count">01 <b>/ 08</b></span>
  </section>
}
