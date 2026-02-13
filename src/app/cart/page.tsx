'use client'

import { useState } from 'react'
import GradientBox from '@/components/GradientBox'
import AnimatedButton from '@/components/AnimatedButton'

interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
  image: string
}

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { id: 1, name: 'Premium Insecticide Pro', price: 49.99, quantity: 2, image: '/n1.jpeg' },
    { id: 2, name: 'Organic Fungicide', price: 39.99, quantity: 1, image: '/n2.jpeg' },
  ])

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return
    setCartItems(items =>
      items.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    )
  }

  const removeItem = (id: number) => {
    setCartItems(items => items.filter(item => item.id !== id))
  }

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = subtotal * 0.1 // 10% tax
  const total = subtotal + tax

  return (
    <div className="container mx-auto px-4 py-20">
      <h1 className="text-5xl font-bold text-center mb-12">
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500">
          Shopping Cart
        </span>
      </h1>

      {cartItems.length === 0 ? (
        <GradientBox className="from-purple-500 to-pink-500">
          <div className="text-center py-12">
            <p className="text-2xl text-white mb-4">Your cart is empty</p>
            <AnimatedButton>
              Continue Shopping
            </AnimatedButton>
          </div>
        </GradientBox>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <GradientBox key={item.id} className="from-blue-500 to-purple-500">
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <div className="w-24 h-24 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center">
                    <span className="text-4xl">🌿</span>
                  </div>
                  <div className="flex-1 text-center sm:text-left">
                    <h3 className="text-xl font-bold text-white">{item.name}</h3>
                    <p className="text-yellow-300 font-bold">${item.price}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-8 h-8 rounded-full bg-white/20 text-white hover:bg-white/30 transition-colors"
                    >
                      -
                    </button>
                    <span className="text-white font-bold w-8 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 rounded-full bg-white/20 text-white hover:bg-white/30 transition-colors"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-red-300 hover:text-red-500 transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </GradientBox>
            ))}
          </div>

          {/* Order Summary */}
          <div>
            <GradientBox className="from-green-500 to-teal-500">
              <h2 className="text-2xl font-bold text-white mb-4">Order Summary</h2>
              <div className="space-y-2 text-white">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax (10%):</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="border-t border-white/20 my-2 pt-2">
                  <div className="flex justify-between font-bold text-xl">
                    <span>Total:</span>
                    <span className="text-yellow-300">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
              <AnimatedButton className="w-full mt-4">
                Proceed to Checkout
              </AnimatedButton>
            </GradientBox>
          </div>
        </div>
      )}
    </div>
  )
}