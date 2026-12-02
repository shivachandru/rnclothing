import { useGsap } from '../hooks/useGsap'
import { gsap } from '../animations/gsapConfig'

const firstImage = 'https://images.unsplash.com/photo-1516914943479-89db7d9ae7f2?auto=format&fit=crop&w=1300&q=86'
const secondImage = 'https://images.unsplash.com/photo-1783113298336-9717762899c6?auto=format&fit=crop&w=1300&q=86'

export function BrandStory() {
  const ref = useGsap<HTMLElement>(scope => {
    const media = gsap.matchMedia()
    media.add('(min-width: 900px)', () => {
      gsap.set('.story-image-secondary', { clipPath: 'inset(100% 0 0 0)' })
      const timeline = gsap.timeline({ scrollTrigger: { trigger: scope, start: 'top top', end: '+=155%', pin: true, scrub: 0.85, anticipatePin: 1, onUpdate: self => { const index = scope.querySelector('.story-index'); if (index) index.textContent = self.progress > 0.62 ? '02' : '01' } } })
      timeline.fromTo('.story-word', { yPercent: 115 }, { yPercent: 0, stagger: 0.16, duration: 0.8, ease: 'power3.out' }, 0)
        .fromTo('.story-note', { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.55 }, 0.42)
        .to('.story-image-secondary', { clipPath: 'inset(0% 0 0 0)', duration: 1.2, ease: 'none' }, 0.42)
        .to('.story-image-primary img', { scale: 1.12, xPercent: -3, ease: 'none', duration: 1.2 }, 0.42)
        .to('.story-copy', { xPercent: -2, duration: 1 }, 0.5)
    })
    media.add('(max-width: 899px)', () => {
      gsap.fromTo('.story-image-primary', { clipPath: 'inset(12% 0 12% 0)' }, { clipPath: 'inset(0% 0 0% 0)', duration: 1, scrollTrigger: { trigger: scope, start: 'top 70%', once: true } })
      gsap.fromTo('.story-copy', { y: 36, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, scrollTrigger: { trigger: scope, start: 'top 72%', once: true } })
    })
    return () => media.revert()
  }, [])

  return <section className="brand-story" id="story" ref={ref}>
    <div className="story-stage">
      <div className="story-image story-image-primary"><img src={firstImage} alt="Men's relaxed everyday style in neutral tones" loading="lazy" /><span className="story-photo-tag">RNCC / CAMPAIGN 01</span></div>
      <div className="story-image story-image-secondary"><img src={secondImage} alt="Blonde model in a relaxed white streetwear look" loading="lazy" /><span className="story-photo-tag">MADE TO FEEL LIKE YOU</span></div>
      <div className="story-shade" />
      <div className="story-topline"><span>THE RN POINT OF VIEW</span><span>SCROLL TO REVEAL</span></div>
      <div className="story-copy">
        <p className="eyebrow">A GOOD FIT IS A FEELING</p>
        <h2><span className="story-word">FASHION</span><span className="story-word">IS AN</span><span className="story-word story-word--accent">ATTITUDE.</span></h2>
        <p className="story-note">Not a uniform. Not a moment.<br />Just the confidence to show up as yourself.</p>
      </div>
      <div className="story-counter"><span className="story-index">01</span><span className="story-counter-rule"/><span>02</span></div>
    </div>
  </section>
}
