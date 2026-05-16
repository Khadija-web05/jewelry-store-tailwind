import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home      from './pages/Home/page'
import Login     from './pages/Login/page'
import Signup    from './pages/Signup/page'
import Dashboard from './pages/Dashboard/page'
import Rings     from './pages/Rings/page'
import Necklaces from './pages/Necklaces/page'
import Bracelets from './pages/Bracelets/page'
import Services  from './pages/Services/page'
import Contact   from './pages/Contact/page'
import Cart      from './pages/Cart/page'
import Reviews   from './pages/Reviews/page'
import Profile   from './pages/Profile/page'
import About     from './pages/About/page'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ── Existing routes (unchanged) ── */}
        <Route path="/"          element={<Home />}      />
        <Route path="/login"     element={<Login />}     />
        <Route path="/register"  element={<Signup />}    />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/rings"     element={<Rings />}     />
        <Route path="/necklaces" element={<Necklaces />} />
        <Route path="/bracelets" element={<Bracelets />} />
        <Route path="/services"  element={<Services />}  />
        <Route path="/contact"   element={<Contact />}   />

        {/* ── New routes (Assignment 4) ── */}
        <Route path="/cart"     element={<Cart />}     />
        <Route path="/reviews"  element={<Reviews />}  />
        <Route path="/profile"  element={<Profile />}  />
        <Route path="/about"    element={<About />}    />
      </Routes>
    </BrowserRouter>
  )
}

export default App