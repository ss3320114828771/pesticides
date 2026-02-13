'use client'

import { useState } from 'react'
import GradientBox from '@/components/GradientBox'
import AnimatedButton from '@/components/AnimatedButton'

interface Order {
  id: string
  date: string
  status: 'Delivered' | 'Processing' | 'Shipped'
  total: number
}

interface LoginCredentials {
  username: string
  password: string
}

export default function DashboardPage() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false)
  const [credentials, setCredentials] = useState<LoginCredentials>({ username: '', password: '' })
  const [isLoggingIn, setIsLoggingIn] = useState<boolean>(false)
  const [loginError, setLoginError] = useState<string>('')

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoggingIn(true)
    setLoginError('')
    
    // Simulate login process
    setTimeout(() => {
      if (credentials.username === 'user' && credentials.password === 'user123') {
        setIsLoggedIn(true)
      } else {
        setLoginError('Invalid username or password')
      }
      setIsLoggingIn(false)
    }, 1000)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setCredentials(prev => ({ ...prev, [name]: value }))
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setCredentials({ username: '', password: '' })
    setLoginError('')
  }

  if (!isLoggedIn) {
    return (
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-md mx-auto">
          <GradientBox className="from-purple-500 to-pink-500">
            <h1 className="text-3xl font-bold text-white text-center mb-8">
              User Dashboard Login
            </h1>
            
            {loginError && (
              <div className="mb-4 p-3 bg-red-500/20 border border-red-500 rounded-lg text-red-300 text-sm">
                {loginError}
              </div>
            )}
            
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label htmlFor="username" className="block text-white mb-2 text-sm">Username</label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  value={credentials.username}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 transition-colors"
                  placeholder="Enter username"
                  required
                  disabled={isLoggingIn}
                />
              </div>
              <div>
                <label htmlFor="password" className="block text-white mb-2 text-sm">Password</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={credentials.password}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 transition-colors"
                  placeholder="Enter password"
                  required
                  disabled={isLoggingIn}
                />
              </div>
              <div className="mt-6">
                <button
                  type="submit"
                  disabled={isLoggingIn}
                  className="w-full"
                >
                  <AnimatedButton className="w-full">
                    {isLoggingIn ? 'Logging in...' : 'Login'}
                  </AnimatedButton>
                </button>
              </div>
            </form>
            
            <div className="mt-4 text-center text-sm text-gray-400">
              <p>Demo credentials: user / user123</p>
            </div>
          </GradientBox>
        </div>
      </div>
    )
  }

  const orders: Order[] = [
    { id: '#ORD001', date: '2024-01-15', status: 'Delivered', total: 149.99 },
    { id: '#ORD002', date: '2024-01-14', status: 'Processing', total: 89.99 },
    { id: '#ORD003', date: '2024-01-12', status: 'Shipped', total: 234.99 },
  ]

  const wishlistItems = [
    { id: 1, name: 'Premium Product 1', price: 49.99 },
    { id: 2, name: 'Premium Product 2', price: 59.99 },
    { id: 3, name: 'Premium Product 3', price: 39.99 },
    { id: 4, name: 'Premium Product 4', price: 69.99 },
  ]

  const getStatusColor = (status: Order['status']): string => {
    switch (status) {
      case 'Delivered':
        return 'bg-green-500/20 text-green-300'
      case 'Shipped':
        return 'bg-blue-500/20 text-blue-300'
      case 'Processing':
        return 'bg-yellow-500/20 text-yellow-300'
      default:
        return 'bg-gray-500/20 text-gray-300'
    }
  }

  return (
    <div className="container mx-auto px-4 py-20">
      <div className="flex justify-between items-center mb-12">
        <h1 className="text-5xl font-bold text-center flex-1">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500">
            My Dashboard
          </span>
        </h1>
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-lg transition-colors text-sm"
        >
          Logout
        </button>
      </div>

      {/* User Info */}
      <GradientBox className="from-blue-500 to-cyan-500">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="w-24 h-24 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
            <span className="text-4xl">👤</span>
          </div>
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl font-bold text-white">Welcome back, John Doe!</h2>
            <p className="text-gray-200">Member since January 2024</p>
            <p className="text-sm text-gray-300 mt-1">john.doe@example.com</p>
          </div>
          <div className="mt-4 md:mt-0">
            <AnimatedButton>
              Edit Profile
            </AnimatedButton>
          </div>
        </div>
      </GradientBox>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 my-8">
        <GradientBox className="from-green-500 to-teal-500">
          <div className="text-center p-6">
            <div className="text-4xl mb-3">📦</div>
            <h3 className="text-lg text-white mb-2">Total Orders</h3>
            <p className="text-4xl font-bold text-yellow-300">12</p>
            <p className="text-sm text-green-300 mt-2">+2 this month</p>
          </div>
        </GradientBox>

        <GradientBox className="from-orange-500 to-red-500">
          <div className="text-center p-6">
            <div className="text-4xl mb-3">💰</div>
            <h3 className="text-lg text-white mb-2">Total Spent</h3>
            <p className="text-4xl font-bold text-yellow-300">$1,234</p>
            <p className="text-sm text-green-300 mt-2">Avg. $102/order</p>
          </div>
        </GradientBox>

        <GradientBox className="from-purple-500 to-pink-500">
          <div className="text-center p-6">
            <div className="text-4xl mb-3">⭐</div>
            <h3 className="text-lg text-white mb-2">Loyalty Points</h3>
            <p className="text-4xl font-bold text-yellow-300">450</p>
            <p className="text-sm text-green-300 mt-2">Next reward: 500</p>
          </div>
        </GradientBox>
      </div>

      {/* Recent Orders */}
      <GradientBox className="from-indigo-500 to-purple-500">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Recent Orders</h2>
          <button className="text-yellow-300 hover:text-yellow-400 text-sm font-medium">
            View All →
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-white">
            <thead>
              <tr className="border-b border-white/20">
                <th className="text-left py-3 px-2 text-sm font-medium text-gray-300">Order ID</th>
                <th className="text-left py-3 px-2 text-sm font-medium text-gray-300">Date</th>
                <th className="text-left py-3 px-2 text-sm font-medium text-gray-300">Status</th>
                <th className="text-right py-3 px-2 text-sm font-medium text-gray-300">Total</th>
                <th className="text-right py-3 px-2 text-sm font-medium text-gray-300">Action</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                  <td className="py-4 px-2 font-medium">{order.id}</td>
                  <td className="py-4 px-2">{order.date}</td>
                  <td className="py-4 px-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="py-4 px-2 text-right font-bold text-yellow-300">
                    ${order.total.toFixed(2)}
                  </td>
                  <td className="py-4 px-2 text-right">
                    <button className="text-yellow-300 hover:text-yellow-400 transition-colors text-sm font-medium">
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GradientBox>

      {/* Wishlist */}
      <GradientBox className="from-pink-500 to-red-500 mt-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">My Wishlist</h2>
          <button className="text-yellow-300 hover:text-yellow-400 text-sm font-medium">
            Manage Wishlist →
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {wishlistItems.map((item) => (
            <div key={item.id} className="bg-white/10 rounded-xl p-4 text-center hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
              <div className="w-full h-32 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg mb-3 flex items-center justify-center shadow-lg">
                <span className="text-4xl">🌿</span>
              </div>
              <h3 className="text-white font-bold text-lg mb-1">{item.name}</h3>
              <p className="text-yellow-300 font-bold text-xl mb-3">${item.price.toFixed(2)}</p>
              <button className="w-full">
                <AnimatedButton className="text-sm w-full">
                  Add to Cart
                </AnimatedButton>
              </button>
            </div>
          ))}
        </div>
      </GradientBox>
    </div>
  )
}