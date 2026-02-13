export interface Product {
  id: number
  name: string
  price: number
  image: string
  description?: string
  category?: string
  inStock?: boolean
}

export interface CartItem extends Product {
  quantity: number
}

export interface Order {
  id: string
  date: string
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled'
  total: number
  items: CartItem[]
}

export interface User {
  id: string
  name: string
  email: string
  joinDate: string
  loyaltyPoints: number
}

export interface GradientBoxProps {
  children: React.ReactNode
  className?: string
}

export interface AnimatedButtonProps {
  children: React.ReactNode
  className?: string
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
}