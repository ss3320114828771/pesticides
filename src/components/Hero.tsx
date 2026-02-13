import Image from 'next/image'
import AnimatedButton from './AnimatedButton'

export default function Hero() {
  return (
    <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 animate-gradient"></div>
      
      {/* Floating Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float"></div>
        <div className="absolute top-40 right-10 w-96 h-96 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float animation-delay-4000"></div>
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-4 text-center z-10">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 animate-pulse">
            Hafiz Sajid
          </span>
          <br />
          <span className="text-white text-4xl md:text-6xl">
            Pesticides Store
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-white mb-8 max-w-3xl mx-auto">
          Your trusted partner in agricultural excellence. Providing premium quality pesticides for over 25 years.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <AnimatedButton className="text-lg px-8 py-4">
            Shop Now
          </AnimatedButton>
          <AnimatedButton className="text-lg px-8 py-4 bg-gradient-to-r from-green-500 to-teal-500">
            Learn More
          </AnimatedButton>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16">
          {[
            { number: '25+', label: 'Years Experience' },
            { number: '1000+', label: 'Happy Clients' },
            { number: '50+', label: 'Products' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
                {stat.number}
              </div>
              <div className="text-white text-lg">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}