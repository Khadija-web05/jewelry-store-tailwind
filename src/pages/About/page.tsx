import Navbar from '../../components/Navbar/page'
import Header from '../../components/Header/page'
import Footer from '../../components/Footer/page'

const team = [
  {
    name: 'Layla Hassan',
    role: 'Founder & CEO',
    bio: 'Visionary leader with 15+ years in luxury jewelry design and business development.',
    emoji: '👑',
    color: 'from-[#8b3a4a] to-[#c89b3c]',
  },
  {
    name: 'Nadia Qureshi',
    role: 'Lead Jewelry Designer',
    bio: 'Award-winning designer specializing in contemporary gold and diamond craftsmanship.',
    emoji: '💎',
    color: 'from-[#c89b3c] to-[#e8a84e]',
  },
  {
    name: 'Farrukh Ansari',
    role: 'Head of Operations',
    bio: 'Oversees supply chain, quality assurance, and timely delivery of every piece.',
    emoji: '⚙️',
    color: 'from-[#5c2d36] to-[#8b3a4a]',
  },
  {
    name: 'Hira Baig',
    role: 'Customer Experience Manager',
    bio: 'Dedicated to ensuring every customer feels valued from browsing to unboxing.',
    emoji: '🌸',
    color: 'from-[#d8b6bd] to-[#c89b3c]',
  },
]

const values = [
  { icon: '✨', title: 'Excellence',  desc: 'Every piece undergoes rigorous quality checks to meet our premium standards.'   },
  { icon: '🤝', title: 'Trust',       desc: 'We build lasting relationships through honesty, transparency, and reliability.' },
  { icon: '🌱', title: 'Sustainability', desc: 'Ethically sourced materials and eco-conscious packaging in all our products.' },
  { icon: '💡', title: 'Innovation',  desc: 'Blending traditional craftsmanship with modern designs to create timeless pieces.'},
]

function About() {
  return (
    <div className="min-h-screen bg-[#fff8fa] dark:bg-gray-900 transition-colors duration-300">
      <Navbar />
      <Header title="About Us" subtitle="The story behind the sparkle — our passion for elegant jewelry." />

      <main className="max-w-5xl mx-auto px-5 py-10">

        {/* ── Company intro ── */}
        <section className="mb-12 text-center">
          <div className="inline-block bg-[#f8e8ec] dark:bg-gray-800 border border-[#d8b6bd] dark:border-gray-700 rounded-2xl px-8 py-8 max-w-3xl shadow-sm">
            <p className="text-6xl mb-4">💎</p>
            <h2 className="text-[#5c2d36] dark:text-rose-300 text-2xl font-bold mb-4">Our Story</h2>
            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4">
              Founded in 2010, <strong>Jewelry Store</strong> began as a small family workshop in Lahore, Pakistan.
              Driven by a love for fine craftsmanship and a belief that beauty should be accessible, we grew into one of
              Pakistan's most trusted online jewelry destinations.
            </p>
            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              Today, we offer an exquisite collection of rings, necklaces, and bracelets — each piece handcrafted with
              care, certified for quality, and designed to celebrate life's most meaningful moments.
            </p>
          </div>
        </section>

        {/* ── Mission & Vision ── */}
        <section className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-800 border border-[#d8b6bd] dark:border-gray-700 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-200">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-3xl">🎯</span>
              <h3 className="text-[#5c2d36] dark:text-rose-300 font-bold text-lg">Our Mission</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              To provide every customer with exquisite, high-quality jewelry that captures their unique story —
              combining artisan skill, ethically sourced materials, and modern design aesthetics at a price that
              doesn't compromise on elegance.
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 border border-[#d8b6bd] dark:border-gray-700 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-200">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-3xl">🌟</span>
              <h3 className="text-[#5c2d36] dark:text-rose-300 font-bold text-lg">Our Vision</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              To become South Asia's leading online jewelry brand — recognized for innovation, trust, and
              unmatched customer experience. We envision a world where every piece of jewelry tells a story
              worth passing down through generations.
            </p>
          </div>
        </section>

        {/* ── Core Values ── */}
        <section className="mb-12">
          <h2 className="text-center text-[#5c2d36] dark:text-rose-300 text-xl font-bold mb-6">Our Core Values</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {values.map(v => (
              <div
                key={v.title}
                className="bg-white dark:bg-gray-800 border border-[#d8b6bd] dark:border-gray-700 rounded-xl p-5 text-center shadow-sm hover:border-[#8b3a4a] dark:hover:border-rose-500 hover:shadow-md transition-all duration-200"
              >
                <p className="text-3xl mb-2">{v.icon}</p>
                <h4 className="text-[#5c2d36] dark:text-rose-300 font-semibold text-sm mb-1">{v.title}</h4>
                <p className="text-gray-500 dark:text-gray-400 text-xs leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Team Section ── */}
        <section>
          <h2 className="text-center text-[#5c2d36] dark:text-rose-300 text-xl font-bold mb-2">Meet Our Team</h2>
          <p className="text-center text-gray-500 dark:text-gray-400 text-sm mb-8">
            The talented people behind every gleaming piece.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map(member => (
              <div
                key={member.name}
                className="bg-white dark:bg-gray-800 border border-[#d8b6bd] dark:border-gray-700 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center"
              >
                {/* Avatar with gradient */}
                <div className={`w-full h-36 bg-gradient-to-br ${member.color} flex items-center justify-center`}>
                  <span className="text-5xl">{member.emoji}</span>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-[#5c2d36] dark:text-rose-300 text-base">{member.name}</h3>
                  <p className="text-[#c89b3c] text-xs font-semibold uppercase tracking-wide mt-0.5 mb-2">
                    {member.role}
                  </p>
                  <p className="text-gray-500 dark:text-gray-400 text-xs leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Stats Banner ── */}
        <section className="mt-12 bg-gradient-to-r from-[#8b3a4a] to-[#c89b3c] rounded-2xl p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '15+', label: 'Years of Excellence' },
              { value: '10K+', label: 'Happy Customers'    },
              { value: '500+', label: 'Jewelry Designs'    },
              { value: '4.9★', label: 'Average Rating'     },
            ].map(stat => (
              <div key={stat.label}>
                <p className="text-3xl font-bold text-white">{stat.value}</p>
                <p className="text-white/80 text-xs mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

      </main>

      <Footer />
    </div>
  )
}

export default About
