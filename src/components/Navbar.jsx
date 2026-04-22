import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { StoreContext } from '../context/StoreContext';

const Navbar = () => {
  const { cart } = useContext(StoreContext);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/">🌸 Amaranta Florals</Link>
      </div>
      <div className="nav-links">
        <Link to="/products">Shop</Link>
        <Link to="/cart">
          Cart {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
        </Link>
        <Link to="/admin" className="admin-link">Admin</Link>
      </div>
    </nav>
  );
};

export default Navbar;
