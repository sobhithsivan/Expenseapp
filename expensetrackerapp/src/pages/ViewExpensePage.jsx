import React from "react";
import ExpenseList from "../components/ExpenseList";

const ViewExpensePage = () => {
  return (
    <div style={{ padding: "20px" }}>
      <h2>All Expenses</h2>
      <ExpenseList />
    </div>
  );
};

export default ViewExpensePage;
