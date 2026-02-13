import GradientBox from '@/components/GradientBox'
import AnimatedButton from '@/components/AnimatedButton'

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-20">
      <h1 className="text-5xl font-bold text-center mb-12">
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500">
          About Us
        </span>
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <GradientBox className="from-blue-500 to-purple-500">
          <h2 className="text-2xl font-bold text-white mb-4">Our Story</h2>
          <p className="text-gray-200">
            Founded in 1995, Hafiz Sajid Pesticides Store has been at the forefront of agricultural innovation. We provide farmers with the highest quality pesticides and agricultural solutions to ensure bountiful harvests and healthy crops.
          </p>
        </GradientBox>

        <GradientBox className="from-green-500 to-teal-500">
          <h2 className="text-2xl font-bold text-white mb-4">Our Mission</h2>
          <p className="text-gray-200">
            To revolutionize agriculture through safe, effective, and environmentally conscious pest control solutions that help farmers maximize their yield while protecting the ecosystem.
          </p>
        </GradientBox>

        <GradientBox className="from-orange-500 to-red-500">
          <h2 className="text-2xl font-bold text-white mb-4">Our Values</h2>
          <ul className="text-gray-200 space-y-2">
            <li>✓ Quality First</li>
            <li>✓ Customer Satisfaction</li>
            <li>✓ Environmental Responsibility</li>
            <li>✓ Innovation</li>
          </ul>
        </GradientBox>

        <GradientBox className="from-pink-500 to-purple-500">
          <h2 className="text-2xl font-bold text-white mb-4">Our Team</h2>
          <p className="text-gray-200">
            Led by agricultural experts and supported by dedicated professionals, our team works tirelessly to bring you the best products and advice for your farming needs.
          </p>
        </GradientBox>
      </div>

      <div className="text-center mt-12">
        <AnimatedButton className="text-xl px-10 py-4">
          Learn More About Our Team
        </AnimatedButton>
      </div>
    </div>
  )
}