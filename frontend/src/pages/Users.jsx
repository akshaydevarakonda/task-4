import { useEffect, useState } from "react";
import API from "../services/api";

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchUsers();
  }, []);
  
  const [selectedUser, setSelectedUser] = useState(null);

  const [editForm, setEditForm] = useState({
  name: "",
  email: "",
  role: "",
});

  const editUser = (user) => {
  setSelectedUser(user);

  setEditForm({
    name: user.name,
    email: user.email,
    role: user.role,
  });
};

  const handleEditChange = (e) => {
  setEditForm({
    ...editForm,
    [e.target.name]: e.target.value,
  });
};

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/users", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUsers(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const updateUser = async () => {
  try {
    const token = localStorage.getItem("token");

    await API.put(
      `/users/${selectedUser._id}`,
      editForm,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    fetchUsers();
    setSelectedUser(null);
  } catch (error) {
    console.log(error);
  }
};
  const deleteUser = async (id) => {
  try {
    const token = localStorage.getItem("token");

    await API.delete(`/users/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    fetchUsers();
  } catch (error) {
    console.log(error);
  }
};

  return (
  <div className="container mt-5">
    <h1 className="mb-4">Users List</h1>

    <div className="card shadow p-4">
      <table className="table table-bordered table-hover">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user._id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>
              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => editUser(user)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteUser(user._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    {selectedUser && (
      <div className="card shadow p-4 mt-4">
        <h2 className="mb-3">Edit User</h2>

        <input
          className="form-control mb-3"
          name="name"
          value={editForm.name}
          onChange={handleEditChange}
        />

        <input
          className="form-control mb-3"
          name="email"
          value={editForm.email}
          onChange={handleEditChange}
        />

        <select
          className="form-select mb-3"
          name="role"
          value={editForm.role}
          onChange={handleEditChange}
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <button className="btn btn-success" onClick={updateUser}>
          Update
        </button>
      </div>
    )}
  </div>
);
}


export default Users;