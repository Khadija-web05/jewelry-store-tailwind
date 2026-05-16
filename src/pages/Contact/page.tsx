import { useState } from 'react'
import Navbar from '../../components/Navbar/page'
import Header from '../../components/Header/page'
import Footer from '../../components/Footer/page'

function Contact() {
  const [feedbackName,    setFeedbackName]    = useState('')
  const [feedbackProduct, setFeedbackProduct] = useState('Rings')
  const [feedbackMessage, setFeedbackMessage] = useState('')
  const [submitted,       setSubmitted]       = useState(false)

  const inputClass =
    'w-full px-3 py-2.5 border border-[#d8b6bd] dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 dark:text-white text-sm focus:outline-none focus:border-[#c89b3c] transition-colors duration-200'

  function saveFeedback() {
    if (!feedbackName.trim() || !feedbackMessage.trim()) {
      alert('Please fill in your name and feedback.')
      return
    }
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
    setFeedbackName('')
    setFeedbackMessage('')
    setFeedbackProduct('Rings')
  }

  return (
    <div className="min-h-screen bg-[#fff8fa] dark:bg-gray-900 transition-colors duration-300">
      <Navbar />
      <Header
        title="Product Feedback"
        subtitle="Write your feedback about rings, necklaces or bracelets."
      />

      <main className="flex justify-center px-5 py-10">
        <div className="w-full max-w-lg bg-white dark:bg-gray-800 border border-[#d8b6bd] dark:border-gray-700 rounded-2xl p-8 shadow-sm">
          <h2 className="text-center text-[#5c2d36] dark:text-rose-300 text-xl font-bold mb-6">
            💬 Feedback Form
          </h2>

          {submitted && (
            <div className="mb-5 px-4 py-3 bg-green-50 dark:bg-green-900/30 border border-green-300 dark:border-green-700 text-green-700 dark:text-green-300 text-sm rounded-lg">
              ✓ Thank you! Your feedback has been saved successfully.
            </div>
          )}

          <div className="mb-4">
            <label className="block text-sm text-[#2b2b2b] dark:text-gray-300 mb-1.5 font-medium">
              Your Name
            </label>
            <input
              id="feedback-name"
              type="text"
              value={feedbackName}
              onChange={e => setFeedbackName(e.target.value)}
              className={inputClass}
              placeholder="e.g. Sara Ahmed"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm text-[#2b2b2b] dark:text-gray-300 mb-1.5 font-medium">
              Product Type
            </label>
            <select
              id="feedback-product"
              value={feedbackProduct}
              onChange={e => setFeedbackProduct(e.target.value)}
              className={inputClass}
            >
              <option>Rings</option>
              <option>Necklaces</option>
              <option>Bracelets</option>
            </select>
          </div>

          <div className="mb-6">
            <label className="block text-sm text-[#2b2b2b] dark:text-gray-300 mb-1.5 font-medium">
              Your Feedback
            </label>
            <textarea
              id="feedback-message"
              rows={5}
              value={feedbackMessage}
              onChange={e => setFeedbackMessage(e.target.value)}
              className={inputClass}
              placeholder="Share your experience with our jewelry..."
            />
          </div>

          <button
            id="feedback-submit-btn"
            type="button"
            onClick={saveFeedback}
            className="w-full bg-[#8b3a4a] hover:bg-[#c89b3c] text-white py-2.5 rounded-lg font-semibold transition-colors duration-200 cursor-pointer"
          >
            Save Feedback
          </button>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default Contact
