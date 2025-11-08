import { useState, useEffect } from "react";
import api from "../api/axios";

export default function TransactionForm({ onAdd }) {
  const [form, setForm] = useState({
    type: "expense",
    category: "",
    amount: "",
    date: new Date().toISOString().slice(0, 10),
    notes: "",
  });

  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);

  // Fetch categories safely
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get("/categories/");
        console.log("Categories API response:", res.data);

        // Ensure categories is always an array
        const data = Array.isArray(res.data)
          ? res.data
          : Array.isArray(res.data.categories)
          ? res.data.categories
          : [];
        setCategories(data);
      } catch (err) {
        console.error("Failed to load categories:", err);
        setCategories([]);
      } finally {
        setLoadingCategories(false);
      }
    };

    fetchCategories();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    let value = e.target.value;
    if (e.target.name === "category") value = Number(value);
    if (e.target.name === "amount") value = parseFloat(value);
    setForm({ ...form, [e.target.name]: value });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/transactions/", form);
      // Reset form
      setForm({
        type: "expense",
        category: "",
        amount: "",
        date: new Date().toISOString().slice(0, 10),
        notes: "",
      });
      onAdd?.();
    } catch (err) {
      console.error("Error saving transaction:", err);
      alert("Error saving transaction");
    }
  };

  // Filter categories safely
  const filteredCategories = Array.isArray(categories)
    ? categories.filter((c) => c.type === form.type)
    : [];

  return (
    <form onSubmit={handleSubmit} className="border p-3 rounded mb-3">
      <div className="row">
        {/* Type */}
        <div className="col-md-2">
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

        {/* Category */}
        <div className="col-md-3">
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="form-select"
            required
            disabled={loadingCategories}
          >
            <option value="">
              {loadingCategories ? "Loading..." : "Select Category"}
            </option>
            {filteredCategories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* Amount */}
        <div className="col-md-2">
          <input
            type="number"
            step="0.01"
            name="amount"
            placeholder="Amount"
            className="form-control"
            value={form.amount}
            onChange={handleChange}
            required
          />
        </div>

        {/* Date */}
        <div className="col-md-3">
          <input
            type="date"
            name="date"
            className="form-control"
            value={form.date}
            onChange={handleChange}
            required
          />
        </div>

        {/* Submit */}
        <div className="col-md-2">
          <button className="btn btn-primary w-100">Add</button>
        </div>
      </div>
    </form>
  );
}
