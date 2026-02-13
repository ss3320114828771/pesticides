import ProductCard from '@/components/ProductCard'
import GradientBox from '@/components/GradientBox'

export default function ProductsPage() {
  const products = [
    { id: 1, name: 'Premium Insecticide Pro', price: 49.99, image: '/n1.jpeg' },
    { id: 2, name: 'Organic Fungicide', price: 39.99, image: '/n2.jpeg' },
    { id: 3, name: 'Weed Killer Max', price: 44.99, image: '/n3.jpeg' },
    { id: 4, name: 'Crop Booster Plus', price: 54.99, image: '/n4.jpeg' },
    { id: 5, name: 'Natural Pest Control', price: 34.99, image: '/n5.jpeg' },
    { id: 6, name: 'Advanced Formula X', price: 59.99, image: '/n1.jpeg' },
    { id: 7, name: 'Eco-Friendly Solution', price: 42.99, image: '/n2.jpeg' },
    { id: 8, name: 'Professional Grade', price: 64.99, image: '/n3.jpeg' },
  ]

  const categories = ['All', 'Insecticides', 'Fungicides', 'Herbicides', 'Organic', 'Professional']

  return (
    <div className="container mx-auto px-4 py-20">
      <h1 className="text-5xl font-bold text-center mb-12">
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500">
          Our Products
        </span>
      </h1>

      {/* Categories */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {categories.map((category) => (
          <button
            key={category}
            className="px-6 py-2 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold hover:from-yellow-400 hover:to-orange-500 transition-all duration-300 transform hover:scale-110"
          >
            {category}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>

      {/* Featured Brands */}
      <h2 className="text-3xl font-bold text-center mt-16 mb-8 text-white">
        Featured Brands
      </h2>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {['Bayer', 'Syngenta', 'FMC', 'Corteva'].map((brand) => (
          <GradientBox key={brand} className="from-blue-500 to-purple-500">
            <div className="text-center text-white font-bold text-xl py-4">
              {brand}
            </div>
          </GradientBox>
        ))}
      </div>
    </div>
  )
}