import { Link } from 'react-router-dom'
import Navbar from '../../components/Navbar/page'
import Header from '../../components/Header/page'
import Footer from '../../components/Footer/page'

const collections = [
  {
    image: '/images/ring1.jpg',
    alt: 'Ring',
    title: 'Rings',
    desc: 'Elegant rings for special occasions.',
    link: '/rings',
    linkLabel: 'View Rings',
  },
  {
    image: '/images/necklace1.jpg',
    alt: 'Necklace',
    title: 'Necklaces',
    desc: 'Beautiful necklaces with stylish designs.',
    link: '/necklaces',
    linkLabel: 'View Necklaces',
  },
  {
    image: '/images/bracelet1.jpg',
    alt: 'Bracelet',
    title: 'Bracelets',
    desc: 'Classic bracelets for daily and party use.',
    link: '/bracelets',
    linkLabel: 'View Bracelets',
  },
]

const offers = [
  { offer: 'Wedding Offer',  product: 'Gold Ring',  discount: '20%' },
  { offer: 'Gift Offer',     product: 'Necklace',   discount: '15%' },
  { offer: 'Festival Offer', product: 'Bracelet',   discount: '10%' },
]

function Home() {
  return (
    <div className="min-h-screen bg-[#fff8fa] dark:bg-gray-900 transition-colors duration-300">
      <Navbar />
      <Header
        title="Elegant Jewelry Store"
        subtitle="Beautiful rings, necklaces, bracelets and special offers."
      />

      <main className="max-w-5xl mx-auto px-5 py-8">

        {/* ── Collection heading ── */}
        <h2 className="text-center text-[#5c2d36] dark:text-rose-300 text-xl font-bold mt-6 mb-6">
          Our Jewelry Collection
        </h2>

        {/* ── Collection cards ── */}
        <section className="flex flex-wrap justify-center gap-6 mb-12">
          {collections.map((item) => (
            <div
              key={item.title}
              className="flex flex-col w-60 min-h-[430px] bg-white dark:bg-gray-800 border border-[#d8b6bd] dark:border-gray-700 rounded-xl p-4 text-center hover:border-[#8b3a4a] dark:hover:border-rose-500 hover:shadow-lg transition-all duration-200"
            >
              <img
                src={item.image}
                alt={item.alt}
                className="w-full h-52 object-cover rounded-lg mb-3"
                onError={e => { (e.target as HTMLImageElement).src = 'https://placehold.co/240x208/f8e8ec/8b3a4a?text=💎' }}
              />
              <h3 className="text-[#5c2d36] dark:text-rose-300 text-base font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-3">{item.desc}</p>
              <Link
                to={item.link}
                className="mt-auto inline-block bg-[#8b3a4a] hover:bg-[#c89b3c] text-white no-underline px-4 py-2.5 rounded-lg transition-colors duration-200 font-semibold text-sm"
              >
                {item.linkLabel}
              </Link>
            </div>
          ))}
        </section>

        {/* ── Offers heading ── */}
        <h2 className="text-center text-[#5c2d36] dark:text-rose-300 text-xl font-bold mt-6 mb-6">
          Promotional Offers
        </h2>

        {/* ── Offers table ── */}
        <section className="flex justify-center mb-8">
          <div className="w-full max-w-2xl bg-white dark:bg-gray-800 border border-[#d8b6bd] dark:border-gray-700 rounded-xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse min-w-[300px]">
                <thead className="bg-[#8b3a4a] dark:bg-gray-900 text-white">
                  <tr>
                    <th className="p-3 text-center text-sm font-semibold">Offer</th>
                    <th className="p-3 text-center text-sm font-semibold">Product</th>
                    <th className="p-3 text-center text-sm font-semibold">Discount</th>
                  </tr>
                </thead>
                <tbody>
                  {offers.map((row, i) => (
                    <tr
                      key={row.offer}
                      className={`${
                        i % 2 === 0
                          ? 'bg-[#f8e8ec] dark:bg-gray-800'
                          : 'bg-white dark:bg-gray-750'
                      } hover:bg-[#f3d9df] dark:hover:bg-gray-700 transition-colors duration-150`}
                    >
                      <td className="p-3 border-t border-[#d8b6bd] dark:border-gray-700 text-center text-sm text-[#2b2b2b] dark:text-gray-200">{row.offer}</td>
                      <td className="p-3 border-t border-[#d8b6bd] dark:border-gray-700 text-center text-sm text-[#2b2b2b] dark:text-gray-200">{row.product}</td>
                      <td className="p-3 border-t border-[#d8b6bd] dark:border-gray-700 text-center text-sm font-bold text-[#8b3a4a] dark:text-[#c89b3c]">{row.discount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ── CTA Banner ── */}
        <section className="bg-gradient-to-r from-[#8b3a4a] to-[#c89b3c] rounded-2xl p-8 text-center mt-8">
          <h3 className="text-white text-2xl font-bold mb-2">Find Your Perfect Piece</h3>
          <p className="text-white/80 text-sm mb-5">Browse our exclusive collections crafted with love and precision.</p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link
              to="/rings"
              className="bg-white text-[#8b3a4a] font-semibold px-6 py-2.5 rounded-lg no-underline hover:bg-[#f8e8ec] transition-colors duration-200 text-sm"
            >
              Shop Rings
            </Link>
            <Link
              to="/about"
              className="border border-white text-white font-semibold px-6 py-2.5 rounded-lg no-underline hover:bg-white/10 transition-colors duration-200 text-sm"
            >
              About Us
            </Link>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  )
}

export default Home
