import { ArrowUpRight } from 'lucide-react'
import { collections } from '../data/products'
import { useGsap } from '../hooks/useGsap'
import { gsap } from '../animations/gsapConfig'

export function CollectionShowcase() {
  const ref = useGsap<HTMLElement>(scope => {
    gsap.fromTo('.collection-card',
      { y: 64, clipPath: 'inset(12% 0 0 0)', autoAlpha: 0.55 },
      { y: 0, clipPath: 'inset(0% 0 0 0)', autoAlpha: 1, stagger: 0.12, duration: 0.95, ease: 'power3.out', scrollTrigger: { trigger: scope, start: 'top 72%', once: true } },
    )
    gsap.fromTo('.collections-heading > *', { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.12, scrollTrigger: { trigger: scope, start: 'top 78%', once: true } })
  }, [])

  return <section className="collections-section" id="collections" ref={ref}>
    <div className="section-shell">
      <div className="collections-heading section-heading">
        <div><p className="eyebrow">01 — THE LINEUP</p><h2>Find your<br /><em>everyday.</em></h2></div>
        <p className="section-aside">A considered rotation.<br />A little more you, every day.</p>
      </div>
      <div className="collection-grid">
        {collections.map(collection => <a className={`collection-card ${collection.className}`} href="#products" key={collection.no}>
          <img src={collection.image} alt={`${collection.name} collection`} loading="lazy" />
          <span className="collection-no">{collection.no} <i /> RNCC EDIT</span>
          <span className="collection-title">{collection.name}<ArrowUpRight size={18} /></span>
        </a>)}
      </div>
      <div className="collection-footnote"><span>MADE FOR YOUR PACE</span><span>CHENNAI, INDIA · 13° 05′ N</span></div>
    </div>
  </section>
}
