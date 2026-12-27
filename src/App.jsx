import { useState } from 'react'
import {
  FiAlertTriangle, FiArrowRight, FiBarChart2, FiBookOpen, FiCalendar,
  FiCheckCircle, FiChevronDown, FiCpu, FiGrid, FiHeadphones, FiHeart,
  FiMail, FiMenu, FiMessageCircle, FiMonitor, FiPrinter,
  FiSearch, FiShield, FiShoppingCart, FiTrendingUp, FiUser, FiUsers,
} from 'react-icons/fi'
import { Link, NavLink, Route, Routes } from 'react-router-dom'

const categories = [
  { label: 'Stationery', icon: FiBookOpen },
  { label: 'Printing & Photocopy', icon: FiPrinter },
  { label: 'Computer Accessories', icon: FiCpu },
  { label: 'Student Essentials', icon: FiGrid },
  { label: 'Online Services', icon: FiMonitor },
  { label: 'More Categories', icon: FiHeart },
]

const products = [
  { name: 'Notebook', price: 80, icon: '📒', color: 'peach' },
  { name: 'Pen Set', price: 50, icon: '🖊️', color: 'blue' },
  { name: 'USB Drive', price: 450, icon: '▰', color: 'slate' },
  { name: 'Wireless Mouse', price: 750, icon: '🖱️', color: 'gray' },
  { name: 'Headphones', price: 1850, icon: '🎧', color: 'gray' },
  { name: 'Printer Ink', price: 650, icon: '🧴', color: 'ink' },
]

function Seal({ small = false }) {
  return <div className={`seal ${small ? 'seal-small' : ''}`} aria-label="Student Center emblem">
    <span className="seal-ring">SSC</span><FiBookOpen aria-hidden="true" />
  </div>
}

function Chart() {
  return <div className="chart-wrap">
    <div className="chart-legend"><span><i className="legend-blue" />This Month</span><span><i className="legend-gold" />Last Month</span></div>
    <svg className="chart" viewBox="0 0 460 205" role="img" aria-label="Sales trend rising over four weeks">
      <defs><linearGradient id="salesFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#1481ee" stopOpacity=".2"/><stop offset="1" stopColor="#1481ee" stopOpacity="0"/></linearGradient></defs>
      {[25, 65, 105, 145, 185].map((y) => <line key={y} x1="46" x2="450" y1={y} y2={y} stroke="#dce5f1" />)}
      {[46, 147, 248, 349, 450].map((x) => <line key={x} x1={x} x2={x} y1="25" y2="185" stroke="#edf1f6" />)}
      <text x="5" y="30">100k</text><text x="12" y="70">75k</text><text x="12" y="110">50k</text><text x="12" y="150">25k</text><text x="25" y="190">0k</text>
      <polygon points="46,185 46,135 147,96 248,73 349,48 450,25 450,185" fill="url(#salesFill)" />
      <polyline points="46,135 147,96 248,73 349,48 450,25" fill="none" stroke="#1176e8" strokeWidth="3" />
      <polyline points="46,160 147,138 248,112 349,85 450,59" fill="none" stroke="#ffb400" strokeWidth="3" />
      {[['46','135'],['147','96'],['248','73'],['349','48'],['450','25']].map(([x,y]) => <circle key={x} cx={x} cy={y} r="6" fill="#1176e8" stroke="white" strokeWidth="2"/>)}
      {[['46','160'],['147','138'],['248','112'],['349','85'],['450','59']].map(([x,y]) => <circle key={x} cx={x} cy={y} r="6" fill="#ffb400" stroke="white" strokeWidth="2"/>)}
      <text x="46" y="203" textAnchor="middle">Week 1</text><text x="147" y="203" textAnchor="middle">Week 2</text><text x="248" y="203" textAnchor="middle">Week 3</text><text x="349" y="203" textAnchor="middle">Week 4</text>
    </svg>
  </div>
}

function Dashboard() {
  const [cart, setCart] = useState(0)
  const [search, setSearch] = useState('')
  const shownProducts = products.filter((product) => product.name.toLowerCase().includes(search.toLowerCase()))
  return <>
    <div className="brand-strip">
      <div className="brand-identity"><Seal /><div className="brand-title"><h1>Student Service &amp; Digital Center</h1><p>Your Trusted Student &amp; Digital Partner</p></div></div>
      <div className="platform-pill"><div className="platform-features"><span><FiBarChart2 /> Advertise Products</span><b /> <span><FiGrid /> Track Stock</span><b /> <span><FiHeart /> Monitor Sales</span></div><strong>All in One Platform</strong></div>
    </div>
    <header className="site-nav">
      <Link to="/" className="nav-brand"><Seal small /><span>Student Service &amp;<br/>Digital Center</span></Link>
      <button className="mobile-menu" aria-label="Open menu"><FiMenu /></button>
      <nav aria-label="Main navigation">
        {['Home', 'Products', 'Services', 'About', 'Contact'].map((item) => <NavLink key={item} to={item === 'Home' ? '/' : `/${item.toLowerCase()}`} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>{item}</NavLink>)}
      </nav>
      <a className="whatsapp" href="mailto:hello@studentcenter.edu"><FiMessageCircle /> WhatsApp</a>
      <label className="search-box"><input aria-label="Search products" placeholder="Search products, services..." value={search} onChange={(e) => setSearch(e.target.value)} /><FiSearch /></label>
      <button className="cart-button" aria-label={`Shopping cart with ${cart} items`}><FiShoppingCart /><b>{cart}</b></button>
      <button className="login-button"><FiUser /> Login</button>
    </header>
    <main className="dashboard-grid">
      <section className="main-column">
        <div className="promo-hero">
          <div className="promo-copy"><h2>Your Trusted<br/><em>Student &amp; Digital Partner</em></h2><p>Quality products and reliable digital services in one place.</p><a href="#products" className="gold-button">Explore Products <FiArrowRight /></a></div>
          <div className="promo-art" aria-hidden="true"><div className="plant">🌿</div><div className="desk-book book-one"/><div className="desk-book book-two"/><div className="mug">SSC</div><div className="laptop"><div /></div></div>
          <div className="hero-dots"><i/><i/><i/></div>
        </div>
        <div className="category-grid">{categories.map(({ label, icon: Icon }) => <button className="category-tile" key={label}><Icon /><span>{label}</span></button>)}</div>
        <section className="products-section" id="products"><div className="section-heading"><h2>Our Products</h2><span/><button>View All <FiArrowRight /></button></div>
          <div className="product-grid">{shownProducts.map((product) => <article className="product-card" key={product.name}><div className={`product-visual ${product.color}`}><span>{product.icon}</span></div><div className="product-info"><h3>{product.name}</h3><strong>৳{product.price.toLocaleString('en-BD')}</strong><div className="product-bottom"><span><FiCheckCircle /> In Stock</span><button onClick={() => setCart((count) => count + 1)} aria-label={`Add ${product.name} to cart`}><FiShoppingCart /></button></div></div></article>)}</div>
          {shownProducts.length === 0 && <p className="empty-state">No products match “{search}”.</p>}
        </section>
        <div className="trust-bar"><span><FiShield/><b>Secure &amp;<br/>Reliable</b></span><i/><span><FiHeadphones/><b>Easy<br/>Support</b></span><i/><span><FiTrendingUp/><b>Grow Your<br/>Business</b></span><i/><span><FiUsers/><b>Student<br/>Friendly</b></span></div>
      </section>
      <aside className="overview-card"><div className="overview-heading"><h2><FiBarChart2/> Order Overview</h2><button><FiCalendar/> This Month <FiChevronDown/></button></div>
        <div className="stats-grid"><div className="stat-card stat-orders"><FiMail/><span>Total Orders</span><strong>184</strong></div><div className="stat-card stat-sales"><FiBarChart2/><span>Total Sales</span><strong>৳1,24,500</strong></div><div className="stat-card stat-products"><FiGrid/><span>Total Products</span><strong>128</strong></div><div className="stat-card stat-stock"><FiAlertTriangle/><span>Low Stock</span><strong>06</strong></div></div>
        <div className="sales-card"><div className="sales-heading"><h3><FiBarChart2/> Sales Trend</h3></div><Chart /></div>
        <div className="overview-foot"><span><FiCheckCircle/> Updated just now</span><button>View reports <FiArrowRight/></button></div>
      </aside>
      <footer className="tagline">Smart Business. Brighter Future.<span /></footer>
    </main>
  </>
}

function InfoPage({ title }) {
  return <main className="info-page"><div className="info-card"><FiBookOpen/><h1>{title}</h1><p>Explore student services, digital resources, and support from your campus center.</p><Link to="/" className="gold-button">Back to dashboard <FiArrowRight/></Link></div></main>
}

function App() {
  return <div data-theme="light" className="dashboard-app"><Routes><Route path="/" element={<Dashboard/>}/><Route path="*" element={<InfoPage title="Student services and digital support"/>}/></Routes></div>
}

export default App
