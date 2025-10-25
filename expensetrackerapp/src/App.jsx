import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";

// Landing Page
const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        gap: "40px",
        background: "linear-gradient(to bottom, #f0f4f8, #d9e2ec)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1 style={{ fontSize: "3rem", color: "#333" }}>Expense Tracker</h1>
      <div style={{ display: "flex", gap: "30px", flexWrap: "wrap" }}>
        <button
          onClick={() => navigate("/add")}
          style={{
            padding: "20px 50px",
            fontSize: "1.2rem",
            borderRadius: "12px",
            border: "none",
            cursor: "pointer",
            background: "linear-gradient(45deg, #4CAF50, #81C784)",
            color: "white",
            boxShadow: "0 6px 12px rgba(0,0,0,0.2)",
            transition: "transform 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          Add Expense
        </button>

        <button
          onClick={() => navigate("/view")}
          style={{
            padding: "20px 50px",
            fontSize: "1.2rem",
            borderRadius: "12px",
            border: "none",
            cursor: "pointer",
            background: "linear-gradient(45deg, #2196F3, #64B5F6)",
            color: "white",
            boxShadow: "0 6px 12px rgba(0,0,0,0.2)",
            transition: "transform 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          View Expenses
        </button>
      </div>
    </div>
  );
};

// Add Expense Form
const ExpenseForm = ({ expenses, setExpenses }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ title: "", amount: "", category: "" });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    if (!formData.title || !formData.amount || !formData.category) return;
    setExpenses([...expenses, formData]);
    setFormData({ title: "", amount: "", category: "" });
    navigate("/view"); // Navigate to view page after adding
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        minHeight: "100vh",
        padding: "20px",
        background: "linear-gradient(to bottom, #e3f2fd, #f0f4f8)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h2 style={{ marginBottom: "30px", color: "#333" }}>Add New Expense</h2>
      <div
        style={{
          background: "#fff",
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
          width: "100%",
          maxWidth: "400px",
          display: "flex",
          flexDirection: "column",
          gap: "15px",
        }}
      >
        <input
          name="title"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            fontSize: "1rem",
            outline: "none",
          }}
        />
        <input
          name="amount"
          placeholder="Amount"
          type="number"
          value={formData.amount}
          onChange={handleChange}
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            fontSize: "1rem",
            outline: "none",
          }}
        />
        <input
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            fontSize: "1rem",
            outline: "none",
          }}
        />
        <button
          onClick={handleSubmit}
          style={{
            padding: "12px",
            borderRadius: "10px",
            border: "none",
            background: "linear-gradient(45deg, #4CAF50, #81C784)",
            color: "white",
            fontSize: "1.1rem",
            cursor: "pointer",
            boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
            transition: "transform 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          Add Expense
        </button>
        <button
          onClick={() => navigate("/")}
          style={{
            padding: "10px",
            borderRadius: "10px",
            border: "none",
            background: "#ddd",
            color: "#333",
            fontSize: "1rem",
            cursor: "pointer",
            transition: "transform 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

// View Expenses Page
const ExpenseList = ({ expenses }) => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        padding: "20px",
        minHeight: "100vh",
        background: "linear-gradient(to bottom, #f0f4f8, #e3f2fd)",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "30px", color: "#333" }}>
        Your Expenses
      </h2>
      {expenses.length === 0 ? (
        <p style={{ textAlign: "center", color: "#888" }}>No expenses added yet.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
            gap: "20px",
            maxWidth: "1000px",
            margin: "0 auto",
          }}
        >
          {expenses.map((exp, index) => (
            <div
              key={index}
              style={{
                background: "#fff",
                padding: "20px",
                borderRadius: "15px",
                boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
                transition: "transform 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <h3 style={{ margin: "0 0 10px 0", color: "#4CAF50" }}>{exp.title}</h3>
              <p style={{ margin: "5px 0", color: "#555" }}>
                <strong>Amount:</strong> ₹{exp.amount}
              </p>
              <p style={{ margin: "5px 0", color: "#555" }}>
                <strong>Category:</strong> {exp.category}
              </p>
            </div>
          ))}
        </div>
      )}
      <div style={{ textAlign: "center", marginTop: "30px" }}>
        <button
          onClick={() => navigate("/")}
          style={{
            padding: "12px 24px",
            borderRadius: "10px",
            border: "none",
            background: "#2196F3",
            color: "white",
            fontSize: "1rem",
            cursor: "pointer",
            boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
            transition: "transform 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

// Main App
function App() {
  const [expenses, setExpenses] = useState([]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/add" element={<ExpenseForm expenses={expenses} setExpenses={setExpenses} />} />
        <Route path="/view" element={<ExpenseList expenses={expenses} />} />
      </Routes>
    </Router>
  );
}

export default App;
