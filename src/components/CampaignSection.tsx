import { ArrowUpRight } from 'lucide-react'
import { useGsap } from '../hooks/useGsap'
import { gsap } from '../animations/gsapConfig'

const campaignImage = 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=2200&q=88'

export function CampaignSection() {
  const ref = useGsap<HTMLElement>(scope => {
    const media = gsap.matchMedia()
    media.add('(min-width: 769px)', () => {
      gsap.fromTo('.campaign-image', { scale: 1.14, yPercent: -4 }, { scale: 1, yPercent: 4, ease: 'none', scrollTrigger: { trigger: scope, start: 'top bottom', end: 'bottom top', scrub: true } })
      gsap.fromTo('.campaign-title span', { yPercent: 115 }, { yPercent: 0, stagger: 0.16, duration: 0.85, ease: 'power3.out', scrollTrigger: { trigger: scope, start: 'top 58%', once: true } })
    })
    media.add('(max-width: 768px)', () => gsap.fromTo('.campaign-title span', { yPercent: 110 }, { yPercent: 0, stagger: 0.14, duration: 0.7, scrollTrigger: { trigger: scope, start: 'top 60%', once: true } }))
    return () => media.revert()
  }, [])

  return <section className="campaign" ref={ref}>
    <img className="campaign-image" src={campaignImage} alt="Women's high-fashion streetwear editorial for the RN Clothing Club campaign" loading="lazy" />
    <div className="campaign-overlay" />
    <div className="campaign-caption"><span>03 — THE CAMPAIGN</span><span>SS / 26</span></div>
    <div className="campaign-copy"><p className="eyebrow"><i/> NO DRESS CODE FOR BEING YOURSELF</p><h2 className="campaign-title"><span>OWN YOUR</span><span><em>OWN</em> STYLE.</span></h2><a className="campaign-link" href="#contact">Make it yours <ArrowUpRight size={16}/></a></div>
    <span className="campaign-wordmark">RN / CLOTHING CLUB</span>
  </section>
}
