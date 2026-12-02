import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, ShoppingBag, X } from 'lucide-react'
import { Brand } from './Brand'

type Props = { bagCount: number; onOpenBag: () => void }
const links = [['Story', '#story'], ['Collections', '#collections'], ['The edit', '#products'], ['Contact', '#contact']]

export function Navbar({ bagCount, onOpenBag }: Props) {
  const [open, setOpen] = useState(false)
  return <>
    <header className="navbar">
      <Brand />
      <nav className="navbar-links" aria-label="Main navigation">
        {links.map(([name, href], index) => <a key={name} href={href}><span>0{index + 1}</span>{name}</a>)}
      </nav>
      <div className="navbar-actions">
        <button className="bag-trigger" onClick={onOpenBag} aria-label={`Open shopping bag, ${bagCount} items`}>
          <ShoppingBag size={17} strokeWidth={1.5} /><span>Bag</span><b>{bagCount.toString().padStart(2, '0')}</b>
        </button>
        <button className="menu-trigger" onClick={() => setOpen(value => !value)} aria-expanded={open} aria-label={open ? 'Close navigation' : 'Open navigation'}>
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
    </header>
    <AnimatePresence>
      {open && <motion.nav className="mobile-nav" aria-label="Mobile navigation" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
        {links.map(([name, href], index) => <a key={name} href={href} onClick={() => setOpen(false)}><span>0{index + 1}</span>{name}<ArrowUpRight size={16} /></a>)}
      </motion.nav>}
    </AnimatePresence>
  </>
}
