import Button from '../Button/Button'

const filters = [
  { label: 'All', value: 'All' },
  { label: 'Men', value: 'Gents' },
  { label: 'Women', value: 'Women' },
  { label: 'Kids', value: 'Kids' },
]

function CatalogPage({
  category,
  title,
  products,
  onBackHome,
  onCategoryChange,
  onAddToCart,
  onWishlist,
  wishlistItems,
}) {
  return (
    <section className="catalog-page">
      <div className="catalog-hero">
        <div>
          <button className="breadcrumb-button" type="button" onClick={onBackHome}>
            Home / {title}
          </button>
          <p>Qubnix premium catalogs</p>
          <h1>{title}</h1>
          <span>{products.length} curated pieces</span>
        </div>
      </div>

      <div className="catalog-toolbar">
        <div className="catalog-tabs" aria-label="Catalog filters">
          {filters.map((filter) => (
            <button
              className={category === filter.value ? 'active' : ''}
              type="button"
              key={filter.value}
              onClick={() => onCategoryChange(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <Button variant="dark" onClick={onBackHome}>Back to landing</Button>
      </div>

      <div className="catalog-grid">
        {products.map((product) => (
          <article className="catalog-card" key={product.id}>
            <button
              className={`wishlist-product ${wishlistItems.includes(product.id) ? 'active' : ''}`}
              type="button"
              onClick={() => onWishlist(product.id)}
              aria-label={`Add ${product.name} to wishlist`}
            >
              ♡
            </button>
            <img src={product.image} alt={product.name} />
            <div>
              <p>{product.category === 'Gents' ? 'Men' : product.category}</p>
              <h2>{product.name}</h2>
              <div>
                <strong>₹{product.price.toLocaleString('en-IN')}</strong>
                <small>{product.rating} ★</small>
              </div>
              <Button onClick={() => onAddToCart(product)}>Add to Bag</Button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default CatalogPage
