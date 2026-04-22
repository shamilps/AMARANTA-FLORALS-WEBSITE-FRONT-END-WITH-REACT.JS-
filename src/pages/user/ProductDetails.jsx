import { useParams, Link } from 'react-router-dom';
import { useContext } from 'react';
import { StoreContext } from '../../context/StoreContext';

const ProductDetails = () => {
  const { id } = useParams();
  const { products, addToCart } = useContext(StoreContext);
  
  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return <div className="page-container"><h2>Product not found</h2></div>;
  }

  return (
    <div className="page-container product-details">
      <div className="details-card">
         <div className="image-large" style={{
           backgroundImage: `url(${product.image})`,
           backgroundSize: 'cover',
           backgroundPosition: 'center',
           color: product.image ? 'transparent' : 'inherit'
         }}>
           {!product.image && '🌸'}
         </div>
         <div className="info">
           <h2 style={{ color: 'var(--primary)' }}>{product.name}</h2>
           <p className="price" style={{ fontSize: '2.5rem', margin: '20px 0' }}>₹{product.price}</p>
           <p className="desc" style={{ fontSize: '1.2rem', lineHeight: '1.8' }}>{product.description}</p>
           <div style={{ marginTop: '40px' }}>
             <button onClick={() => addToCart(product, 1)} className="btn-primary" style={{ padding: '16px 40px', fontSize: '1.2rem', width: '100%', marginBottom: '20px' }}>
               Add to Cart
             </button>
             <Link to="/products" className="btn-secondary" style={{ display: 'block', textAlign: 'center', padding: '16px' }}>
               ← Back to Shop
             </Link>
           </div>
         </div>
      </div>
    </div>
  );
};

export default ProductDetails;
