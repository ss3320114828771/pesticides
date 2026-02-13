'use client'

import { useState } from 'react'
import GradientBox from '@/components/GradientBox'
import AnimatedButton from '@/components/AnimatedButton'

interface LoginCredentials {
  username: string
  password: string
}

interface Order {
  id: number
  orderNumber: string
  amount: number
  status: 'Completed' | 'Pending' | 'Processing'
  customer: string
}

export default function AdminPage() {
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
      if (credentials.username === 'admin' && credentials.password === 'admin123') {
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
              Admin Login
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
                  placeholder="Enter admin username"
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
                  placeholder="Enter admin password"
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
              <p>Demo credentials: admin / admin123</p>
            </div>
          </GradientBox>
        </div>
      </div>
    )
  }

  // Sample data for recent orders
  const recentOrders: Order[] = [
    { id: 1, orderNumber: 'ORD001', amount: 149.99, status: 'Completed', customer: 'John Doe' },
    { id: 2, orderNumber: 'ORD002', amount: 89.99, status: 'Pending', customer: 'Jane Smith' },
    { id: 3, orderNumber: 'ORD003', amount: 234.99, status: 'Processing', customer: 'Bob Johnson' },
    { id: 4, orderNumber: 'ORD004', amount: 179.99, status: 'Completed', customer: 'Alice Brown' },
    { id: 5, orderNumber: 'ORD005', amount: 299.99, status: 'Pending', customer: 'Charlie Wilson' },
  ]

  const getStatusColor = (status: Order['status']): string => {
    switch (status) {
      case 'Completed':
        return 'text-green-300 bg-green-500/20'
      case 'Pending':
        return 'text-yellow-300 bg-yellow-500/20'
      case 'Processing':
        return 'text-blue-300 bg-blue-500/20'
      default:
        return 'text-gray-300 bg-gray-500/20'
    }
  }

  const quickActions = [
    { name: 'Add Product', icon: '➕' },
    { name: 'View Orders', icon: '📋' },
    { name: 'Manage Users', icon: '👥' },
    { name: 'Settings', icon: '⚙️' },
    { name: 'Analytics', icon: '📊' },
    { name: 'Reports', icon: '📈' },
    { name: 'Inventory', icon: '📦' },
    { name: 'Discounts', icon: '🏷️' },
  ]

  return (
    <div className="container mx-auto px-4 py-20">
      <div className="flex justify-between items-center mb-12">
        <h1 className="text-5xl font-bold text-center flex-1">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500">
            Admin Dashboard
          </span>
        </h1>
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-lg transition-colors text-sm font-medium"
        >
          Logout
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <GradientBox className="from-blue-500 to-cyan-500">
          <div className="text-center p-6">
            <div className="text-4xl mb-3">📦</div>
            <h3 className="text-lg text-white mb-2">Total Products</h3>
            <p className="text-4xl font-bold text-yellow-300">156</p>
            <p className="text-sm text-green-300 mt-2">+12 this month</p>
          </div>
        </GradientBox>

        <GradientBox className="from-green-500 to-teal-500">
          <div className="text-center p-6">
            <div className="text-4xl mb-3">👥</div>
            <h3 className="text-lg text-white mb-2">Total Users</h3>
            <p className="text-4xl font-bold text-yellow-300">1,234</p>
            <p className="text-sm text-green-300 mt-2">+48 this month</p>
          </div>
        </GradientBox>

        <GradientBox className="from-orange-500 to-red-500">
          <div className="text-center p-6">
            <div className="text-4xl mb-3">💰</div>
            <h3 className="text-lg text-white mb-2">Revenue</h3>
            <p className="text-4xl font-bold text-yellow-300">$45.6K</p>
            <p className="text-sm text-green-300 mt-2">↑ 15% from last month</p>
          </div>
        </GradientBox>

        <GradientBox className="from-purple-500 to-pink-500">
          <div className="text-center p-6">
            <div className="text-4xl mb-3">📋</div>
            <h3 className="text-lg text-white mb-2">Orders</h3>
            <p className="text-4xl font-bold text-yellow-300">89</p>
            <p className="text-sm text-green-300 mt-2">12 pending</p>
          </div>
        </GradientBox>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Recent Orders */}
        <GradientBox className="from-indigo-500 to-purple-500">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-white">Recent Orders</h2>
            <button className="text-yellow-300 hover:text-yellow-400 text-sm font-medium">
              View All →
            </button>
          </div>
          <div className="space-y-3">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex justify-between items-center text-white border-b border-white/10 pb-3 hover:bg-white/5 p-2 rounded-lg transition-colors">
                <div>
                  <p className="font-semibold">#{order.orderNumber}</p>
                  <p className="text-sm text-gray-300">{order.customer}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-yellow-300">${order.amount.toFixed(2)}</p>
                  <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </GradientBox>

        {/* Quick Actions */}
        <GradientBox className="from-pink-500 to-red-500">
          <h2 className="text-2xl font-bold text-white mb-6">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickActions.map((action) => (
              <button
                key={action.name}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur"></div>
                <div className="relative bg-white/10 rounded-lg p-4 text-center hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                  <span className="text-2xl mb-2 block">{action.icon}</span>
                  <span className="text-white text-sm font-medium">{action.name}</span>
                </div>
              </button>
            ))}
          </div>
        </GradientBox>
      </div>

      {/* Additional Admin Sections */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GradientBox className="from-cyan-500 to-blue-500">
          <h3 className="text-xl font-bold text-white mb-3">Inventory Alert</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-white">
              <span>Premium Insecticide</span>
              <span className="text-yellow-300">Low Stock (12)</span>
            </div>
            <div className="flex justify-between text-white">
              <span>Organic Fungicide</span>
              <span className="text-green-300">In Stock (45)</span>
            </div>
            <div className="flex justify-between text-white">
              <span>Weed Killer</span>
              <span className="text-red-300">Critical (5)</span>
            </div>
          </div>
        </GradientBox>

        <GradientBox className="from-purple-500 to-indigo-500">
          <h3 className="text-xl font-bold text-white mb-3">Today's Summary</h3>
          <div className="space-y-2 text-white">
            <p>Orders: 24</p>
            <p>Revenue: $3,456</p>
            <p>New Users: 8</p>
          </div>
        </GradientBox>

        <GradientBox className="from-orange-500 to-red-500">
          <h3 className="text-xl font-bold text-white mb-3">System Status</h3>
          <div className="space-y-2">
            <div className="flex items-center text-white">
              <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
              <span>Server: Online</span>
            </div>
            <div className="flex items-center text-white">
              <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
              <span>Database: Connected</span>
            </div>
            <div className="flex items-center text-white">
              <span className="w-2 h-2 bg-yellow-400 rounded-full mr-2"></span>
              <span>Cache: 85%</span>
            </div>
          </div>
        </GradientBox>
      </div>
    </div>
  )
}