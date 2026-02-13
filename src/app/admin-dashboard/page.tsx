'use client'

import { useState } from 'react'
import GradientBox from '@/components/GradientBox'
import AnimatedButton from '@/components/AnimatedButton'

interface Order {
  id: string
  customer: string
  amount: number
  status: 'Pending' | 'Processing' | 'Delivered'
}

interface Product {
  name: string
  sales: number
  revenue: number
}

export default function AdminDashboardPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [credentials, setCredentials] = useState({ username: '', password: '' })

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // Add your authentication logic here
    if (credentials.username === 'admin' && credentials.password === 'admin123') {
      setIsLoggedIn(true)
    }
  }

  if (!isLoggedIn) {
    return (
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-md mx-auto">
          <GradientBox className="from-purple-500 to-pink-500">
            <h1 className="text-3xl font-bold text-white text-center mb-8">
              Admin Dashboard Login
            </h1>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-white mb-2">Username</label>
                <input
                  type="text"
                  value={credentials.username}
                  onChange={(e) => setCredentials({...credentials, username: e.target.value})}
                  className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:border-yellow-400 transition-colors"
                  required
                />
              </div>
              <div>
                <label className="block text-white mb-2">Password</label>
                <input
                  type="password"
                  value={credentials.password}
                  onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                  className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:border-yellow-400 transition-colors"
                  required
                />
              </div>
              <div className="mt-6">
                <AnimatedButton>
                  Login
                </AnimatedButton>
              </div>
            </form>
          </GradientBox>
        </div>
      </div>
    )
  }

  // Sample data
  const recentOrders: Order[] = [
    { id: '#ORD001', customer: 'John Doe', amount: 149.99, status: 'Pending' },
    { id: '#ORD002', customer: 'Jane Smith', amount: 89.99, status: 'Processing' },
    { id: '#ORD003', customer: 'Bob Johnson', amount: 234.99, status: 'Delivered' },
    { id: '#ORD004', customer: 'Alice Brown', amount: 179.99, status: 'Pending' },
  ]

  const topProducts: Product[] = [
    { name: 'Premium Insecticide Pro', sales: 234, revenue: 11698.66 },
    { name: 'Organic Fungicide', sales: 189, revenue: 7558.11 },
    { name: 'Weed Killer Max', sales: 156, revenue: 7018.44 },
  ]

  const getStatusColor = (status: Order['status']): string => {
    switch (status) {
      case 'Delivered':
        return 'bg-green-500/20 text-green-300'
      case 'Processing':
        return 'bg-blue-500/20 text-blue-300'
      case 'Pending':
        return 'bg-yellow-500/20 text-yellow-300'
      default:
        return 'bg-gray-500/20 text-gray-300'
    }
  }

  return (
    <div className="container mx-auto px-4 py-20">
      <h1 className="text-5xl font-bold text-center mb-12">
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500">
          Admin Dashboard
        </span>
      </h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <GradientBox className="from-blue-500 to-cyan-500">
          <div className="text-center p-6">
            <div className="text-4xl mb-3">💰</div>
            <h3 className="text-lg text-white mb-2">Total Revenue</h3>
            <p className="text-3xl font-bold text-yellow-300">$45,678</p>
            <p className="text-sm text-green-300 mt-2">↑ 12% from last month</p>
          </div>
        </GradientBox>

        <GradientBox className="from-green-500 to-teal-500">
          <div className="text-center p-6">
            <div className="text-4xl mb-3">📦</div>
            <h3 className="text-lg text-white mb-2">Total Orders</h3>
            <p className="text-3xl font-bold text-yellow-300">1,234</p>
            <p className="text-sm text-green-300 mt-2">↑ 8% from last month</p>
          </div>
        </GradientBox>

        <GradientBox className="from-orange-500 to-red-500">
          <div className="text-center p-6">
            <div className="text-4xl mb-3">👥</div>
            <h3 className="text-lg text-white mb-2">Total Customers</h3>
            <p className="text-3xl font-bold text-yellow-300">892</p>
            <p className="text-sm text-green-300 mt-2">↑ 15% from last month</p>
          </div>
        </GradientBox>

        <GradientBox className="from-purple-500 to-pink-500">
          <div className="text-center p-6">
            <div className="text-4xl mb-3">⭐</div>
            <h3 className="text-lg text-white mb-2">Avg. Rating</h3>
            <p className="text-3xl font-bold text-yellow-300">4.8</p>
            <p className="text-sm text-green-300 mt-2">out of 5</p>
          </div>
        </GradientBox>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Recent Orders */}
        <GradientBox className="from-indigo-500 to-purple-500">
          <h2 className="text-2xl font-bold text-white mb-6">Recent Orders</h2>
          <div className="space-y-4">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex justify-between items-center text-white border-b border-white/10 pb-3 hover:bg-white/5 p-2 rounded-lg transition-colors">
                <div>
                  <p className="font-semibold">{order.id}</p>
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
          <div className="mt-6 text-center">
            <AnimatedButton>
              View All Orders
            </AnimatedButton>
          </div>
        </GradientBox>

        {/* Top Products */}
        <GradientBox className="from-pink-500 to-red-500">
          <h2 className="text-2xl font-bold text-white mb-6">Top Products</h2>
          <div className="space-y-4">
            {topProducts.map((product, index) => (
              <div key={`${product.name}-${index}`} className="flex justify-between items-center text-white border-b border-white/10 pb-3 hover:bg-white/5 p-2 rounded-lg transition-colors">
                <div>
                  <p className="font-semibold">{product.name}</p>
                  <p className="text-sm text-gray-300">{product.sales} units sold</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-yellow-300">${product.revenue.toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 text-center">
            <AnimatedButton>
              View All Products
            </AnimatedButton>
          </div>
        </GradientBox>
      </div>

      {/* Quick Actions */}
      <GradientBox className="from-green-500 to-teal-500">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="flex justify-center">
            <AnimatedButton>
              Add Product
            </AnimatedButton>
          </div>
          <div className="flex justify-center">
            <AnimatedButton>
              View Orders
            </AnimatedButton>
          </div>
          <div className="flex justify-center">
            <AnimatedButton>
              Manage Users
            </AnimatedButton>
          </div>
          <div className="flex justify-center">
            <AnimatedButton>
              Settings
            </AnimatedButton>
          </div>
        </div>
      </GradientBox>
    </div>
  )
}