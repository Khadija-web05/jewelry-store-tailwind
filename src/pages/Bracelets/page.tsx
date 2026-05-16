import Navbar from '../../components/Navbar/page'
import Header from '../../components/Header/page'
import Footer from '../../components/Footer/page'
import ProductCard from '../../components/ProductCard/index'
import PriceTable from '../../components/PriceTable/index'

const products = [
  { image: '/images/bracelet1.jpg', alt: 'Gold Bracelet',    name: 'Gold Bracelet',    price: 'Price: $220' },
  { image: '/images/bracelet2.jpg', alt: 'Silver Bracelet',  name: 'Silver Bracelet',  price: 'Price: $140' },
  { image: '/images/bracelet3.jpg', alt: 'Classic Bracelet', name: 'Classic Bracelet', price: 'Price: $160' },
]

const tableRows = [
  { name: 'Gold Bracelet',    material: 'Gold',   price: '$220' },
  { name: 'Silver Bracelet',  material: 'Silver', price: '$140' },
  { name: 'Classic Bracelet', material: 'Mixed',  price: '$160' },
]

function Bracelets() {
  function showMessage(productName: string) {
    alert(productName + ' added to cart successfully!')
  }

  return (
    <div className="min-h-screen bg-[#fff8fa] dark:bg-gray-900 transition-colors duration-300">
      <Navbar />
      <Header
        title="Bracelets Collection"
        subtitle="Simple and elegant bracelets for every style."
      />

      <main className="max-w-5xl mx-auto px-5 py-8">
        <h2 className="text-center text-[#5c2d36] dark:text-rose-300 text-xl font-bold mb-6">
          Our Bracelets
        </h2>
        <section className="flex flex-wrap justify-center gap-6 mb-4">
          {products.map((p) => (
            <ProductCard
              key={p.name}
              image={p.image}
              alt={p.alt}
              name={p.name}
              price={p.price}
              onBuy={() => showMessage(p.name)}
            />
          ))}
        </section>

        <PriceTable
          heading="Bracelet Price Table"
          columnLabel="Bracelet Name"
          rows={tableRows}
        />
      </main>

      <Footer />
    </div>
  )
}

export default Bracelets
