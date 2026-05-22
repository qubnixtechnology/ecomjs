import Button from '../Button/Button'
import { useState } from 'react'

function Header({
  cartCount,
  wishlistCount,
  isWishlistActive,
  currentUser,
  onCartOpen,
  onCategoryChange,
  onHome,
  onLoginOpen,
  onRegisterOpen,
  onLogout,
  onSearch,
  onWishlist,
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleCategoryClick = (category) => {
    onCategoryChange(category)
    setIsMenuOpen(false)
  }

  const handleMenuAction = (action) => {
    action()
    setIsMenuOpen(false)
  }

  return (
    <header className="site-header">
      <div className="shipping-bar">
        <span aria-hidden="true">▱</span>
        <p>Free shipping on orders over ₹3999</p>
      </div>

      <div className="nav-row">
        <button className="brand brand-button" type="button" onClick={onHome} aria-label="Qubnix home">
          <img src="/assets/qubnix-logo.jpeg" alt="Qubnix Technology" />
        </button>

        <button
          className={`hamburger-button ${isMenuOpen ? 'active' : ''}`}
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`mobile-menu-panel ${isMenuOpen ? 'open' : ''}`}>
          <nav className="main-nav" aria-label="Primary navigation">
            <button type="button" onClick={() => handleCategoryClick('Gents')}>Men</button>
            <button type="button" onClick={() => handleCategoryClick('Women')}>Women</button>
            <button type="button" onClick={() => handleCategoryClick('Kids')}>Kids</button>
            <button type="button" onClick={() => handleCategoryClick('All')}>New In</button>
          </nav>

          <div className="mobile-menu-actions">
            {currentUser ? (
              <button type="button" onClick={() => handleMenuAction(onLogout)}>
                Logout {currentUser.name}
              </button>
            ) : (
              <>
                <button type="button" onClick={() => handleMenuAction(onLoginOpen)}>Login</button>
                <button type="button" onClick={() => handleMenuAction(onRegisterOpen)}>Register</button>
              </>
            )}
            <button type="button" onClick={() => handleMenuAction(onSearch)}>Search</button>
            <button type="button" onClick={() => handleMenuAction(onWishlist)}>
              Wishlist {wishlistCount > 0 ? `(${wishlistCount})` : ''}
            </button>
            <button type="button" onClick={() => handleMenuAction(onCartOpen)}>
              Bag ({cartCount})
            </button>
          </div>
        </div>

        <nav className="header-actions" aria-label="Customer actions">
          {currentUser ? (
            <Button variant="text" onClick={onLogout}>
              {currentUser.name}
            </Button>
          ) : (
            <>
              <button className="icon-button account-button" type="button" onClick={onLoginOpen} aria-label="Login">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20 21a8 8 0 0 0-16 0" />
                  <circle cx="12" cy="8" r="4" />
                </svg>
              </button>
              <button className="register-action" type="button" onClick={onRegisterOpen}>
                Register
              </button>
            </>
          )}

          <button className="icon-button" type="button" onClick={onSearch} aria-label="Search">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m16.5 16.5 4 4" />
            </svg>
          </button>

          <button
            className={`icon-button favourite-button ${isWishlistActive ? 'active' : ''}`}
            type="button"
            onClick={onWishlist}
            aria-label="Wishlist"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.8 5.6a5.1 5.1 0 0 0-7.2 0L12 7.2l-1.6-1.6a5.1 5.1 0 0 0-7.2 7.2L12 21l8.8-8.2a5.1 5.1 0 0 0 0-7.2Z" />
            </svg>
            {wishlistCount > 0 && <span className="action-badge">{wishlistCount}</span>}
          </button>

          <button className="icon-button bag-button" type="button" onClick={onCartOpen} aria-label="Shopping bag">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 8h12l-1 13H7L6 8Z" />
              <path d="M9 8a3 3 0 0 1 6 0" />
            </svg>
            <span className="action-badge">{cartCount}</span>
          </button>
        </nav>
      </div>
    </header>
  )
}

export default Header
