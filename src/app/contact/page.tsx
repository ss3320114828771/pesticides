'use client'

import { useState, FormEvent } from 'react'
import GradientBox from '@/components/GradientBox'
import AnimatedButton from '@/components/AnimatedButton'

interface FormData {
  name: string
  email: string
  message: string
}

export default function ContactPage() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: ''
  })

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)
    
    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 1000))
      console.log('Form submitted:', formData)
      setSubmitStatus('success')
      setFormData({ name: '', email: '', message: '' })
    } catch (error) {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  return (
    <div className="container mx-auto px-4 py-20">
      <h1 className="text-5xl font-bold text-center mb-12">
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500">
          Contact Us
        </span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Contact Form */}
        <GradientBox className="from-purple-500 to-pink-500">
          <h2 className="text-2xl font-bold text-white mb-6">Send us a message</h2>
          
          {submitStatus === 'success' && (
            <div className="mb-4 p-3 bg-green-500/20 border border-green-500 rounded-lg text-green-300">
              Message sent successfully!
            </div>
          )}
          
          {submitStatus === 'error' && (
            <div className="mb-4 p-3 bg-red-500/20 border border-red-500 rounded-lg text-red-300">
              Failed to send message. Please try again.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-white mb-2">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 transition-colors"
                placeholder="Enter your name"
                required
                disabled={isSubmitting}
              />
            </div>
            
            <div>
              <label htmlFor="email" className="block text-white mb-2">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 transition-colors"
                placeholder="Enter your email"
                required
                disabled={isSubmitting}
              />
            </div>
            
            <div>
              <label htmlFor="message" className="block text-white mb-2">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 transition-colors resize-none"
                placeholder="Enter your message"
                required
                disabled={isSubmitting}
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full"
              >
                <AnimatedButton className="w-full">
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </AnimatedButton>
              </button>
            </div>
          </form>
        </GradientBox>

        {/* Contact Info */}
        <div className="space-y-6">
          <GradientBox className="from-blue-500 to-cyan-500">
            <div className="flex items-start space-x-3">
              <span className="text-2xl">📍</span>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Address</h3>
                <p className="text-gray-200">123 Agriculture Street</p>
                <p className="text-gray-200">Green Fields, Pakistan</p>
              </div>
            </div>
          </GradientBox>

          <GradientBox className="from-green-500 to-teal-500">
            <div className="flex items-start space-x-3">
              <span className="text-2xl">📞</span>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Phone</h3>
                <p className="text-gray-200">+92 300 1234567</p>
                <p className="text-gray-200">+92 321 7654321</p>
              </div>
            </div>
          </GradientBox>

          <GradientBox className="from-orange-500 to-red-500">
            <div className="flex items-start space-x-3">
              <span className="text-2xl">✉️</span>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Email</h3>
                <p className="text-gray-200">info@hsp.com</p>
                <p className="text-gray-200">support@hsp.com</p>
              </div>
            </div>
          </GradientBox>

          <GradientBox className="from-purple-500 to-pink-500">
            <div className="flex items-start space-x-3">
              <span className="text-2xl">🕒</span>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Business Hours</h3>
                <p className="text-gray-200">Monday - Friday: 9:00 AM - 6:00 PM</p>
                <p className="text-gray-200">Saturday: 10:00 AM - 4:00 PM</p>
                <p className="text-gray-200">Sunday: Closed</p>
              </div>
            </div>
          </GradientBox>

          {/* Map or Additional Info */}
          <GradientBox className="from-indigo-500 to-purple-500">
            <div className="text-center">
              <h3 className="text-xl font-bold text-white mb-2">Follow Us</h3>
              <div className="flex justify-center space-x-4 mt-3">
                {['Facebook', 'Twitter', 'Instagram', 'LinkedIn'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors transform hover:scale-110"
                  >
                    {social[0]}
                  </a>
                ))}
              </div>
            </div>
          </GradientBox>
        </div>
      </div>
    </div>
  )
}