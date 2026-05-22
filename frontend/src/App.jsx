import { useEffect, useMemo, useState } from 'react'
import './css/storefront.css'
import users from './data/user.json'
import products from './data/products.json'
import slides from './data/slides.json'
import Header from './components/Header/Header'
import HeroCarousel from './components/HeroCarousel/HeroCarousel'
import CategoryRail from './components/CategoryRail/CategoryRail'
import ProductGrid from './components/ProductGrid/ProductGrid'
import CatalogPage from './components/CatalogPage/CatalogPage'
import CartDrawer from './components/CartDrawer/CartDrawer'
import LoginModal from './components/LoginModal/LoginModal'
import Footer from './components/Footer/Footer'

const categoryLabels = {
  All: 'All',
  Gents: 'Men',
  Women: 'Women',
  Kids: 'Kids',
}

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [page, setPage] = useState('home')
  const [cartItems, setCartItems] = useState([])
  const [wishlistItems, setWishlistItems] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isLoginOpen, setIsLoginOpen] = useState(false)
  const [authMode, setAuthMode] = useState('login')
  const [customerUsers, setCustomerUsers] = useState(users)
  const [currentUser, setCurrentUser] = useState(null)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [notice, setNotice] = useState('')

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All') return products
    return products.filter((product) => product.category === selectedCategory)
  }, [selectedCategory])

  const cartTotal = useMemo(
    () => cartItems.reduce((total, item) => total + item.price * item.quantity, 0),
    [cartItems],
  )

  useEffect(() => {
    if (!orderPlaced) return

    const timer = setTimeout(() => setOrderPlaced(false), 3800)
    return () => clearTimeout(timer)
  }, [orderPlaced])

  useEffect(() => {
    if (!notice) return

    const timer = setTimeout(() => setNotice(''), 3000)
    return () => clearTimeout(timer)
  }, [notice])

  const goHome = () => {
    setPage('home')
    setSelectedCategory('All')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openCatalog = (category) => {
    setSelectedCategory(category)
    setPage('catalog')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const addToCart = (product) => {
    setCartItems((items) => {
      const existingItem = items.find((item) => item.id === product.id)

      if (existingItem) {
        return items.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        )
      }

      return [...items, { ...product, quantity: 1 }]
    })
    setIsCartOpen(true)
  }

  const toggleWishlist = (productId) => {
    if (!productId) {
      setNotice('Choose a product to add to wishlist')
      return
    }

    setWishlistItems((items) => {
      if (items.includes(productId)) {
        setNotice('Removed from wishlist')
        return items.filter((itemId) => itemId !== productId)
      }

      setNotice('Added to wishlist')
      return [...items, productId]
    })
  }

  const handleSearch = () => {
    setSelectedCategory('All')
    setPage('catalog')
    setNotice('Showing all Qubnix catalogs')
  }

  const handleNewsletter = (email) => {
    setNotice(email ? `Subscribed ${email}` : 'Enter an email to subscribe')
  }

  const updateQuantity = (productId, direction) => {
    setCartItems((items) =>
      items
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: Math.max(0, item.quantity + direction) }
            : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }

  const handleCheckout = () => {
    if (!cartItems.length) return

    if (!currentUser) {
      setIsLoginOpen(true)
      return
    }

    setCartItems([])
    setIsCartOpen(false)
    setOrderPlaced(true)
  }

  const handleLogin = (email, password) => {
    const matchedUser = customerUsers.find(
      (user) => user.email === email.trim().toLowerCase() && user.password === password,
    )

    if (!matchedUser) return false

    setCurrentUser(matchedUser)
    setIsLoginOpen(false)
    return true
  }

  const openAuth = (mode) => {
    setAuthMode(mode)
    setIsLoginOpen(true)
  }

  const handleRegister = (profile) => {
    const normalizedEmail = profile.email.trim().toLowerCase()
    const alreadyExists = customerUsers.some((user) => user.email === normalizedEmail)

    if (alreadyExists) return false

    const newUser = {
      id: Date.now(),
      name: profile.name.trim(),
      email: normalizedEmail,
      password: profile.password,
      phone: profile.phone.trim(),
      address: profile.address.trim(),
      role: 'customer',
    }

    setCustomerUsers((existingUsers) => [...existingUsers, newUser])
    setCurrentUser(newUser)
    setIsLoginOpen(false)
    setNotice('Profile created successfully')
    return true
  }

  return (
    <div className="app-shell">
      <main className="storefront">
        <Header
          cartCount={cartItems.reduce((total, item) => total + item.quantity, 0)}
          wishlistCount={wishlistItems.length}
          isWishlistActive={wishlistItems.length > 0}
          currentUser={currentUser}
          onCartOpen={() => setIsCartOpen(true)}
          onCategoryChange={openCatalog}
          onHome={goHome}
          onLoginOpen={() => openAuth('login')}
          onRegisterOpen={() => openAuth('register')}
          onLogout={() => setCurrentUser(null)}
          onSearch={handleSearch}
          onWishlist={() => setNotice('Tap a product heart to add it to wishlist')}
        />

        {page === 'home' ? (
          <>
            <HeroCarousel slides={slides} onCategoryChange={openCatalog} />

            <section className="feature-strip" aria-label="Shopping benefits">
              <article>
                <span>◎</span>
                <div>
                  <strong>Premium Quality</strong>
                  <small>Finest materials</small>
                </div>
              </article>
              <article>
                <span>↺</span>
                <div>
                  <strong>Easy Returns</strong>
                  <small>Hassle free returns</small>
                </div>
              </article>
              <article>
                <span>▣</span>
                <div>
                  <strong>Fast Delivery</strong>
                  <small>Across India</small>
                </div>
              </article>
              <article>
                <span>▤</span>
                <div>
                  <strong>Secure Payments</strong>
                  <small>100% protected</small>
                </div>
              </article>
            </section>

            <CategoryRail selectedCategory={selectedCategory} onCategoryChange={openCatalog} />

            <section className="premium-catalogs" aria-label="Premium catalog highlights">
              <article className="catalog-wide">
                <img
                  src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80"
                  alt="Premium Qubnix editorial collection"
                />
                <div>
                  <p>Qubnix Select</p>
                  <h2>Premium layered essentials for every wardrobe.</h2>
                  <button type="button" onClick={() => openCatalog('All')}>Explore catalog →</button>
                </div>
              </article>
              <article>
                <img
                  src="https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=900&q=80"
                  alt="Men premium clothing catalog"
                />
                <button type="button" onClick={() => openCatalog('Gents')}>Men's edit →</button>
              </article>
              <article>
                <img
                  src="https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=900&q=80"
                  alt="Women premium clothing catalog"
                />
                <button type="button" onClick={() => openCatalog('Women')}>Women's edit →</button>
              </article>
            </section>

            <section className="section-header">
              <div>
                <h2>Best Sellers</h2>
              </div>
              <button type="button" onClick={() => openCatalog('All')}>
                View all →
              </button>
            </section>

            <ProductGrid
              products={filteredProducts}
              onAddToCart={addToCart}
              onWishlist={toggleWishlist}
              wishlistItems={wishlistItems}
            />
          </>
        ) : (
          <CatalogPage
            category={selectedCategory}
            title={`${categoryLabels[selectedCategory]} Catalog`}
            products={filteredProducts}
            onBackHome={goHome}
            onCategoryChange={openCatalog}
            onAddToCart={addToCart}
            onWishlist={toggleWishlist}
            wishlistItems={wishlistItems}
          />
        )}

        <Footer onNewsletter={handleNewsletter} />
      </main>

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        total={cartTotal}
        onClose={() => setIsCartOpen(false)}
        onCheckout={handleCheckout}
        onQuantityChange={updateQuantity}
        isLoggedIn={Boolean(currentUser)}
      />

      <LoginModal
        isOpen={isLoginOpen}
        mode={authMode}
        onClose={() => setIsLoginOpen(false)}
        onLogin={handleLogin}
        onRegister={handleRegister}
        onModeChange={setAuthMode}
      />

      {orderPlaced && (
        <div className="toast" role="status">
          Order placed for {currentUser?.name}. Payment login flow is ready.
        </div>
      )}

      {notice && (
        <div className="toast" role="status">
          {notice}
        </div>
      )}
    </div>
  )
}

export default App
