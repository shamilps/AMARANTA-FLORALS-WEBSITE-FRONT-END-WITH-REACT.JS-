import { useContext, useState } from 'react';
import { StoreContext } from '../../context/StoreContext';

const Checkout = () => {
  const { cart, clearCart } = useContext(StoreContext);
  const [complete, setComplete] = useState(false);

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleCheckout = (e) => {
    e.preventDefault();
    clearCart();
    setComplete(true);
  };

  if (complete) {
    return (
      <div className="page-container">
        <h2>Thank You for Your Order!</h2>
        <p>Your beautiful flowers will be on their way soon.</p>
      </div>
    );
  }

  return (
    <div className="page-container checkout-page">
      <h2>Checkout</h2>
      <p>Total Amount: <strong>₹{total}</strong></p>
      
      <form onSubmit={handleCheckout} className="checkout-form">
        <div className="form-group">
          <label>Full Name</label>
          <input type="text" required />
        </div>
        <div className="form-group">
          <label>Address</label>
          <textarea required></textarea>
        </div>
        <div className="form-group">
          <label>Card Number</label>
          <input type="text" required />
        </div>
        <button type="submit" className="btn-primary">Pay ₹{total}</button>
      </form>
    </div>
  );
};

export default Checkout;
