import { ArrowRight, Plus } from 'lucide-react'
import type { Product } from '../data/products'
import { formatPrice } from '../data/products'
import { useGsap } from '../hooks/useGsap'
import { gsap } from '../animations/gsapConfig'

export type CartLine = { product: Product; quantity: number }
type Props = { products: Product[]; onAdd: (product: Product) => void }

export function HorizontalProducts({ products, onAdd }: Props) {
  const ref = useGsap<HTMLElement>(scope => {
    const media = gsap.matchMedia()
    media.add('(min-width: 980px)', () => {
      const track = scope.querySelector<HTMLElement>('.product-track')
      const rail = scope.querySelector<HTMLElement>('.product-rail')
      const progress = scope.querySelector<HTMLElement>('.rail-progress i')
      if (!track || !rail || !progress) return
      const distance = () => Math.max(0, track.scrollWidth - rail.clientWidth + 80)
      gsap.to(track, {
        x: () => -distance(), ease: 'none',
        scrollTrigger: {
          trigger: scope, start: 'top top', end: () => `+=${Math.max(distance(), window.innerHeight * 0.8)}`,
          pin: true, scrub: 0.9, anticipatePin: 1, invalidateOnRefresh: true,
          onUpdate: self => gsap.set(progress, { scaleX: self.progress }),
        },
      })
      return () => gsap.set(progress, { scaleX: 0 })
    })
    media.add('(max-width: 979px)', () => {
      gsap.fromTo('.product-slide', { y: 30, autoAlpha: 0.65 }, { y: 0, autoAlpha: 1, stagger: 0.08, duration: 0.65, ease: 'power2.out', scrollTrigger: { trigger: scope, start: 'top 70%', once: true } })
    })
    return () => media.revert()
  }, [products.length])

  return <section className="product-showcase" id="products" ref={ref}>
    <div className="product-showcase-inner">
      <div className="product-heading">
        <div><p className="eyebrow">02 — IN THE ROTATION</p><h2>Good things.<br /><em>On repeat.</em></h2></div>
        <div className="product-heading-aside"><p>The pieces you reach for<br />before you even think.</p><span>DRAG YOUR DAY ALONG <ArrowRight size={14} /></span></div>
      </div>
      <div className="product-rail"><div className="product-track">
        {products.map((product, index) => <article className="product-slide" key={product.id}>
          <div className="product-image-wrap"><img src={product.image} alt={product.name} loading="lazy"/><span className="product-sequence">0{index + 1} / 0{products.length}</span><button className="add-product" onClick={() => onAdd(product)} aria-label={`Add ${product.name} to bag`}><Plus size={19}/></button></div>
          <div className="product-detail"><div><span>{product.category.toUpperCase()}</span><h3>{product.name}</h3></div><b>{formatPrice(product.price)}</b></div>
          <div className="product-swatches" aria-label={`${product.colors.length} colour options`}>{product.colors.map(color => <i key={color} style={{ backgroundColor: color }}/>)}</div>
        </article>)}
      </div></div>
      <div className="rail-progress"><span>THE RN EDIT</span><i/><span>DRAG / SCROLL</span></div>
      <a className="product-discover" href="#contact">Discover the RN edit <ArrowRight size={16}/></a>
    </div>
  </section>
}
