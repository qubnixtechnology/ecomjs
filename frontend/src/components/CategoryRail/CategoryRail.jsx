const categoryCards = [
  {
    title: 'Men',
    category: 'Gents',
    image: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'Women',
    category: 'Women',
    image: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'Kids',
    category: 'Kids',
    image: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'New Arrivals',
    category: 'All',
  },
]

function CategoryRail({ selectedCategory, onCategoryChange }) {
  return (
    <section className="category-section" id="collections" aria-label="Product categories">
      <div className="section-header compact">
        <h2>Shop By Category</h2>
        <button type="button" onClick={() => onCategoryChange('All')}>View all →</button>
      </div>

      <div className="category-rail">
        {categoryCards.map((card) => (
          <button
            className={selectedCategory === card.category ? 'active' : ''}
            type="button"
            key={card.title}
            onClick={() => onCategoryChange(card.category)}
          >
            {card.image && <img src={card.image} alt={card.title} />}
            <span>{card.title}</span>
            <small>{card.title === 'New Arrivals' ? 'Shop Now' : 'Explore'} →</small>
          </button>
        ))}
      </div>
    </section>
  )
}

export default CategoryRail
