import { useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);

  // CREATE & UPDATE
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) return;

    if (editingId !== null) {
      // UPDATE
      
      const updatedUsers = users.map((user) =>
        user.id === editingId
          ? { ...user, name: name }
          : user
      );

      setUsers(updatedUsers);
      setEditingId(null);
    } else {
      // CREATE
      const newUser = {
        id: Date.now(),
        name: name,
      };

      setUsers([...users, newUser]);
    }

    setName("");
  };

  // DELETE
  const deleteUser = (id) => {
    const filteredUsers = users.filter(
      (user) => user.id !== id
    );

    setUsers(filteredUsers);
  };

  // EDIT
  const editUser = (user) => {
    setName(user.name);
    setEditingId(user.id);
  };

  return (
    <div className="container">
      <h1 className="title">React CRUD App</h1>

      <form className="form"onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button id="btn" type="submit">
          {editingId ? "Update" : "Add"}
        </button>
      </form>

      <ul className="list">
        {users.map((user) => (
          <li key={user.id}>
            {user.name}

            <button id="btn-edit"
              onClick={() => editUser(user)}
            >
              Edit
            </button>

            <button id="btn-delete"
              onClick={() => deleteUser(user.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;