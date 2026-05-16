import { useState } from 'react'
import Navbar from '../../components/Navbar/page'
import Header from '../../components/Header/page'
import Footer from '../../components/Footer/page'

// ── Shared Tailwind class strings ──────────────────────────────────────────
const cardClass =
  'flex flex-col bg-white dark:bg-gray-800 border border-[#d8b6bd] dark:border-gray-700 rounded-xl p-5 text-center hover:border-[#8b3a4a] dark:hover:border-rose-500 transition-all duration-200 shadow-sm hover:shadow-md'

const btnClass =
  'mt-auto bg-[#8b3a4a] text-white px-4 py-2.5 rounded-lg cursor-pointer hover:bg-[#c89b3c] transition-colors duration-200 font-semibold text-sm'

const inputClass =
  'w-full px-3 py-2.5 border border-[#d8b6bd] dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 dark:text-white text-sm focus:outline-none focus:border-[#c89b3c] mb-2 transition-colors duration-200'

const sectionClass = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-6'

const h2Class = 'text-center text-[#5c2d36] dark:text-rose-300 text-xl font-bold mt-8 mb-4'
const h3Class = 'text-[#5c2d36] dark:text-rose-300 text-base font-semibold mb-2'

// ── Stock bar data ─────────────────────────────────────────────────────────
const stockItems = [
  { label: 'Rings',     pct: 80 },
  { label: 'Necklaces', pct: 60 },
  { label: 'Bracelets', pct: 45 },
]

// ── Cart data ──────────────────────────────────────────────────────────────
const cartRows = [
  { product: 'Gold Ring',        qty: 1, price: '$200' },
  { product: 'Silver Necklace',  qty: 1, price: '$180' },
  { product: 'Classic Bracelet', qty: 2, price: '$320' },
]

// ── Stat cards ─────────────────────────────────────────────────────────────
const stats = [
  { icon: '💎', label: 'Total Products', value: '248' },
  { icon: '📦', label: 'Orders Today',   value: '17'  },
  { icon: '⭐', label: 'Avg Rating',     value: '4.9' },
  { icon: '👥', label: 'Customers',      value: '1.2K' },
]

function Dashboard() {
  const [stockActionResult, setStockActionResult] = useState('')
  const [categorySearch,    setCategorySearch]    = useState('Rings')
  const [categoryResult,    setCategoryResult]    = useState('')
  const [priceSearch,       setPriceSearch]       = useState('')
  const [priceResult,       setPriceResult]       = useState('')

  function showStockAction(actionName: string) {
    setStockActionResult(actionName + ' section is opened. You can manage jewelry stock here.')
    alert(actionName + ' option selected.')
  }

  function searchByCategory() {
    setCategoryResult('Showing products for category: ' + categorySearch)
  }

  function searchByPrice() {
    if (priceSearch === '') {
      alert('Please enter a price.')
    } else {
      setPriceResult('Showing products under price: $' + priceSearch)
    }
  }

  return (
    <div className="min-h-screen bg-[#fff8fa] dark:bg-gray-900 transition-colors duration-300">
      <Navbar />
      <Header
        title="Jewelry Store Dashboard"
        subtitle="Manage jewelry stock, cart, search and product records."
      />

      <main className="max-w-5xl mx-auto px-5 py-8">

        {/* ── Quick Stats ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map(s => (
            <div
              key={s.label}
              className="bg-white dark:bg-gray-800 border border-[#d8b6bd] dark:border-gray-700 rounded-xl p-5 text-center shadow-sm"
            >
              <p className="text-3xl mb-1">{s.icon}</p>
              <p className="text-2xl font-bold text-[#8b3a4a] dark:text-rose-400">{s.value}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>

        {/* ── Stock Management ── */}
        <h2 className={h2Class}>Stock Management</h2>

        <div className={sectionClass}>
          {[
            { title: 'View All Stock',   desc: 'View all rings, necklaces and bracelets.' },
            { title: 'Delete Stock',     desc: 'Remove unavailable jewelry stock.'        },
            { title: 'Update Stock',     desc: 'Update jewelry price and quantity.'       },
            { title: 'Insert New Stock', desc: 'Add new jewelry products.'                },
          ].map((item) => (
            <div key={item.title} className={cardClass}>
              <h3 className={h3Class}>{item.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-3">{item.desc}</p>
              <button className={btnClass} onClick={() => showStockAction(item.title)}>
                Open
              </button>
            </div>
          ))}
        </div>

        {stockActionResult && (
          <div className="mb-4 px-4 py-3 bg-[#f8e8ec] dark:bg-gray-800 border border-[#d8b6bd] dark:border-gray-700 text-[#5c2d36] dark:text-rose-300 rounded-lg text-sm text-center">
            {stockActionResult}
          </div>
        )}

        {/* ── Graphical Stock View ── */}
        <h2 className={h2Class}>Graphical Stock View</h2>

        <div className="bg-white dark:bg-gray-800 border border-[#d8b6bd] dark:border-gray-700 rounded-xl p-6 shadow-sm mb-6">
          {stockItems.map((item) => (
            <div key={item.label} className="flex items-center mb-4 gap-4 last:mb-0">
              <span className="w-28 text-sm text-[#2b2b2b] dark:text-gray-300 font-medium shrink-0">
                {item.label}
              </span>
              <div className="flex-1 bg-[#f8e8ec] dark:bg-gray-700 border border-[#d8b6bd] dark:border-gray-600 rounded-full overflow-hidden h-6">
                <div
  className={`h-6 bg-gradient-to-r from-[#8b3a4a] to-[#c89b3c] text-white text-center text-xs leading-6 rounded-full font-semibold transition-all duration-500 ${
    item.pct === 80 ? 'w-[80%]' : item.pct === 60 ? 'w-[60%]' : 'w-[45%]'
  }`}
>
  {item.pct}%
</div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Cart View ── */}
        <h2 className={h2Class}>Cart View</h2>

        <div className="bg-white dark:bg-gray-800 border border-[#d8b6bd] dark:border-gray-700 rounded-xl shadow-sm overflow-hidden mb-6">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse min-w-[300px]">
              <thead className="bg-[#8b3a4a] dark:bg-gray-900 text-white">
                <tr>
                  <th className="p-3 text-center text-sm font-semibold">Product</th>
                  <th className="p-3 text-center text-sm font-semibold">Quantity</th>
                  <th className="p-3 text-center text-sm font-semibold">Price</th>
                </tr>
              </thead>
              <tbody>
                {cartRows.map((row, i) => (
                  <tr
                    key={row.product}
                    className={`${
                      i % 2 === 0
                        ? 'bg-[#f8e8ec] dark:bg-gray-800'
                        : 'bg-white dark:bg-gray-750'
                    } hover:bg-[#f3d9df] dark:hover:bg-gray-700 transition-colors duration-150`}
                  >
                    <td className="p-3 border-t border-[#d8b6bd] dark:border-gray-700 text-center text-sm text-[#2b2b2b] dark:text-gray-200">{row.product}</td>
                    <td className="p-3 border-t border-[#d8b6bd] dark:border-gray-700 text-center text-sm text-[#2b2b2b] dark:text-gray-200">{row.qty}</td>
                    <td className="p-3 border-t border-[#d8b6bd] dark:border-gray-700 text-center text-sm font-semibold text-[#8b3a4a] dark:text-[#c89b3c]">{row.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── Search Products ── */}
        <h2 className={h2Class}>Search Products</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

          {/* Search by Category */}
          <div className={cardClass}>
            <h3 className={h3Class}>Search by Category</h3>
            <label className="block mb-1.5 text-[#2b2b2b] dark:text-gray-300 text-sm text-left">
              Select Category
            </label>
            <select
              id="category-select"
              value={categorySearch}
              onChange={e => setCategorySearch(e.target.value)}
              className={inputClass}
            >
              <option>Rings</option>
              <option>Necklaces</option>
              <option>Bracelets</option>
            </select>
            <button id="category-search-btn" className={btnClass} onClick={searchByCategory}>
              Search
            </button>
            {categoryResult && (
              <p className="mt-3 text-[#5c2d36] dark:text-rose-300 text-sm leading-relaxed bg-[#f8e8ec] dark:bg-gray-700 px-3 py-2 rounded-lg">
                {categoryResult}
              </p>
            )}
          </div>

          {/* Search by Price */}
          <div className={cardClass}>
            <h3 className={h3Class}>Search by Price</h3>
            <label className="block mb-1.5 text-[#2b2b2b] dark:text-gray-300 text-sm text-left">
              Enter Maximum Price ($)
            </label>
            <input
              id="price-input"
              type="number"
              value={priceSearch}
              onChange={e => setPriceSearch(e.target.value)}
              className={inputClass}
              placeholder="e.g. 250"
            />
            <button id="price-search-btn" className={btnClass} onClick={searchByPrice}>
              Search
            </button>
            {priceResult && (
              <p className="mt-3 text-[#5c2d36] dark:text-rose-300 text-sm leading-relaxed bg-[#f8e8ec] dark:bg-gray-700 px-3 py-2 rounded-lg">
                {priceResult}
              </p>
            )}
          </div>

        </div>

      </main>

      <Footer />
    </div>
  )
}

export default Dashboard
