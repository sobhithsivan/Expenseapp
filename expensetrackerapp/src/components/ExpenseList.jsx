import React from "react";

const ExpenseList = ({ expenses = [] }) => {
  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        padding: "20px",
        background: "#f5f5f5",
        minHeight: "100vh",
      }}
    >
      <h2 style={{ textAlign: "center", color: "#333", marginBottom: "20px" }}>
        Expense List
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
                padding: "15px",
                borderRadius: "10px",
                boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                transition: "transform 0.2s",
                cursor: "pointer",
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
    </div>
  );
};

export default ExpenseList;
