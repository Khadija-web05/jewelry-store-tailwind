import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../../components/Navbar/page'
import Header from '../../components/Header/page'
import Footer from '../../components/Footer/page'

interface UserData {
  name: string
  email: string
  phone?: string
  address?: string
  memberSince?: string
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map(word => word.charAt(0).toUpperCase())
    .slice(0, 2)
    .join('')
}

function Profile() {
  const [user, setUser]           = useState<UserData | null>(null)
  const [editing, setEditing]     = useState(false)
  const [phone, setPhone]         = useState('')
  const [address, setAddress]     = useState('')
  const [saveMsg, setSaveMsg]     = useState(false)

  useEffect(() => {
    const name  = localStorage.getItem('registeredName')
    const email = localStorage.getItem('registeredEmail')
    if (name && email) {
      setUser({
        name,
        email,
        phone:       localStorage.getItem('profilePhone')   || '',
        address:     localStorage.getItem('profileAddress') || '',
        memberSince: localStorage.getItem('profileMemberSince') ||
          new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      })
      setPhone(  localStorage.getItem('profilePhone')   || '')
      setAddress(localStorage.getItem('profileAddress') || '')
      if (!localStorage.getItem('profileMemberSince')) {
        localStorage.setItem('profileMemberSince',
          new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
        )
      }
    }
  }, [])

  function saveProfile() {
    localStorage.setItem('profilePhone',   phone)
    localStorage.setItem('profileAddress', address)
    setUser(prev => prev ? { ...prev, phone, address } : null)
    setEditing(false)
    setSaveMsg(true)
    setTimeout(() => setSaveMsg(false), 2500)
  }

  const inputClass =
    'w-full px-3 py-2 border border-[#d8b6bd] dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 dark:text-white text-sm focus:outline-none focus:border-[#c89b3c] transition-colors duration-200'

  /* ── Not logged in ─────────────────────────────────────────────── */
  if (!user) {
    return (
      <div className="min-h-screen bg-[#fff8fa] dark:bg-gray-900 transition-colors duration-300">
        <Navbar />
        <Header title="My Profile" subtitle="View and manage your account details." />
        <div className="flex flex-col items-center justify-center py-24 px-5 text-center">
          <p className="text-6xl mb-4">👤</p>
          <h2 className="text-[#5c2d36] dark:text-rose-300 text-xl font-semibold mb-2">You are not logged in</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
            Please register an account or log in to view your profile.
          </p>
          <div className="flex gap-4">
            <Link
              to="/login"
              id="goto-login-btn"
              className="bg-[#8b3a4a] hover:bg-[#c89b3c] text-white px-6 py-2.5 rounded-lg no-underline font-semibold transition-colors duration-200"
            >
              Login
            </Link>
            <Link
              to="/register"
              id="goto-register-btn"
              className="border border-[#8b3a4a] text-[#8b3a4a] dark:text-rose-300 dark:border-rose-300 hover:bg-[#f8e8ec] dark:hover:bg-gray-700 px-6 py-2.5 rounded-lg no-underline font-semibold transition-colors duration-200"
            >
              Register
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  /* ── Logged in ─────────────────────────────────────────────────── */
  return (
    <div className="min-h-screen bg-[#fff8fa] dark:bg-gray-900 transition-colors duration-300">
      <Navbar />
      <Header title="My Profile" subtitle="View and manage your account details." />

      <main className="max-w-4xl mx-auto px-5 py-8">

        {saveMsg && (
          <div className="mb-4 px-4 py-3 bg-green-100 dark:bg-green-900 border border-green-300 dark:border-green-700 text-green-700 dark:text-green-300 rounded-lg text-sm">
            ✓ Profile updated successfully!
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Avatar card */}
          <div className="md:col-span-1 bg-white dark:bg-gray-800 border border-[#d8b6bd] dark:border-gray-700 rounded-2xl p-6 text-center shadow-sm">
            {/* Initials avatar */}
            <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-[#8b3a4a] to-[#c89b3c] flex items-center justify-center text-white text-3xl font-bold mb-4 shadow-lg">
              {getInitials(user.name)}
            </div>
            <h2 className="text-[#5c2d36] dark:text-rose-300 font-bold text-lg">{user.name}</h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm">{user.email}</p>
            <span className="inline-block mt-3 bg-[#f8e8ec] dark:bg-rose-900 text-[#8b3a4a] dark:text-rose-300 text-xs px-3 py-1 rounded-full font-medium">
              ✓ Verified Member
            </span>
            <div className="mt-4 pt-4 border-t border-[#d8b6bd] dark:border-gray-600">
              <p className="text-xs text-gray-400 dark:text-gray-500">Member since</p>
              <p className="text-sm font-semibold text-[#5c2d36] dark:text-white">{user.memberSince}</p>
            </div>
          </div>

          {/* Details card */}
          <div className="md:col-span-2 bg-white dark:bg-gray-800 border border-[#d8b6bd] dark:border-gray-700 rounded-2xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-5 border-b border-[#d8b6bd] dark:border-gray-600 pb-3">
              <h3 className="text-[#5c2d36] dark:text-rose-300 font-semibold text-base">Account Details</h3>
              {!editing && (
                <button
                  id="edit-profile-btn"
                  onClick={() => setEditing(true)}
                  className="text-sm border border-[#8b3a4a] text-[#8b3a4a] dark:text-rose-300 dark:border-rose-300 px-4 py-1.5 rounded-lg hover:bg-[#f8e8ec] dark:hover:bg-gray-700 transition-colors duration-200 cursor-pointer"
                >
                  ✎ Edit Profile
                </button>
              )}
            </div>

            {/* Info rows */}
            <div className="space-y-4">
              <InfoRow icon="👤" label="Full Name"    value={user.name}  />
              <InfoRow icon="📧" label="Email Address" value={user.email} />

              {editing ? (
                <>
                  <div>
                    <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">📞 Phone Number</label>
                    <input id="profile-phone" type="tel" value={phone} onChange={e => setPhone(e.target.value)} className={inputClass} placeholder="+92 300 0000000" />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">📍 Address</label>
                    <input id="profile-address" type="text" value={address} onChange={e => setAddress(e.target.value)} className={inputClass} placeholder="Your city, country" />
                  </div>
                  <div className="flex gap-3 pt-2">
                    <button id="save-profile-btn" onClick={saveProfile} className="bg-[#8b3a4a] hover:bg-[#c89b3c] text-white px-5 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 cursor-pointer">
                      Save Changes
                    </button>
                    <button id="cancel-edit-btn" onClick={() => setEditing(false)} className="border border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 px-5 py-2 rounded-lg text-sm transition-colors duration-200 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700">
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <InfoRow icon="📞" label="Phone"   value={user.phone   || 'Not set — click Edit Profile'} />
                  <InfoRow icon="📍" label="Address" value={user.address || 'Not set — click Edit Profile'} />
                </>
              )}
            </div>
          </div>

          {/* Stats row */}
          <div className="md:col-span-3 grid grid-cols-3 gap-4">
            {[
              { label: 'Orders Placed', value: '3',   icon: '📦' },
              { label: 'Items in Cart', value: '3',   icon: '🛒' },
              { label: 'Reviews Given', value: '1',   icon: '⭐' },
            ].map(stat => (
              <div key={stat.label} className="bg-white dark:bg-gray-800 border border-[#d8b6bd] dark:border-gray-700 rounded-xl p-5 text-center shadow-sm">
                <p className="text-2xl mb-1">{stat.icon}</p>
                <p className="text-2xl font-bold text-[#8b3a4a] dark:text-rose-400">{stat.value}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

function InfoRow({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="text-lg mt-0.5">{icon}</span>
      <div>
        <p className="text-xs text-gray-400 dark:text-gray-500">{label}</p>
        <p className="text-sm font-medium text-[#2b2b2b] dark:text-gray-200">{value}</p>
      </div>
    </div>
  )
}

export default Profile
