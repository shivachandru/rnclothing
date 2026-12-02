import { useGsap } from '../hooks/useGsap'
import { gsap } from '../animations/gsapConfig'

export function Preloader() {
  const ref = useGsap<HTMLDivElement>(scope => {
    if (sessionStorage.getItem('rn-intro-seen') === 'yes') {
      scope.hidden = true
      return
    }

    const timeline = gsap.timeline({
      onComplete: () => {
        sessionStorage.setItem('rn-intro-seen', 'yes')
        gsap.set(scope, { autoAlpha: 0, pointerEvents: 'none' })
      },
    })
    timeline
      .fromTo('.preloader-monogram', { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.65, ease: 'power3.out' })
      .fromTo('.preloader-rule', { scaleY: 0 }, { scaleY: 1, duration: 0.45, ease: 'power2.inOut' }, '-=0.2')
      .fromTo('.preloader-caption span', { yPercent: 110 }, { yPercent: 0, duration: 0.55, stagger: 0.045, ease: 'power3.out' }, '-=0.06')
      .to(scope, { yPercent: -100, duration: 0.8, ease: 'power4.inOut' }, '+=0.42')
  }, [])

  return <div className="preloader" ref={ref} aria-hidden="true">
    <div className="preloader-lockup">
      <span className="preloader-monogram">RN</span>
      <span className="preloader-rule" />
      <span className="preloader-caption"><span>CLOTHING</span><span>CLUB</span></span>
    </div>
  </div>
}
