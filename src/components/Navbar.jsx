import {
  FiBarChart2,
  FiBookOpen,
  FiGrid,
  FiHeart,
  FiMenu,
  FiMessageCircle,
  FiSearch,
  FiShoppingCart,
  FiUser,
} from 'react-icons/fi'
import { Link, NavLink } from 'react-router-dom'

function Seal({ small = false }) {
  return (
    <div className={`seal ${small ? 'seal-small' : ''}`} aria-label="Student Center emblem">
      <span className="seal-ring">SSC</span>
      <FiBookOpen aria-hidden="true" />
    </div>
  )
}

function Navbar({ cartCount, search, onSearchChange }) {
  return (
    <>
      <div className="brand-strip">
        <div className="brand-identity">
          <Seal />
          <div className="brand-title">
            <h1>Student Service &amp; Digital Center</h1>
            <p>Your Trusted Student &amp; Digital Partner</p>
          </div>
        </div>
        <div className="platform-pill">
          <div className="platform-features">
            <span><FiBarChart2 /> Advertise Products</span><b />
            <span><FiGrid /> Track Stock</span><b />
            <span><FiHeart /> Monitor Sales</span>
          </div>
          <strong>All in One Platform</strong>
        </div>
      </div>

      <header className="site-nav bg-amber-100">
        <Link to="/" className="nav-brand">
          <Seal small />
          <span>Student Service &amp;<br />Digital Center</span>
        </Link>
        <button className="mobile-menu" aria-label="Open menu"><FiMenu /></button>
        <nav aria-label="Main navigation">
          {['Home', 'Products', 'Services', 'About', 'Contact'].map((item) => (
            <NavLink
              key={item}
              to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
              className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
            >
              {item}
            </NavLink>
          ))}
        </nav>
        <a className="whatsapp" href="mailto:hello@studentcenter.edu"><FiMessageCircle /> WhatsApp</a>
        <label className="search-box">
          <input
            aria-label="Search products"
            placeholder="Search products, services..."
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
          />
          <FiSearch />
        </label>
        <button className="cart-button" aria-label={`Shopping cart with ${cartCount} items`}>
          <FiShoppingCart /><b>{cartCount}</b>
        </button>
        <button className="login-button"><FiUser /> Login</button>
      </header>
    </>
  )
}

export default Navbar
