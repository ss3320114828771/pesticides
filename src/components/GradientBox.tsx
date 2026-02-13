import { ReactNode } from 'react'

interface GradientBoxProps {
  children: ReactNode
  className?: string
}

export default function GradientBox({ children, className = '' }: GradientBoxProps) {
  return (
    <div className={`relative group ${className}`}>
      <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-500 group-hover:duration-200 animate-gradient"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 group-hover:bg-gradient-to-r group-hover:from-transparent group-hover:to-transparent transition-all duration-500">
        {children}
      </div>
    </div>
  )
}