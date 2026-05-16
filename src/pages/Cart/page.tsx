import { useState } from 'react'
import Navbar from '../../components/Navbar/page'
import Header from '../../components/Header/page'
import Footer from '../../components/Footer/page'

interface CartItem {
  id: number
  name: string
  category: string
  price: number
  qty: number
  image: string
}

const initialCart: CartItem[] = [
  { id: 1, name: 'Gold Ring',        category: 'Rings',     price: 200, qty: 1, image: '/images/ring1.jpg'    },
  { id: 2, name: 'Silver Necklace',  category: 'Necklaces', price: 180, qty: 1, image: '/images/necklace1.jpg'},
  { id: 3, name: 'Classic Bracelet', category: 'Bracelets', price: 160, qty: 2, image: '/images/bracelet1.jpg'},
]

const inputClass =
  'w-12 text-center border border-[#d8b6bd] dark:border-gray-600 rounded-md px-2 py-1 bg-white dark:bg-gray-700 dark:text-white focus:outline-none focus:border-[#c89b3c]'

function Cart() {
  const [cartItems, setCartItems] = useState<CartItem[]>(initialCart)
  const [removed, setRemoved]     = useState<string | null>(null)

  function changeQty(id: number, delta: number) {
    setCartItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
      )
    )
  }

  function removeItem(id: number, name: string) {
    setCartItems(prev => prev.filter(item => item.id !== id))
    setRemoved(name)
    setTimeout(() => setRemoved(null), 2500)
  }

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0)
  const tax      = Math.round(subtotal * 0.08)
  const total    = subtotal + tax

  return (
    <div className="min-h-screen bg-[#fff8fa] dark:bg-gray-900 transition-colors duration-300">
      <Navbar />
      <Header title="Shopping Cart" subtitle="Review your selected jewelry items before checkout." />

      <main className="max-w-4xl mx-auto px-5 py-8">

        {/* Removed notification */}
        {removed && (
          <div className="mb-4 px-4 py-3 bg-green-100 dark:bg-green-900 border border-green-300 dark:border-green-700 text-green-800 dark:text-green-200 rounded-lg text-sm">
            ✓ <strong>{removed}</strong> was removed from your cart.
          </div>
        )}

        {cartItems.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">🛒</p>
            <p className="text-[#5c2d36] dark:text-rose-300 text-xl font-semibold mb-2">Your cart is empty</p>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Browse our collections and add items to your cart.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* Cart items list */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map(item => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 bg-white dark:bg-gray-800 border border-[#d8b6bd] dark:border-gray-700 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow duration-200"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-lg border border-[#d8b6bd] dark:border-gray-600"
                    onError={e => { (e.target as HTMLImageElement).src = 'https://placehold.co/80x80/f8e8ec/8b3a4a?text=💍' }}
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-[#5c2d36] dark:text-rose-300 text-base">{item.name}</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{item.category}</p>
                    <p className="text-[#8b3a4a] dark:text-[#c89b3c] font-bold">${item.price}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      id={`dec-${item.id}`}
                      onClick={() => changeQty(item.id, -1)}
                      className="w-7 h-7 rounded-full bg-[#f8e8ec] dark:bg-gray-700 text-[#8b3a4a] dark:text-white hover:bg-[#8b3a4a] hover:text-white transition-colors duration-200 text-sm font-bold cursor-pointer"
                    >−</button>
                    <input
                      id={`qty-${item.id}`}
                      type="number"
                      value={item.qty}
                      readOnly
                      className={inputClass}
                    />
                    <button
                      id={`inc-${item.id}`}
                      onClick={() => changeQty(item.id, 1)}
                      className="w-7 h-7 rounded-full bg-[#f8e8ec] dark:bg-gray-700 text-[#8b3a4a] dark:text-white hover:bg-[#8b3a4a] hover:text-white transition-colors duration-200 text-sm font-bold cursor-pointer"
                    >+</button>
                  </div>
                  <div className="text-right min-w-[70px]">
                    <p className="font-bold text-[#5c2d36] dark:text-white">${item.price * item.qty}</p>
                    <button
                      id={`remove-${item.id}`}
                      onClick={() => removeItem(item.id, item.name)}
                      className="text-xs text-red-500 hover:text-red-700 mt-1 cursor-pointer underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order summary */}
            <div className="bg-white dark:bg-gray-800 border border-[#d8b6bd] dark:border-gray-700 rounded-xl p-5 shadow-sm h-fit">
              <h2 className="text-[#5c2d36] dark:text-rose-300 font-semibold text-lg mb-4 border-b border-[#d8b6bd] dark:border-gray-600 pb-3">
                Order Summary
              </h2>
              <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                <div className="flex justify-between">
                  <span>Subtotal ({cartItems.length} items)</span>
                  <span className="font-semibold">${subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax (8%)</span>
                  <span>${tax}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="text-green-600 dark:text-green-400">Free</span>
                </div>
                <div className="flex justify-between font-bold text-base text-[#5c2d36] dark:text-white border-t border-[#d8b6bd] dark:border-gray-600 pt-3 mt-2">
                  <span>Total</span>
                  <span>${total}</span>
                </div>
              </div>
              <button
                id="checkout-btn"
                className="mt-5 w-full bg-[#8b3a4a] hover:bg-[#c89b3c] text-white py-3 rounded-lg font-semibold transition-colors duration-200 cursor-pointer"
                onClick={() => alert('Proceeding to checkout...')}
              >
                Proceed to Checkout
              </button>
              <button
                id="continue-shopping-btn"
                className="mt-2 w-full border border-[#8b3a4a] text-[#8b3a4a] dark:text-rose-300 dark:border-rose-300 hover:bg-[#f8e8ec] dark:hover:bg-gray-700 py-2 rounded-lg text-sm transition-colors duration-200 cursor-pointer"
                onClick={() => window.history.back()}
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}

export default Cart
