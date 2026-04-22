import { useContext, useState } from 'react';
import { StoreContext } from '../../context/StoreContext';
import { Link } from 'react-router-dom';

const ManageProducts = () => {
  const { products, setProducts, addProduct } = useContext(StoreContext);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', price: '', description: '' });
  
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: '', price: '', description: '', image: '' });

  const deleteProduct = (id) => {
    if(window.confirm('Are you sure you want to delete this bouquet?')) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  const startEdit = (p) => {
    setEditingId(p.id);
    setEditForm({ name: p.name, price: p.price, description: p.description });
  };

  const saveEdit = (e, id) => {
    e.preventDefault();
    setProducts(products.map(p => p.id === id ? { ...p, ...editForm, price: Number(editForm.price) } : p));
    setEditingId(null);
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    addProduct({ ...newProduct, price: Number(newProduct.price) });
    setNewProduct({ name: '', price: '', description: '', image: '' });
    setShowAddForm(false);
  };

  return (
    <div className="page-container admin-page">
      <div className="admin-sidebar">
        <h3>Admin Panel</h3>
        <Link to="/admin">Dashboard</Link>
        <Link to="/admin/products" className="active">Manage Products</Link>
        <Link to="/admin/users">Manage Users</Link>
      </div>
      <div className="admin-content">
        <div className="admin-header">
           <h2>Manage Products</h2>
           <button className="btn-primary" onClick={() => setShowAddForm(!showAddForm)}>
             {showAddForm ? 'Cancel' : 'Add New Product'}
           </button>
        </div>

        {showAddForm && (
          <div style={{ background: 'var(--surface)', padding: '20px', borderRadius: 'var(--radius-md)', marginBottom: '30px', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ marginBottom: '15px' }}>Add Product</h3>
            <form onSubmit={handleAddProduct} className="checkout-form" style={{ maxWidth: '100%', padding: 0, boxShadow: 'none', marginTop: 0 }}>
              <div className="form-group">
                <label>Name</label>
                <input required value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Price</label>
                <input type="number" required value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Image URL (optional)</label>
                <input value={newProduct.image} onChange={e => setNewProduct({...newProduct, image: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea required value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})} style={{ minHeight: '60px' }}></textarea>
              </div>
              <button className="btn-success">Save Product</button>
            </form>
          </div>
        )}
        
        <table className="admin-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id}>
                <td>
                  <div style={{ width: '40px', height: '40px', borderRadius: '4px', backgroundImage: `url(${p.image})`, backgroundSize: 'cover', background: !p.image ? '#fdf2f8' : '', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {!p.image && '🌸'}
                  </div>
                </td>
                {editingId === p.id ? (
                  <td colSpan="3">
                    <form onSubmit={(e) => saveEdit(e, p.id)} className="edit-form-inline">
                       <input value={editForm.name} onChange={e => setEditForm({...editForm, name: e.target.value})} required style={{width: '150px'}} />
                       <input type="number" value={editForm.price} onChange={e => setEditForm({...editForm, price: e.target.value})} required style={{width: '80px'}} />
                       <button type="submit" className="btn-success">Save</button>
                       <button type="button" onClick={() => setEditingId(null)} className="btn-secondary">Cancel</button>
                    </form>
                  </td>
                ) : (
                  <>
                    <td>{p.name}</td>
                    <td>₹{p.price}</td>
                    <td className="actions-cell">
                      <button onClick={() => startEdit(p)} className="btn-edit">Edit</button>
                      <button onClick={() => deleteProduct(p.id)} className="remove-btn">Delete</button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageProducts;
