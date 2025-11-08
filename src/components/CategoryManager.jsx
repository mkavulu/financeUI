import { useEffect, useState } from "react";
import api from "../api/axios";

export default function CategoryManager() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ name: "", type: "expense" });
  const [editingId, setEditingId] = useState(null);

  const fetchCategories = async () => {
    const res = await api.get("/categories/");
    setCategories(res.data);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/categories/${editingId}/`, form);
      } else {
        await api.post("/categories/", form);
      }
      setForm({ name: "", type: "expense" });
      setEditingId(null);
      fetchCategories();
    } catch (err) {
      alert("Error saving category");
    }
  };

  const handleEdit = (cat) => {
    setForm({ name: cat.name, type: cat.type });
    setEditingId(cat.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this category?")) {
      await api.delete(`/categories/${id}/`);
      fetchCategories();
    }
  };

  return (
    <div className="container mt-4">
      <h4>Category Management</h4>

      <form onSubmit={handleSubmit} className="border p-3 mb-3 rounded">
        <div className="row">
          <div className="col-md-4">
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Category name"
              className="form-control"
              required
            />
          </div>
          <div className="col-md-3">
            <select
              name="type"
              value={form.type}
              onChange={handleChange}
              className="form-select"
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>
          <div className="col-md-2">
            <button className="btn btn-primary w-100">
              {editingId ? "Update" : "Add"}
            </button>
          </div>
          {editingId && (
            <div className="col-md-2">
              <button
                type="button"
                onClick={() => {
                  setForm({ name: "", type: "expense" });
                  setEditingId(null);
                }}
                className="btn btn-secondary w-100"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </form>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>Name</th><th>Type</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((cat) => (
            <tr key={cat.id}>
              <td>{cat.name}</td>
              <td>{cat.type}</td>
              <td>
                <button onClick={() => handleEdit(cat)} className="btn btn-sm btn-warning me-2">Edit</button>
                <button onClick={() => handleDelete(cat.id)} className="btn btn-sm btn-danger">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
