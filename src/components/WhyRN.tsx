import { ArrowUpRight, Gem, MoveUpRight, ShieldCheck, Sparkles, Layers, Repeat2 } from 'lucide-react'
import { useGsap } from '../hooks/useGsap'
import { gsap } from '../animations/gsapConfig'

const principles = [
  { no: '01', title: 'Premium quality', copy: 'Good fabric. Better fit. A lot more wears.', icon: Gem },
  { no: '02', title: 'Modern design', copy: 'A fresh point of view, made easy to wear.', icon: Sparkles },
  { no: '03', title: 'Everyday comfort', copy: 'Room to move. Nothing to overthink.', icon: MoveUpRight },
  { no: '04', title: 'Confident style', copy: 'The best thing you can wear is yourself.', icon: ShieldCheck },
  { no: '05', title: 'Easy to style', copy: 'Considered basics that work together.', icon: Layers },
  { no: '06', title: 'Made to repeat', copy: 'Favourite pieces, ready for real life.', icon: Repeat2 },
]

export function WhyRN() {
  const ref = useGsap<HTMLElement>(scope => {
    gsap.fromTo('.principle-card', { y: 44, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.12, duration: 0.75, ease: 'power3.out', scrollTrigger: { trigger: scope, start: 'top 68%', once: true } })
  }, [])
  return <section className="why-section" ref={ref}>
    <div className="why-shell">
      <div className="why-heading"><div><p className="eyebrow">04 — THE RN STANDARD</p><h2>Less noise.<br /><em>More you.</em></h2></div><p>Thought through. Made to be lived in.<br />The small details add up. Find your fit, build your rotation, and wear it your way.</p></div>
      <div className="principle-grid">{principles.map(({ no, title, copy, icon: Icon }) => <article className="principle-card" key={no}><div className="principle-top"><span>{no}</span><Icon size={22} strokeWidth={1.35}/></div><div className="principle-bottom"><h3>{title}</h3><p>{copy}</p><ArrowUpRight size={16} className="principle-arrow"/></div></article>)}</div>
    </div>
  </section>
}
