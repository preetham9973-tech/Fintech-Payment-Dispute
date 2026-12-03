import { useState } from "react";
import {
  FaSearch,
  FaDownload,
  FaFilter,
  FaEye,
} from "react-icons/fa";

import "../Styles/Transactions.css";

function Transactions() {

  const [search, setSearch] = useState("");

const transactions = [
  { id: "TXN1001", customer: "Rahul Sharma", email: "rahul@gmail.com", method: "UPI", amount: "₹2,500", date: "01 Dec 2026", status: "Success" },
  { id: "TXN1002", customer: "Priya Kumar", email: "priya@gmail.com", method: "Credit Card", amount: "₹5,000", date: "01 Dec 2026", status: "Pending" },
  { id: "TXN1003", customer: "Arun Kumar", email: "arun@gmail.com", method: "Net Banking", amount: "₹1,200", date: "30 Nov 2026", status: "Failed" },
  { id: "TXN1004", customer: "Sneha Reddy", email: "sneha@gmail.com", method: "UPI", amount: "₹3,500", date: "30 Nov 2026", status: "Success" },
  { id: "TXN1005", customer: "Vikram Singh", email: "vikram@gmail.com", method: "Debit Card", amount: "₹7,800", date: "29 Nov 2026", status: "Success" },
  { id: "TXN1006", customer: "Ananya Rao", email: "ananya@gmail.com", method: "UPI", amount: "₹950", date: "29 Nov 2026", status: "Pending" },
  { id: "TXN1007", customer: "Kiran Patel", email: "kiran@gmail.com", method: "Credit Card", amount: "₹4,200", date: "28 Nov 2026", status: "Success" },
  { id: "TXN1008", customer: "Megha Nair", email: "megha@gmail.com", method: "Net Banking", amount: "₹6,500", date: "28 Nov 2026", status: "Failed" },
  { id: "TXN1009", customer: "Rohit Verma", email: "rohit@gmail.com", method: "UPI", amount: "₹1,800", date: "27 Nov 2026", status: "Success" },
  { id: "TXN1010", customer: "Pooja Shetty", email: "pooja@gmail.com", method: "Debit Card", amount: "₹9,000", date: "27 Nov 2026", status: "Pending" },
  { id: "TXN1011", customer: "Amit Das", email: "amit@gmail.com", method: "UPI", amount: "₹2,100", date: "26 Nov 2026", status: "Success" },
  { id: "TXN1012", customer: "Divya Menon", email: "divya@gmail.com", method: "Credit Card", amount: "₹3,800", date: "26 Nov 2026", status: "Failed" },
  { id: "TXN1013", customer: "Suresh Babu", email: "suresh@gmail.com", method: "Net Banking", amount: "₹5,600", date: "25 Nov 2026", status: "Success" },
  { id: "TXN1014", customer: "Neha Gupta", email: "neha@gmail.com", method: "UPI", amount: "₹750", date: "25 Nov 2026", status: "Pending" },
  { id: "TXN1015", customer: "Manoj Kumar", email: "manoj@gmail.com", method: "Debit Card", amount: "₹8,400", date: "24 Nov 2026", status: "Success" },
  { id: "TXN1016", customer: "Aishwarya Rao", email: "aishwarya@gmail.com", method: "UPI", amount: "₹1,500", date: "24 Nov 2026", status: "Success" },
  { id: "TXN1017", customer: "Vivek Joshi", email: "vivek@gmail.com", method: "Credit Card", amount: "₹6,200", date: "23 Nov 2026", status: "Failed" },
  { id: "TXN1018", customer: "Kavya Reddy", email: "kavya@gmail.com", method: "Net Banking", amount: "₹2,900", date: "23 Nov 2026", status: "Success" },
  { id: "TXN1019", customer: "Nikhil Jain", email: "nikhil@gmail.com", method: "UPI", amount: "₹4,500", date: "22 Nov 2026", status: "Pending" },
  { id: "TXN1020", customer: "Swathi Kumar", email: "swathi@gmail.com", method: "Debit Card", amount: "₹3,200", date: "22 Nov 2026", status: "Success" },
  { id: "TXN1021", customer: "Akash Mishra", email: "akash@gmail.com", method: "UPI", amount: "₹1,100", date: "21 Nov 2026", status: "Failed" },
  { id: "TXN1022", customer: "Deepa Krishnan", email: "deepa@gmail.com", method: "Credit Card", amount: "₹7,500", date: "21 Nov 2026", status: "Success" },
  { id: "TXN1023", customer: "Harish Gowda", email: "harish@gmail.com", method: "Net Banking", amount: "₹2,700", date: "20 Nov 2026", status: "Pending" },
  { id: "TXN1024", customer: "Ritika Sharma", email: "ritika@gmail.com", method: "UPI", amount: "₹5,300", date: "20 Nov 2026", status: "Success" },
  { id: "TXN1025", customer: "Sanjay Rao", email: "sanjay@gmail.com", method: "Debit Card", amount: "₹950", date: "19 Nov 2026", status: "Failed" },
  { id: "TXN1026", customer: "Ishita Patel", email: "ishita@gmail.com", method: "Credit Card", amount: "₹8,900", date: "19 Nov 2026", status: "Success" },
  { id: "TXN1027", customer: "Varun Shetty", email: "varun@gmail.com", method: "UPI", amount: "₹1,650", date: "18 Nov 2026", status: "Pending" },
  { id: "TXN1028", customer: "Nandini Rao", email: "nandini@gmail.com", method: "Net Banking", amount: "₹4,800", date: "18 Nov 2026", status: "Success" },
  { id: "TXN1029", customer: "Prakash Kumar", email: "prakash@gmail.com", method: "Debit Card", amount: "₹3,600", date: "17 Nov 2026", status: "Success" },
  { id: "TXN1030", customer: "Shreya Nair", email: "shreya@gmail.com", method: "UPI", amount: "₹2,250", date: "17 Nov 2026", status: "Failed" },
  { id: "TXN1031", customer: "Aditya Verma", email: "aditya@gmail.com", method: "Credit Card", amount: "₹6,700", date: "16 Nov 2026", status: "Success" },
  { id: "TXN1032", customer: "Monika Das", email: "monika@gmail.com", method: "UPI", amount: "₹1,300", date: "16 Nov 2026", status: "Pending" },
  { id: "TXN1033", customer: "Ramesh Bhat", email: "ramesh@gmail.com", method: "Net Banking", amount: "₹9,500", date: "15 Nov 2026", status: "Success" },
  { id: "TXN1034", customer: "Tanvi Joshi", email: "tanvi@gmail.com", method: "Debit Card", amount: "₹2,800", date: "15 Nov 2026", status: "Failed" },
  { id: "TXN1035", customer: "Siddharth Rao", email: "siddharth@gmail.com", method: "UPI", amount: "₹4,100", date: "14 Nov 2026", status: "Success" },
  { id: "TXN1036", customer: "Lavanya Reddy", email: "lavanya@gmail.com", method: "Credit Card", amount: "₹7,200", date: "14 Nov 2026", status: "Pending" },
  { id: "TXN1037", customer: "Girish Kumar", email: "girish@gmail.com", method: "Net Banking", amount: "₹1,900", date: "13 Nov 2026", status: "Success" },
  { id: "TXN1038", customer: "Sonal Mehta", email: "sonal@gmail.com", method: "UPI", amount: "₹5,750", date: "13 Nov 2026", status: "Failed" },
  { id: "TXN1039", customer: "Abhishek Jain", email: "abhishek@gmail.com", method: "Debit Card", amount: "₹3,300", date: "12 Nov 2026", status: "Success" },
  { id: "TXN1040", customer: "Pallavi Shetty", email: "pallavi@gmail.com", method: "UPI", amount: "₹8,100", date: "12 Nov 2026", status: "Pending" },
];

  const filteredTransactions = transactions.filter((item) =>
    item.customer.toLowerCase().includes(search.toLowerCase()) ||
    item.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="transactions-page">

      <div className="transactions-header">
        <div>
          <h2>Transactions</h2>
          <p>Manage and monitor all payment transactions.</p>
        </div>

        <button className="export-btn">
          <FaDownload /> Export
        </button>
      </div>

      {/* Summary Cards */}

      <div className="transaction-stats">

        <div className="transaction-stat-card">
          <h4>Total Transactions</h4>
          <h2>12,450</h2>
          <span>+12.5% this month</span>
        </div>

        <div className="transaction-stat-card">
          <h4>Successful Payments</h4>
          <h2>10,820</h2>
          <span>+8.2% this month</span>
        </div>

        <div className="transaction-stat-card">
          <h4>Pending Payments</h4>
          <h2>980</h2>
          <span>Awaiting confirmation</span>
        </div>

        <div className="transaction-stat-card">
          <h4>Failed Payments</h4>
          <h2>650</h2>
          <span>Requires attention</span>
        </div>

      </div>

      {/* Transaction Table */}

      <div className="transactions-container">

        <div className="transaction-toolbar">

          <div className="transaction-search">
            <FaSearch />
            <input
              type="text"
              placeholder="Search by customer or transaction ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <button className="filter-btn">
            <FaFilter /> Filter
          </button>

        </div>

        <div className="table-responsive">

          <table className="transactions-table">

            <thead>
              <tr>
                <th>Transaction ID</th>
                <th>Customer</th>
                <th>Payment Method</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {filteredTransactions.map((item) => (

                <tr key={item.id}>

                  <td className="transaction-id">
                    {item.id}
                  </td>

                  <td>
                    <div className="customer-info">
                      <strong>{item.customer}</strong>
                      <small>{item.email}</small>
                    </div>
                  </td>

                  <td>{item.method}</td>

                  <td className="transaction-amount">
                    {item.amount}
                  </td>

                  <td>{item.date}</td>

                  <td>
                    <span className={`status-badge ${item.status.toLowerCase()}`}>
                      {item.status}
                    </span>
                  </td>

                  <td>
                    <button className="view-btn" title="View transaction">
                      <FaEye />
                    </button>
                  </td>

                </tr>

              ))}

              {filteredTransactions.length === 0 && (
                <tr>
                  <td colSpan="7" className="no-transactions">
                    No transactions found.
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default Transactions;