import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function ExpenseForm() {
  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    category: ""
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:3001/expenses", formData)
      .then(() => {
        alert("Expense added!");
        setFormData({ title: "", amount: "", category: "" });
      })
      .catch(err => console.error(err));
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>Add Expense</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            name="title"
            placeholder="Title"
            value={formData.title}
            onChange={handleChange}
            style={styles.input}
            required
          />
          <input
            type="number"
            name="amount"
            placeholder="Amount"
            value={formData.amount}
            onChange={handleChange}
            style={styles.input}
            required
          />
          <input
            type="text"
            name="category"
            placeholder="Category"
            value={formData.category}
            onChange={handleChange}
            style={styles.input}
            required
          />
          <button type="submit" style={styles.addButton}>Add Expense</button>
        </form>
        <button 
          style={styles.viewButton} 
          onClick={() => navigate("/expenses-list")}
        >
          View Expenses
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #74ABE2, #5563DE)"
  },
  card: {
    backgroundColor: "#fff",
    padding: "30px 40px",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
    width: "400px",
    textAlign: "center"
  },
  heading: {
    marginBottom: "20px",
    color: "#333"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },
  input: {
    padding: "10px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    outline: "none",
    transition: "0.2s",
  },
  addButton: {
    padding: "12px",
    fontSize: "16px",
    backgroundColor: "#5563DE",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "0.2s"
  },
  viewButton: {
    marginTop: "15px",
    padding: "10px",
    fontSize: "16px",
    backgroundColor: "#74ABE2",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "0.2s"
  }
};

export default ExpenseForm;
