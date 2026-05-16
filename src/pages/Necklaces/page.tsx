import Navbar from '../../components/Navbar/page'
import Header from '../../components/Header/page'
import Footer from '../../components/Footer/page'
import ProductCard from '../../components/ProductCard/index'
import PriceTable from '../../components/PriceTable/index'

const products = [
  { image: '/images/necklace1.jpg', alt: 'Gold Necklace',   name: 'Gold Necklace',   price: 'Price: $300' },
  { image: '/images/necklace2.jpg', alt: 'Silver Necklace', name: 'Silver Necklace', price: 'Price: $180' },
  { image: '/images/necklace3.jpg', alt: 'Pearl Necklace',  name: 'Pearl Necklace',  price: 'Price: $250' },
]

const tableRows = [
  { name: 'Gold Necklace',   material: 'Gold',   price: '$300' },
  { name: 'Silver Necklace', material: 'Silver', price: '$180' },
  { name: 'Pearl Necklace',  material: 'Pearl',  price: '$250' },
]

function Necklaces() {
  function showMessage(productName: string) {
    alert(productName + ' added to cart successfully!')
  }

  return (
    <div className="min-h-screen bg-[#fff8fa] dark:bg-gray-900 transition-colors duration-300">
      <Navbar />
      <Header
        title="Necklaces Collection"
        subtitle="Elegant necklaces for gifts, parties and daily wear."
      />

      <main className="max-w-5xl mx-auto px-5 py-8">
        <h2 className="text-center text-[#5c2d36] dark:text-rose-300 text-xl font-bold mb-6">
          Our Necklaces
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
          heading="Necklace Price Table"
          columnLabel="Necklace Name"
          rows={tableRows}
        />
      </main>

      <Footer />
    </div>
  )
}

export default Necklaces
