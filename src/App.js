import { useState } from "react";

function App() {

  const [expenses, setExpenses] = useState([
    { name: "Netflix", amount: 499 },
    { name: "Groceries", amount: 2500 }
  ]);

  const [expenseName, setExpenseName] = useState("");
  const [amount, setAmount] = useState("");

  // ADD EXPENSE
  const addExpense = () => {

    if (!expenseName || !amount) {
      alert("Please fill all fields");
      return;
    }

    const newExpense = {
      name: expenseName,
      amount: parseInt(amount)
    };

    setExpenses([...expenses, newExpense]);

    setExpenseName("");
    setAmount("");
  };

  // DELETE EXPENSE
  const deleteExpense = (indexToDelete) => {

    const updatedExpenses = expenses.filter(
      (_, index) => index !== indexToDelete
    );

    setExpenses(updatedExpenses);
  };

  // TOTAL
  const totalExpense = expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  return (

    <div style={styles.page}>

      <div style={styles.container}>

        <h1 style={styles.heading}>
       Expense Analytics Dashboard
        </h1>

        <p style={styles.subheading}>
         Track and manage your expenses efficiently
        </p>

        <div style={styles.inputContainer}>

          <input
            type="text"
            placeholder="Expense Name"
            value={expenseName}
            onChange={(e) => setExpenseName(e.target.value)}
            style={styles.input}
          />

          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            style={styles.input}
          />

          <button
            onClick={addExpense}
            style={styles.addButton}
          >
            Add Expense
          </button>

        </div>

        <div style={styles.totalBox}>

          <h2>Total Expense</h2>

          <h1>₹{totalExpense}</h1>

        </div>

        <div>

          <h2 style={{ marginBottom: "20px" }}>
            Expense History
          </h2>

          {expenses.map((expense, index) => (

            <div
              key={index}
              style={styles.expenseCard}
            >

              <div>

                <h3>{expense.name}</h3>

                <p>₹{expense.amount}</p>

              </div>

              <button
                onClick={() => deleteExpense(index)}
                style={styles.deleteButton}
              >
                Delete
              </button>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

const styles = {

  page: {
    minHeight: "100vh",
    background: "#0f172a",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px"
  },

  container: {
    width: "100%",
    maxWidth: "600px",
    background: "#1e293b",
    padding: "30px",
    borderRadius: "20px",
    color: "white",
    boxShadow: "0px 0px 30px rgba(0,0,0,0.4)"
  },

  heading: {
    textAlign: "center",
    marginBottom: "10px",
    fontSize: "40px"
  },

  subheading: {
    textAlign: "center",
    color: "#94a3b8",
    marginBottom: "30px"
  },

  inputContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    marginBottom: "30px"
  },

  input: {
    padding: "15px",
    borderRadius: "10px",
    border: "none",
    outline: "none",
    fontSize: "16px",
    background: "#334155",
    color: "white"
  },

  addButton: {
    padding: "15px",
    background: "#22c55e",
    border: "none",
    borderRadius: "10px",
    color: "white",
    fontSize: "16px",
    cursor: "pointer",
    fontWeight: "bold"
  },

  totalBox: {
    background: "#334155",
    padding: "20px",
    borderRadius: "15px",
    textAlign: "center",
    marginBottom: "30px"
  },

  expenseCard: {
    background: "#334155",
    padding: "20px",
    borderRadius: "15px",
    marginBottom: "15px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  deleteButton: {
    background: "#ef4444",
    border: "none",
    padding: "10px 15px",
    borderRadius: "10px",
    color: "white",
    cursor: "pointer"
  }
};

export default App;