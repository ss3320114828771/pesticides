'use client'

import { ReactNode } from 'react'

interface AnimatedButtonProps {
  children: ReactNode
  className?: string
  onClick?: () => void
}

export default function AnimatedButton({ children, className = '', onClick }: AnimatedButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`relative group overflow-hidden rounded-lg ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 animate-gradient"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
      <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg blur opacity-0 group-hover:opacity-75 transition-opacity duration-300"></div>
      <div className="relative bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg px-6 py-3 text-white font-semibold group-hover:bg-gradient-to-r group-hover:from-yellow-400 group-hover:to-orange-500 transition-all duration-300">
        <span className="relative z-10">{children}</span>
      </div>
    </button>
  )
}