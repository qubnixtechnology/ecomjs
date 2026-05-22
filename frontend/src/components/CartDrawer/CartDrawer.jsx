import Button from '../Button/Button'

function CartDrawer({ isOpen, items, total, onClose, onCheckout, onQuantityChange, isLoggedIn }) {
  return (
    <aside className={`cart-drawer ${isOpen ? 'open' : ''}`} aria-label="Shopping cart">
      <div className="drawer-header">
        <div>
          <p className="eyebrow">Checkout bag</p>
          <h2>Your cart</h2>
        </div>
        <button type="button" onClick={onClose} aria-label="Close cart">
          ×
        </button>
      </div>

      <div className="cart-items">
        {items.length ? (
          items.map((item) => (
            <article className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div>
                <h3>{item.name}</h3>
                <p>₹{item.price.toLocaleString('en-IN')}</p>
                <div className="quantity-control">
                  <button type="button" onClick={() => onQuantityChange(item.id, -1)}>
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button type="button" onClick={() => onQuantityChange(item.id, 1)}>
                    +
                  </button>
                </div>
              </div>
            </article>
          ))
        ) : (
          <p className="empty-state">Your cart is empty. Add a few styles to start checkout.</p>
        )}
      </div>

      <div className="drawer-footer">
        <div>
          <span>Total</span>
          <strong>₹{total.toLocaleString('en-IN')}</strong>
        </div>
        <Button onClick={onCheckout} disabled={!items.length}>
          {isLoggedIn ? 'Pay securely' : 'Login to pay'}
        </Button>
      </div>
    </aside>
  )
}

export default CartDrawer
