import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { BrandStory } from './components/BrandStory'
import { CampaignSection } from './components/CampaignSection'
import { CartDrawer } from './components/CartDrawer'
import { CollectionShowcase } from './components/CollectionShowcase'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { HorizontalProducts, type CartLine } from './components/HorizontalProducts'
import { Navbar } from './components/Navbar'
import { Preloader } from './components/Preloader'
import { WhyRN } from './components/WhyRN'
import { products, type Product } from './data/products'

export default function App() {
  const [bag, setBag] = useState<CartLine[]>([])
  const [bagOpen, setBagOpen] = useState(false)
  const [notice, setNotice] = useState('')
  const bagCount = useMemo(() => bag.reduce((sum, item) => sum + item.quantity, 0), [bag])
  const onCloseBag = useCallback(() => setBagOpen(false), [])
  const showNotice = useCallback((message: string) => setNotice(message), [])

  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(''), 2400)
    return () => window.clearTimeout(timer)
  }, [notice])

  const addToBag = (product: Product) => {
    setBag(items => {
      const found = items.find(item => item.product.id === product.id)
      return found
        ? items.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...items, { product, quantity: 1 }]
    })
    showNotice(product.name + ' added to your bag')
  }
  const changeQuantity = (id: number, delta: number) => setBag(items => items
    .map(item => item.product.id === id ? { ...item, quantity: item.quantity + delta } : item)
    .filter(item => item.quantity > 0))

  return <>
    <Preloader />
    <Navbar bagCount={bagCount} onOpenBag={() => setBagOpen(true)} />
    <main>
      <Hero />
      <BrandStory />
      <CollectionShowcase />
      <HorizontalProducts products={products} onAdd={addToBag} />
      <CampaignSection />
      <WhyRN />
      <Footer />
    </main>
    <CartDrawer open={bagOpen} items={bag} onClose={onCloseBag} onQuantity={changeQuantity} onNotice={showNotice} />
    <AnimatePresence>{notice && <motion.div className="toast" role="status" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}><Check size={15}/>{notice}</motion.div>}</AnimatePresence>
  </>
}
