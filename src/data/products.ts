export type Product = {
  id: number
  name: string
  category: string
  price: number
  image: string
  sizes: string[]
  colors: string[]
}

export const products: Product[] = [
  { id: 1, name: 'The Everyday Oxford', category: 'Shirt', price: 1499, image: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=1000&q=84', sizes: ['S', 'M', 'L', 'XL'], colors: ['#e2dfd6', '#191919', '#65736c'] },
  { id: 2, name: 'Indigo Straight Denim', category: 'Denim', price: 1899, image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=1000&q=84', sizes: ['28', '30', '32', '34'], colors: ['#263a51', '#373733'] },
  { id: 3, name: 'Heavyweight Box Tee', category: 'T-shirt', price: 899, image: 'https://images.unsplash.com/photo-1531750678683-05e128b006d4?auto=format&fit=crop&w=1000&q=84', sizes: ['S', 'M', 'L', 'XL'], colors: ['#efede7', '#171717', '#947258'] },
  { id: 4, name: 'Off-Duty Track Pant', category: 'Track pant', price: 1299, image: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=1000&q=84', sizes: ['S', 'M', 'L', 'XL'], colors: ['#333333', '#626052'] },
  { id: 5, name: 'Weekend Chino Short', category: 'Shorts', price: 999, image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=1000&q=84', sizes: ['S', 'M', 'L', 'XL'], colors: ['#b8a585', '#292929'] },
  { id: 6, name: 'Relaxed Day Shirt', category: 'Shirt', price: 1599, image: 'https://images.unsplash.com/photo-1779406165834-662d6fd9f8f7?auto=format&fit=crop&w=1000&q=84', sizes: ['S', 'M', 'L', 'XL'], colors: ['#e4e0d6', '#62706a'] },
]

export const collections = [
  { no: '01', name: 'Shirts', className: 'collection-card--shirt', image: products[0].image },
  { no: '02', name: 'Jeans', className: 'collection-card--denim', image: products[1].image },
  { no: '03', name: 'T-Shirts', className: 'collection-card--tee', image: products[2].image },
  { no: '04', name: 'Track Pants', className: 'collection-card--track', image: products[3].image },
  { no: '05', name: 'Shorts', className: 'collection-card--shorts', image: products[4].image },
]

export const formatPrice = (price: number) => `₹${price.toLocaleString('en-IN')}`
