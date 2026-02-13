'use client'

import Image from 'next/image'
import { useState } from 'react'
import AnimatedButton from './AnimatedButton'

interface ProductCardProps {
  id: number
  name: string
  price: number
  image: string
}

export default function ProductCard({ id, name, price, image }: ProductCardProps) {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <div 
      className="relative h-96 perspective-1000 cursor-pointer group"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <div className={`relative w-full h-full transition-all duration-700 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
        {/* Front */}
        <div className="absolute inset-0 backface-hidden">
          <div className="relative w-full h-full rounded-2xl overflow-hidden bg-gradient-to-br from-purple-600 to-pink-600">
            <div className="absolute inset-0 bg-black/20"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="relative h-48 bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center">
              <span className="text-6xl">🌿</span>
            </div>
            <div className="p-4 text-white">
              <h3 className="text-xl font-bold mb-2">{name}</h3>
              <p className="text-2xl font-bold text-yellow-300">${price}</p>
            </div>
          </div>
        </div>

        {/* Back */}
        <div className="absolute inset-0 backface-hidden rotate-y-180">
          <div className="relative w-full h-full rounded-2xl overflow-hidden bg-gradient-to-br from-green-600 to-teal-600 p-6 flex flex-col items-center justify-center text-white">
            <h3 className="text-xl font-bold mb-4">{name}</h3>
            <p className="text-center mb-4">Premium quality pesticide for better crop yield</p>
            <p className="text-2xl font-bold text-yellow-300 mb-4">${price}</p>
            <AnimatedButton className="text-sm">
              Add to Cart
            </AnimatedButton>
          </div>
        </div>
      </div>
    </div>
  )
}