import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { StoreContext } from '../../context/StoreContext';
import ProductCard from '../../components/ProductCard';

const Home = () => {
  const { products } = useContext(StoreContext);
  const featured = products.slice(0, 4);
  const trending = products.slice(-4); // Get 4 newest products for trending

  return (
    <div className="page-container home">
      {/* Streamlined Hero */}
      <header className="hero" style={{
        backgroundImage: 'linear-gradient(rgba(255, 245, 248, 0.95), rgba(240, 253, 244, 0.95))',
        padding: '80px 20px',
        background: 'transparent',
        boxShadow: 'none'
      }}>
        <h1 style={{ fontSize: '4rem', textShadow: '0 2px 10px rgba(0,0,0,0.05)', color: 'var(--primary)' }}>Amaranta Florals</h1>
        <Link to="/products" className="btn-primary" style={{ fontSize: '1.2rem', padding: '16px 40px', marginTop: '20px' }}>
          Shop Now
        </Link>
      </header>
      
      {/* Introduction Section */}
      <section className="intro-section">
        <div className="intro-text">
          <h2>Bringing Nature's Finest Blooms To Your Doorstep.</h2>
          <p>
            At Amaranta Florals, we believe that every special moment deserves an equally special arrangement. 
            Our boutique curates only the freshest, most vibrant and sustainable flowers, hand-tied by expert florists with years of experience.
          </p>
          <p>
            Whether it's a grand wedding or a simple gesture of love, we take pride in designing elegant, memorable floral art just for you.
          </p>
          <Link to="/about" className="btn-secondary" style={{ marginTop: '10px', display: 'inline-block' }}>Read Our Story</Link>
        </div>
        <div className="intro-image-wrapper">
          <img src="/boutique.png" alt="Amaranta Florals Boutique" />
        </div>
      </section>

      {/* Featured Section */}
      <section className="featured" style={{ marginTop: '80px' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '40px', color: 'var(--text-main)' }}>Featured Bouquets</h2>
        <div className="product-grid">
          {featured.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Trending Section */}
      <section className="trending-section">
        <div className="trending-header">
          <h2>Trending Designs</h2>
        </div>
        <div className="trending-grid">
          {trending.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </div>
  );
};

export default Home;
