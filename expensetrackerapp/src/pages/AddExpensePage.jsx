import React from "react";
import ExpenseForm from "../components/ExpenseForm";

const AddExpensePage = () => {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Add New Expense</h2>
      <ExpenseForm />
    </div>
  );
};

export default AddExpensePage;
