import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar/page'
import Header from '../../components/Header/page'
import Footer from '../../components/Footer/page'

function Login() {
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [error, setError]       = useState('')
  const navigate = useNavigate()

  const inputClass =
    'w-full px-3 py-2.5 border border-[#d8b6bd] dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 dark:text-white text-sm focus:outline-none focus:border-[#c89b3c] transition-colors duration-200'

  function loginUser() {
    const storedEmail    = localStorage.getItem('registeredEmail')    || ''
    const storedPassword = localStorage.getItem('registeredPassword') || ''
    const storedName     = localStorage.getItem('registeredName')     || ''

    if (!email.trim() || !password.trim()) {
      setError('Please fill in all fields.')
      return
    }

    if (email === storedEmail && password === storedPassword) {
      // Mark user as logged-in so Profile page can read session
      localStorage.setItem('loggedIn', 'true')
      setError('')
      alert('Login successful! Welcome ' + storedName + '!')
      navigate('/profile')
    } else {
      setError('Invalid email or password. Please try again.')
    }
  }

  return (
    <div className="min-h-screen bg-[#fff8fa] dark:bg-gray-900 transition-colors duration-300">
      <Navbar />
      <Header title="Customer Login" subtitle="Login to continue shopping." />

      <main className="flex justify-center px-5 py-10">
        <div className="w-full max-w-md bg-white dark:bg-gray-800 border border-[#d8b6bd] dark:border-gray-700 rounded-2xl p-8 shadow-sm">
          <h2 className="text-[#5c2d36] dark:text-rose-300 text-xl font-bold mb-6 text-center">
            🔐 Sign In
          </h2>

          {error && (
            <div className="mb-4 px-4 py-3 bg-red-50 dark:bg-red-900/30 border border-red-300 dark:border-red-700 text-red-700 dark:text-red-300 text-sm rounded-lg">
              {error}
            </div>
          )}

          <div className="mb-4">
            <label className="block text-sm text-[#2b2b2b] dark:text-gray-300 mb-1.5 font-medium">
              Email Address
            </label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className={inputClass}
              placeholder="you@example.com"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm text-[#2b2b2b] dark:text-gray-300 mb-1.5 font-medium">
              Password
            </label>
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className={inputClass}
              placeholder="••••••••"
            />
          </div>

          <button
            id="login-btn"
            type="button"
            onClick={loginUser}
            className="w-full bg-[#8b3a4a] hover:bg-[#c89b3c] text-white py-2.5 rounded-lg font-semibold transition-colors duration-200 cursor-pointer"
          >
            Login
          </button>

          <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-5">
            Don't have an account?{' '}
            <Link
              to="/register"
              className="text-[#8b3a4a] dark:text-rose-400 font-semibold hover:underline no-underline"
            >
              Register here
            </Link>
          </p>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default Login
