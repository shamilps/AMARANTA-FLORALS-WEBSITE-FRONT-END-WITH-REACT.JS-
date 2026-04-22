import { Link } from 'react-router-dom';

const ManageUsers = () => {
  const users = [
    { id: 1, name: 'Alice Smith', email: 'alice@example.com', role: 'User' },
    { id: 2, name: 'Bob Johnson', email: 'bob@example.com', role: 'User' },
    { id: 3, name: 'Admin Account', email: 'admin@amaranta.com', role: 'Admin' },
  ];

  return (
    <div className="page-container admin-page">
      <div className="admin-sidebar">
        <h3>Admin Panel</h3>
        <Link to="/admin">Dashboard</Link>
        <Link to="/admin/products">Manage Products</Link>
        <Link to="/admin/users" className="active">Manage Users</Link>
      </div>
      <div className="admin-content">
        <h2>Manage Users</h2>

        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td><span className={`role-badge ${u.role.toLowerCase()}`}>{u.role}</span></td>
                <td>
                  <button className="remove-btn">Disable</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageUsers;
