import Navbar from '../../components/Navbar/page'
import Header from '../../components/Header/page'
import Footer from '../../components/Footer/page'

const services = [
  {
    icon: '💍',
    title: 'Custom Design',
    desc: 'Get your jewelry custom-designed by our expert craftsmen. Tell us your vision and we bring it to life.',
  },
  {
    icon: '🔧',
    title: 'Jewelry Repair',
    desc: 'Professional repair and restoration of your precious jewelry. We handle gold, silver, and gemstone repairs.',
  },
  {
    icon: '🎁',
    title: 'Gift Wrapping',
    desc: 'Elegant gift wrapping available for all purchases. Make every occasion extra special with premium packaging.',
  },
  {
    icon: '🚚',
    title: 'Free Delivery',
    desc: 'Enjoy free nationwide delivery on all orders. Your jewelry arrives safely, packaged with care.',
  },
  {
    icon: '🛡️',
    title: 'Quality Guarantee',
    desc: 'Every piece is certified and quality-checked before shipping. Shop with complete confidence.',
  },
  {
    icon: '↩️',
    title: 'Easy Returns',
    desc: '30-day hassle-free return policy. Not satisfied? We make the return process simple and quick.',
  },
]

function Services() {
  return (
    <div className="min-h-screen bg-[#fff8fa] dark:bg-gray-900 transition-colors duration-300">
      <Navbar />
      <Header
        title="Our Services"
        subtitle="Premium jewelry services for every occasion."
      />

      <main className="max-w-5xl mx-auto px-5 py-10">
        <h2 className="text-center text-[#5c2d36] dark:text-rose-300 text-xl font-bold mb-2">
          What We Offer
        </h2>
        <p className="text-center text-gray-500 dark:text-gray-400 text-sm mb-8">
          Discover the full range of premium services at Jewelry Store.
        </p>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div
              key={s.title}
              className="bg-white dark:bg-gray-800 border border-[#d8b6bd] dark:border-gray-700 rounded-xl p-6 text-center hover:border-[#8b3a4a] dark:hover:border-rose-500 hover:shadow-md transition-all duration-200"
            >
              <span className="text-4xl block mb-3">{s.icon}</span>
              <h3 className="text-[#5c2d36] dark:text-rose-300 text-base font-bold mb-2">{s.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </section>

        {/* ── CTA ── */}
        <div className="mt-12 bg-gradient-to-r from-[#8b3a4a] to-[#c89b3c] rounded-2xl p-8 text-center">
          <h3 className="text-white text-xl font-bold mb-2">Need a Custom Service?</h3>
          <p className="text-white/80 text-sm mb-0">
            Contact us at{' '}
            <span className="font-semibold text-white underline">info@jewelrystore.com</span>
            {' '}or call{' '}
            <span className="font-semibold text-white">+92 300 1234567</span>
          </p>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default Services
