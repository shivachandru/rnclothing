import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Minus, Plus, ShoppingBag, X } from 'lucide-react'
import { formatPrice } from '../data/products'
import type { CartLine } from './HorizontalProducts'

type Props = { open: boolean; items: CartLine[]; onClose: () => void; onQuantity: (id: number, delta: number) => void; onNotice: (message: string) => void }

export function CartDrawer({ open, items, onClose, onQuantity, onNotice }: Props) {
  useEffect(() => {
    if (!open) return
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [open, onClose])
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)

  return <AnimatePresence>
    {open && <>
      <motion.button className="drawer-scrim" aria-label="Close shopping bag" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}/>
      <motion.aside className="cart-drawer" role="dialog" aria-modal="true" aria-label="Shopping bag" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
        <div className="drawer-header"><div><p className="eyebrow">YOUR RN EDIT</p><h2>Shopping bag <span>({items.reduce((sum, item) => sum + item.quantity, 0).toString().padStart(2, '0')})</span></h2></div><button onClick={onClose} aria-label="Close shopping bag"><X size={21}/></button></div>
        {items.length ? <><div className="cart-lines">{items.map(({ product, quantity }) => <article className="cart-line" key={product.id}><img src={product.image} alt=""/><div><span>{product.category.toUpperCase()}</span><h3>{product.name}</h3><b>{formatPrice(product.price)}</b><div className="quantity"><button onClick={() => onQuantity(product.id, -1)} aria-label={`Reduce ${product.name} quantity`}><Minus size={13}/></button><span>{quantity}</span><button onClick={() => onQuantity(product.id, 1)} aria-label={`Increase ${product.name} quantity`}><Plus size={13}/></button></div></div><button className="remove-line" onClick={() => onQuantity(product.id, -quantity)} aria-label={`Remove ${product.name}`}><X size={15}/></button></article>)}</div><div className="drawer-footer"><div><span>Subtotal</span><b>{formatPrice(subtotal)}</b></div><p>Shipping and taxes calculated at checkout.</p><button className="button button--dark" onClick={() => onNotice('Checkout is coming soon')}>Continue to checkout <ArrowRight size={15}/></button></div></> : <div className="cart-empty"><ShoppingBag size={26}/><h3>Room for something good.</h3><p>Your everyday edit starts here.</p><a className="button button--dark" href="#products" onClick={onClose}>Explore the edit <ArrowRight size={15}/></a></div>}
      </motion.aside>
    </>}
  </AnimatePresence>
}
