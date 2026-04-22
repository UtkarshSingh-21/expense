import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../utils/api";

const categories = ["Food", "Travel", "Bills", "Shopping", "Health", "Other"];

const DashboardPage = () => {
  const navigate = useNavigate();
  const [expenses, setExpenses] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    category: "Food",
    date: new Date().toISOString().split("T")[0]
  });
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const fetchExpenses = async () => {
    try {
      const data = await apiRequest("/expenses", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setExpenses(data);
    } catch (requestError) {
      setError(requestError.message);
      if (requestError.message.toLowerCase().includes("authorized")) {
        handleLogout();
      }
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const handleChange = (event) => {
    setFormData((current) => ({
      ...current,
      [event.target.name]: event.target.value
    }));
  };

  const handleAddExpense = async (event) => {
    event.preventDefault();
    setError("");

    try {
      const createdExpense = await apiRequest("/expenses", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          ...formData,
          amount: Number(formData.amount)
        })
      });

      setExpenses((current) => [createdExpense, ...current]);
      setFormData({
        title: "",
        amount: "",
        category: "Food",
        date: new Date().toISOString().split("T")[0]
      });
    } catch (submitError) {
      setError(submitError.message);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const filteredExpenses =
    categoryFilter === "All"
      ? expenses
      : expenses.filter((expense) => expense.category === categoryFilter);

  const totalAmount = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <div className="dashboard-shell">
      <header className="dashboard-header">
        <div>
          <h1>Expense Dashboard</h1>
          <p>Track daily spending, filter categories, and view totals.</p>
        </div>
        <div className="header-actions">
          <span className="welcome-tag">{user.name || "User"}</span>
          <button className="secondary-button" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <main className="dashboard-grid">
        <section className="panel">
          <h2>Add Expense</h2>
          <form onSubmit={handleAddExpense} className="form-grid">
            <input
              type="text"
              name="title"
              placeholder="Expense title"
              value={formData.title}
              onChange={handleChange}
              required
            />
            <input
              type="number"
              step="0.01"
              min="0"
              name="amount"
              placeholder="Amount"
              value={formData.amount}
              onChange={handleChange}
              required
            />
            <select name="category" value={formData.category} onChange={handleChange}>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            <input type="date" name="date" value={formData.date} onChange={handleChange} required />
            <button type="submit">Add Expense</button>
          </form>
          {error ? <p className="error-text">{error}</p> : null}
        </section>

        <section className="panel">
          <div className="panel-top">
            <h2>Your Expenses</h2>
            <select value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)}>
              <option value="All">All Categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="summary-card">
            <span>Total Expense</span>
            <strong>Rs. {totalAmount.toFixed(2)}</strong>
          </div>

          <div className="expense-list">
            {filteredExpenses.length === 0 ? (
              <p className="empty-state">No expenses found.</p>
            ) : (
              filteredExpenses.map((expense) => (
                <article key={expense._id} className="expense-item">
                  <div>
                    <h3>{expense.title}</h3>
                    <p>
                      {expense.category} | {new Date(expense.date).toLocaleDateString()}
                    </p>
                  </div>
                  <strong>Rs. {expense.amount.toFixed(2)}</strong>
                </article>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default DashboardPage;
