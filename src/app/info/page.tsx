import GradientBox from '@/components/GradientBox'
import AnimatedButton from '@/components/AnimatedButton'

export default function InfoPage() {
  const faqs = [
    {
      question: "What types of pesticides do you offer?",
      answer: "We offer a wide range of pesticides including insecticides, fungicides, herbicides, and organic solutions for all types of crops."
    },
    {
      question: "Are your products safe for organic farming?",
      answer: "Yes, we have a dedicated line of organic-certified pesticides that are safe for organic farming practices."
    },
    {
      question: "How should I store pesticides?",
      answer: "Store in a cool, dry place away from direct sunlight and out of reach of children and pets."
    },
    {
      question: "Do you offer delivery services?",
      answer: "Yes, we offer free delivery for orders above Rs. 5000 within the city."
    }
  ]

  return (
    <div className="container mx-auto px-4 py-20">
      <h1 className="text-5xl font-bold text-center mb-12">
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500">
          Information Center
        </span>
      </h1>

      {/* Important Information */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <GradientBox className="from-blue-500 to-cyan-500">
          <div className="text-center">
            <div className="text-4xl mb-4">🌱</div>
            <h3 className="text-xl font-bold text-white mb-2">Shipping Info</h3>
            <p className="text-gray-200">Free shipping on orders over $50</p>
            <p className="text-gray-200">2-3 business days delivery</p>
          </div>
        </GradientBox>

        <GradientBox className="from-green-500 to-teal-500">
          <div className="text-center">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="text-xl font-bold text-white mb-2">Payment Methods</h3>
            <p className="text-gray-200">Cash on Delivery</p>
            <p className="text-gray-200">Bank Transfer | JazzCash</p>
          </div>
        </GradientBox>

        <GradientBox className="from-orange-500 to-red-500">
          <div className="text-center">
            <div className="text-4xl mb-4">🔄</div>
            <h3 className="text-xl font-bold text-white mb-2">Returns Policy</h3>
            <p className="text-gray-200">7-day return policy</p>
            <p className="text-gray-200">Full refund guarantee</p>
          </div>
        </GradientBox>
      </div>

      {/* FAQ Section */}
      <h2 className="text-3xl font-bold text-center mb-8 text-white">
        Frequently Asked Questions
      </h2>
      
      <div className="space-y-4 mb-12">
        {faqs.map((faq, index) => (
          <GradientBox key={index} className="from-purple-500 to-pink-500">
            <h3 className="text-xl font-bold text-white mb-2">{faq.question}</h3>
            <p className="text-gray-200">{faq.answer}</p>
          </GradientBox>
        ))}
      </div>

      <div className="text-center">
        <AnimatedButton className="text-xl px-10 py-4">
          Download Product Catalog
        </AnimatedButton>
      </div>
    </div>
  )
}