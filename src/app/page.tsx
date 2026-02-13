import Hero from '@/components/Hero'
import ProductCard from '@/components/ProductCard'
import GradientBox from '@/components/GradientBox'
import AnimatedButton from '@/components/AnimatedButton'

export default function Home() {
  const products = [
    { id: 1, name: 'Premium Pesticide A', price: 29.99, image: '/n1.jpeg' },
    { id: 2, name: 'Organic Solution B', price: 39.99, image: '/n2.jpeg' },
    { id: 3, name: 'Advanced Formula C', price: 49.99, image: '/n3.jpeg' },
    { id: 4, name: 'Eco-Friendly D', price: 34.99, image: '/n4.jpeg' },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <Hero />
      
      {/* Featured Products Section */}
      <section className="my-20">
        <h2 className="text-5xl font-bold text-center mb-12">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 animate-pulse">
            Featured Products
          </span>
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </section>

      {/* Multi-colored Boxed Buttons Section */}
      <section className="my-20">
        <h3 className="text-3xl font-bold text-center mb-8 text-white">
          Quick Actions
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <GradientBox className="from-red-500 to-orange-500 animate-float">
            <span className="text-white font-bold">Shop Now</span>
          </GradientBox>
          <GradientBox className="from-green-500 to-teal-500 animate-float animation-delay-200">
            <span className="text-white font-bold">Special Offers</span>
          </GradientBox>
          <GradientBox className="from-blue-500 to-indigo-500 animate-float animation-delay-400">
            <span className="text-white font-bold">New Arrivals</span>
          </GradientBox>
          <GradientBox className="from-purple-500 to-pink-500 animate-float animation-delay-600">
            <span className="text-white font-bold">Best Sellers</span>
          </GradientBox>
        </div>
      </section>

      {/* Latest Products with 3D Animation */}
      <section className="my-20 perspective-1000">
        <h3 className="text-3xl font-bold text-center mb-8 text-white">
          Latest Products
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="transform-style-3d animate-rotate-3d hover:scale-110 transition-transform duration-500"
            >
              <GradientBox className="from-pink-500 to-yellow-500">
                <div className="text-center text-white">
                  <h4 className="text-xl font-bold">New Product {item}</h4>
                  <p className="mt-2">Revolutionary Formula</p>
                  <AnimatedButton className="mt-4">
                    View Details
                  </AnimatedButton>
                </div>
              </GradientBox>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="my-20 text-center">
        <div className="relative inline-block">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur-xl opacity-75 animate-pulse"></div>
          <AnimatedButton className="relative text-2xl px-12 py-6">
            Explore All Products
          </AnimatedButton>
        </div>
      </section>
    </div>
  )
}