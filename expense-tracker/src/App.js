import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("transactions"));
    if (saved) setTransactions(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (transaction) => {
    setTransactions([transaction, ...transactions]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const amounts = transactions.map((t) => t.amount);

  const total = amounts.reduce((acc, item) => acc + item, 0);

  const income = amounts
    .filter((item) => item > 0)
    .reduce((acc, item) => acc + item, 0);

  const expense = amounts
    .filter((item) => item < 0)
    .reduce((acc, item) => acc + item, 0);

  return (
    <div className="container">
      <h1>💰 Expense Tracker</h1>

      <h2>Balance: ₹{total}</h2>

      <div className="inc-exp">
        <div>
          <h4>Income</h4>
          <p className="money plus">₹{income}</p>
        </div>
        <div>
          <h4>Expense</h4>
          <p className="money minus">₹{Math.abs(expense)}</p>
        </div>
      </div>

      <h3>History</h3>
      <ul className="list">
        {transactions.map((t) => (
          <li key={t.id} className={t.amount < 0 ? "minus" : "plus"}>
            {t.text}
            <span>₹{t.amount}</span>
            <button onClick={() => deleteTransaction(t.id)}>x</button>
          </li>
        ))}
      </ul>

      <h3>Add Transaction</h3>
      <AddTransaction addTransaction={addTransaction} />
    </div>
  );
}

function AddTransaction({ addTransaction }) {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income"); // NEW

  const onSubmit = (e) => {
    e.preventDefault();

    if (text === "" || amount === "") {
      alert("Please fill all fields");
      return;
    }

    let finalAmount = +amount;

    if (type === "expense") {
      finalAmount = -Math.abs(amount);
    }

    const newTransaction = {
      id: Date.now(),
      text,
      amount: finalAmount,
    };

    addTransaction(newTransaction);
    setText("");
    setAmount("");
  };

  return (
    <form onSubmit={onSubmit}>
      <input
        type="text"
        placeholder="Enter description..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter amount..."
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <select onChange={(e) => setType(e.target.value)}>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <button className="btn">Add Transaction</button>
    </form>
  );
}

export default App;
