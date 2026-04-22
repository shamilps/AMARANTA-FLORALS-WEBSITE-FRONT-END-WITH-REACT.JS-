import { useContext } from 'react';
import { StoreContext } from '../../context/StoreContext';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { cart, updateQuantity, removeFromCart } = useContext(StoreContext);

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="page-container cart-page">
      <h2 style={{ fontSize: '2.5rem', marginBottom: '30px', color: 'var(--primary)' }}>Your Cart</h2>
      {cart.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 20px', background: 'var(--surface)', borderRadius: 'var(--radius-md)' }}>
          <div style={{ fontSize: '4rem', marginBottom: '20px' }}>🛒</div>
          <p style={{ fontSize: '1.2rem', marginBottom: '20px', color: 'var(--text-light)' }}>Your cart is empty.</p>
          <Link to="/products" className="btn-primary">Browse Shop</Link>
        </div>
      ) : (
        <div className="cart-content">
          <div className="cart-items">
            {cart.map(item => (
              <div key={item.id} className="cart-item">
                 <div style={{
                   width: '80px',
                   height: '80px',
                   borderRadius: 'var(--radius-md)',
                   backgroundImage: `url(${item.image})`,
                   backgroundSize: 'cover',
                   backgroundPosition: 'center',
                   display: 'flex',
                   alignItems: 'center',
                   justifyContent: 'center',
                   marginRight: '15px',
                   background: !item.image ? '#fdf2f8' : '',
                   color: item.image ? 'transparent' : 'inherit'
                 }}>
                   {!item.image && '🌸'}
                 </div>
                 <div className="item-info" style={{ flex: 1 }}>
                   <h4 style={{ fontSize: '1.1rem', marginBottom: '5px' }}>{item.name}</h4>
                   <p style={{ color: 'var(--text-light)', fontWeight: '500' }}>₹{item.price}</p>
                 </div>
                 <div className="item-actions">
                   <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                   <span style={{ fontWeight: '600', width: '20px', textAlign: 'center' }}>{item.quantity}</span>
                   <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                   <button className="remove-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
                 </div>
                 <div className="item-total" style={{ fontWeight: '700', fontSize: '1.1rem', marginLeft: '20px' }}>
                   ₹{item.price * item.quantity}
                 </div>
              </div>
            ))}
          </div>
          <div className="cart-summary">
             <h3>Order Summary</h3>
             <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', fontSize: '1.1rem' }}>
               <span>Subtotal</span>
               <strong>₹{total}</strong>
             </div>
             <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', fontSize: '1.1rem', color: 'var(--success)', borderBottom: '1px solid var(--border)', paddingBottom: '20px' }}>
               <span>Shipping</span>
               <strong>Free</strong>
             </div>
             <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px', fontSize: '1.4rem' }}>
               <span>Total</span>
               <strong style={{ color: 'var(--primary)' }}>₹{total}</strong>
             </div>
             <Link to="/checkout" className="btn-primary" style={{ display: 'block' }}>Proceed to Checkout</Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
