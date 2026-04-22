import { useContext } from 'react';
import { StoreContext } from '../../context/StoreContext';
import ProductCard from '../../components/ProductCard';

const ProductList = () => {
  const { products } = useContext(StoreContext);

  return (
    <div className="page-container">
      <h2>All Products</h2>
      <div className="product-grid">
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
};

export default ProductList;
