import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { StoreContext } from '../context/StoreContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(StoreContext);

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product, 1);
  };

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`}>
        <div className="product-image-placeholder" style={{
          backgroundImage: `url(${product.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          color: product.image ? 'transparent' : 'inherit'
        }}>
          {!product.image && '🌸'}
        </div>
        <div className="product-info">
          <h3>{product.name}</h3>
          <p className="price">₹{product.price}</p>
        </div>
      </Link>
      <button onClick={handleAddToCart} className="add-btn">Add to Cart</button>
    </div>
  );
};


export default ProductCard;
