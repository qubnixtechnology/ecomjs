import Button from '../Button/Button'
import { useMemo, useState } from 'react'

function ProductGrid({ products, onAddToCart, onWishlist, wishlistItems }) {
  const [offset, setOffset] = useState(0)
  const visibleProducts = useMemo(() => {
    if (products.length <= 4) return products

    return [...products.slice(offset), ...products.slice(0, offset)].slice(0, 4)
  }, [offset, products])

  const moveProducts = (direction) => {
    if (products.length <= 4) return
    setOffset((currentOffset) => (currentOffset + direction + products.length) % products.length)
  }

  return (
    <section className="product-grid" id="products">
      <button className="product-arrow product-arrow-left" type="button" onClick={() => moveProducts(-1)} aria-label="Previous products">
        ‹
      </button>
      <button className="product-arrow product-arrow-right" type="button" onClick={() => moveProducts(1)} aria-label="Next products">
        ›
      </button>

      {visibleProducts.map((product) => (
        <article className="product-card" key={product.id}>
          <div className="product-image">
            <img src={product.image} alt={product.name} />
            {product.badge === 'New' && <span>{product.badge}</span>}
            <button
              className={`wishlist-product ${wishlistItems.includes(product.id) ? 'active' : ''}`}
              type="button"
              onClick={() => onWishlist(product.id)}
              aria-label={`Add ${product.name} to wishlist`}
            >
              ♡
            </button>
          </div>
          <div className="product-info">
            <h3>{product.name}</h3>
            <div className="product-meta">
              <span>₹{product.price.toLocaleString('en-IN')}</span>
              <small>{product.rating} ★</small>
            </div>
            <Button onClick={() => onAddToCart(product)}>
              Add to Bag
            </Button>
          </div>
        </article>
      ))}
    </section>
  )
}

export default ProductGrid
