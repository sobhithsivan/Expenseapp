import React from "react";

export default function ExpenseCard({ expense, onEdit, onDelete }) {
  return (
    <div className="expense-card">
      <div>
        <h3>{expense.title}</h3>
        <p>{expense.category}</p>
        <small>{expense.date}</small>
      </div>
      <div className="actions">
        <span className="amount">₹{expense.amount}</span>
        <button onClick={onEdit}>Edit</button>
        <button className="delete" onClick={onDelete}>
          Delete
        </button>
      </div>
    </div>
  );
}
