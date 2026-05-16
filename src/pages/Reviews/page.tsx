import { useState } from 'react'
import Navbar from '../../components/Navbar/page'
import Header from '../../components/Header/page'
import Footer from '../../components/Footer/page'
import FormContainer from '../../components/FormContainer/index'

interface Review {
  id: number
  name: string
  product: string
  rating: number
  comment: string
  date: string
}

const initialReviews: Review[] = [
  { id: 1, name: 'Aisha Khan',    product: 'Gold Ring',        rating: 5, comment: 'Absolutely stunning! The quality is exceptional. Will definitely shop again.', date: 'May 10, 2026' },
  { id: 2, name: 'Sara Ahmed',    product: 'Silver Necklace',  rating: 4, comment: 'Beautiful design and great packaging. The necklace looks exactly like in the picture.', date: 'May 8, 2026' },
  { id: 3, name: 'Fatima Malik',  product: 'Diamond Ring',     rating: 5, comment: 'I gifted this to my sister and she loved it! Perfect craftsmanship.', date: 'May 5, 2026' },
  { id: 4, name: 'Maria Hussain', product: 'Classic Bracelet', rating: 3, comment: 'Nice product but delivery took a bit longer than expected. Quality is good.', date: 'Apr 28, 2026' },
  { id: 5, name: 'Zara Ali',      product: 'Gold Necklace',    rating: 5, comment: 'Premium quality! The bracelet is elegant and fits perfectly. Highly recommended.', date: 'Apr 20, 2026' },
]

function StarRating({ rating, onRate }: { rating: number; onRate?: (r: number) => void }) {
  const [hovered, setHovered] = useState(0)
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map(star => (
        <span
          key={star}
          onClick={() => onRate && onRate(star)}
          onMouseEnter={() => onRate && setHovered(star)}
          onMouseLeave={() => onRate && setHovered(0)}
          className={`text-2xl transition-colors duration-150 ${onRate ? 'cursor-pointer' : ''} ${
            star <= (hovered || rating) ? 'text-[#c89b3c]' : 'text-gray-300 dark:text-gray-600'
          }`}
        >
          ★
        </span>
      ))}
    </div>
  )
}

function Reviews() {
  const [reviews, setReviews]     = useState<Review[]>(initialReviews)
  const [rname, setRname]         = useState('')
  const [rproduct, setRproduct]   = useState('Rings')
  const [rrating, setRrating]     = useState(0)
  const [rcomment, setRcomment]   = useState('')
  const [submitted, setSubmitted] = useState(false)

  const avgRating = reviews.reduce((a, r) => a + r.rating, 0) / reviews.length

  function submitReview() {
    if (!rname.trim() || !rcomment.trim() || rrating === 0) {
      alert('Please fill in all fields and select a star rating.')
      return
    }
    const newReview: Review = {
      id: reviews.length + 1,
      name: rname,
      product: rproduct,
      rating: rrating,
      comment: rcomment,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
    }
    setReviews(prev => [newReview, ...prev])
    setRname(''); setRcomment(''); setRrating(0); setRproduct('Rings')
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  const inputClass =
    'w-full px-3 py-2 border border-[#d8b6bd] dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 dark:text-white text-sm focus:outline-none focus:border-[#c89b3c] transition-colors duration-200'

  return (
    <div className="min-h-screen bg-[#fff8fa] dark:bg-gray-900 transition-colors duration-300">
      <Navbar />
      <Header title="Customer Reviews" subtitle="See what our customers say about our jewelry collection." />

      <main className="max-w-5xl mx-auto px-5 py-8">

        {/* Overall rating summary */}
        <div className="bg-white dark:bg-gray-800 border border-[#d8b6bd] dark:border-gray-700 rounded-2xl p-6 mb-8 text-center shadow-sm">
          <p className="text-5xl font-bold text-[#8b3a4a] dark:text-rose-400">{avgRating.toFixed(1)}</p>
          <StarRating rating={Math.round(avgRating)} />
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Based on {reviews.length} reviews</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Reviews list */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-[#5c2d36] dark:text-rose-300 font-semibold text-lg">All Reviews</h2>
            {reviews.map(r => (
              <div
                key={r.id}
                className="bg-white dark:bg-gray-800 border border-[#d8b6bd] dark:border-gray-700 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow duration-200"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#8b3a4a] dark:bg-rose-700 flex items-center justify-center text-white font-bold text-sm">
                      {r.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-[#5c2d36] dark:text-white text-sm">{r.name}</p>
                      <p className="text-xs text-gray-400 dark:text-gray-500">{r.product} · {r.date}</p>
                    </div>
                  </div>
                  <StarRating rating={r.rating} />
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">"{r.comment}"</p>
              </div>
            ))}
          </div>

          {/* Submit a review */}
          <div>
            <FormContainer title="Write a Review">
              {submitted && (
                <div className="mb-3 px-3 py-2 bg-green-100 dark:bg-green-900 border border-green-300 dark:border-green-700 text-green-700 dark:text-green-300 text-sm rounded-lg">
                  ✓ Review submitted successfully!
                </div>
              )}
              <div className="mb-3">
                <label className="block text-sm text-[#2b2b2b] dark:text-gray-300 mb-1">Your Name</label>
                <input id="review-name" type="text" value={rname} onChange={e => setRname(e.target.value)} className={inputClass} placeholder="e.g. Sara Ahmed" />
              </div>
              <div className="mb-3">
                <label className="block text-sm text-[#2b2b2b] dark:text-gray-300 mb-1">Product</label>
                <select id="review-product" value={rproduct} onChange={e => setRproduct(e.target.value)} className={inputClass}>
                  <option>Rings</option>
                  <option>Necklaces</option>
                  <option>Bracelets</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="block text-sm text-[#2b2b2b] dark:text-gray-300 mb-1">Rating</label>
                <StarRating rating={rrating} onRate={setRrating} />
              </div>
              <div className="mb-4">
                <label className="block text-sm text-[#2b2b2b] dark:text-gray-300 mb-1">Review</label>
                <textarea
                  id="review-comment"
                  rows={4}
                  value={rcomment}
                  onChange={e => setRcomment(e.target.value)}
                  className={inputClass}
                  placeholder="Share your experience..."
                />
              </div>
              <button
                id="submit-review-btn"
                type="button"
                onClick={submitReview}
                className="w-full bg-[#8b3a4a] hover:bg-[#c89b3c] text-white py-2.5 rounded-lg font-semibold transition-colors duration-200 cursor-pointer"
              >
                Submit Review
              </button>
            </FormContainer>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default Reviews
