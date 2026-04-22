import { useContext } from 'react';
import { StoreContext } from '../../context/StoreContext';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const { products } = useContext(StoreContext);

  return (
    <div className="page-container admin-page">
      <div className="admin-sidebar">
        <h3>Admin Panel</h3>
        <Link to="/admin">Dashboard</Link>
        <Link to="/admin/products">Manage Products</Link>
        <Link to="/admin/users">Manage Users</Link>
      </div>
      <div className="admin-content">
        <h2>Dashboard Overview</h2>
        <div className="stats-grid">
           <div className="stat-card">
              <h3>Total Products</h3>
              <p className="stat-number">{products.length}</p>
           </div>
           <div className="stat-card">
              <h3>Total Users</h3>
              <p className="stat-number">24</p>
           </div>
           <div className="stat-card">
              <h3>Total Orders</h3>
              <p className="stat-number">156</p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
