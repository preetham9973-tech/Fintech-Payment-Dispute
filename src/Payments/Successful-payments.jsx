import { useState } from "react";
import {
  FaCheckCircle,
  FaDownload,
  FaSearch,
  FaFilter,
  FaWallet,
  FaArrowUp,
  FaArrowDown,
  FaReceipt,
  FaCreditCard,
  FaExchangeAlt
} from "react-icons/fa";

import "../Styles/Successfulpayments.css";

const transactions = [
  { id: "TXN10001", name: "Rahul Sharma", email: "rahul@gmail.com", amount: 2500, method: "UPI", date: "02 Dec 2026", status: "Completed" },
  { id: "TXN10002", name: "Priya Singh", email: "priya@gmail.com", amount: 4500, method: "Credit Card", date: "02 Dec 2026", status: "Completed" },
  { id: "TXN10003", name: "Amit Kumar", email: "amit@gmail.com", amount: 1200, method: "Debit Card", date: "01 Dec 2026", status: "Pending" },
  { id: "TXN10004", name: "Sneha Patel", email: "sneha@gmail.com", amount: 3200, method: "UPI", date: "01 Dec 2026", status: "Completed" },
  { id: "TXN10005", name: "Arjun Reddy", email: "arjun@gmail.com", amount: 5600, method: "Net Banking", date: "01 Dec 2026", status: "Failed" },
  { id: "TXN10006", name: "Kiran Gowda", email: "kiran@gmail.com", amount: 1800, method: "UPI", date: "30 Nov 2026", status: "Completed" },
  { id: "TXN10007", name: "Neha Verma", email: "neha@gmail.com", amount: 2900, method: "Credit Card", date: "30 Nov 2026", status: "Completed" },
  { id: "TXN10008", name: "Vikram Rao", email: "vikram@gmail.com", amount: 7500, method: "UPI", date: "30 Nov 2026", status: "Pending" },
  { id: "TXN10009", name: "Ananya Das", email: "ananya@gmail.com", amount: 2100, method: "Debit Card", date: "29 Nov 2026", status: "Completed" },
  { id: "TXN10010", name: "Rohit Mehta", email: "rohit@gmail.com", amount: 6400, method: "Net Banking", date: "29 Nov 2026", status: "Failed" },
  { id: "TXN10011", name: "Pooja Nair", email: "pooja@gmail.com", amount: 1500, method: "UPI", date: "29 Nov 2026", status: "Completed" },
  { id: "TXN10012", name: "Sanjay Kumar", email: "sanjay@gmail.com", amount: 8900, method: "Credit Card", date: "28 Nov 2026", status: "Completed" },
  { id: "TXN10013", name: "Divya Shetty", email: "divya@gmail.com", amount: 3400, method: "UPI", date: "28 Nov 2026", status: "Pending" },
  { id: "TXN10014", name: "Manoj Bhat", email: "manoj@gmail.com", amount: 2200, method: "Debit Card", date: "28 Nov 2026", status: "Completed" },
  { id: "TXN10015", name: "Aishwarya Rao", email: "aishwarya@gmail.com", amount: 4800, method: "UPI", date: "27 Nov 2026", status: "Completed" },
  { id: "TXN10016", name: "Karthik S", email: "karthik@gmail.com", amount: 1100, method: "Net Banking", date: "27 Nov 2026", status: "Failed" },
  { id: "TXN10017", name: "Meera Joshi", email: "meera@gmail.com", amount: 6700, method: "Credit Card", date: "27 Nov 2026", status: "Completed" },
  { id: "TXN10018", name: "Abhishek Jain", email: "abhishek@gmail.com", amount: 3900, method: "UPI", date: "26 Nov 2026", status: "Completed" },
  { id: "TXN10019", name: "Swathi R", email: "swathi@gmail.com", amount: 2600, method: "Debit Card", date: "26 Nov 2026", status: "Pending" },
  { id: "TXN10020", name: "Nikhil Rao", email: "nikhil@gmail.com", amount: 5200, method: "UPI", date: "26 Nov 2026", status: "Completed" },
  { id: "TXN10021", name: "Deepak Kumar", email: "deepak@gmail.com", amount: 1800, method: "Credit Card", date: "25 Nov 2026", status: "Completed" },
  { id: "TXN10022", name: "Riya Kapoor", email: "riya@gmail.com", amount: 7200, method: "UPI", date: "25 Nov 2026", status: "Failed" },
  { id: "TXN10023", name: "Harish Gowda", email: "harish@gmail.com", amount: 3100, method: "Net Banking", date: "25 Nov 2026", status: "Completed" },
  { id: "TXN10024", name: "Tanya Shah", email: "tanya@gmail.com", amount: 4600, method: "Debit Card", date: "24 Nov 2026", status: "Completed" },
  { id: "TXN10025", name: "Ajay Kumar", email: "ajay@gmail.com", amount: 1300, method: "UPI", date: "24 Nov 2026", status: "Pending" },
  { id: "TXN10026", name: "Shreya N", email: "shreya@gmail.com", amount: 5900, method: "Credit Card", date: "24 Nov 2026", status: "Completed" },
  { id: "TXN10027", name: "Varun Shetty", email: "varun@gmail.com", amount: 2800, method: "UPI", date: "23 Nov 2026", status: "Completed" },
  { id: "TXN10028", name: "Nisha Patel", email: "nisha@gmail.com", amount: 4100, method: "Debit Card", date: "23 Nov 2026", status: "Failed" },
  { id: "TXN10029", name: "Ramesh B", email: "ramesh@gmail.com", amount: 6500, method: "Net Banking", date: "23 Nov 2026", status: "Completed" },
  { id: "TXN10030", name: "Akash Verma", email: "akash@gmail.com", amount: 1700, method: "UPI", date: "22 Nov 2026", status: "Completed" },
  { id: "TXN10031", name: "Lakshmi Rao", email: "lakshmi@gmail.com", amount: 3300, method: "Credit Card", date: "22 Nov 2026", status: "Pending" },
  { id: "TXN10032", name: "Suresh Kumar", email: "suresh@gmail.com", amount: 8000, method: "UPI", date: "22 Nov 2026", status: "Completed" },
  { id: "TXN10033", name: "Anjali Sharma", email: "anjali@gmail.com", amount: 2400, method: "Debit Card", date: "21 Nov 2026", status: "Completed" },
  { id: "TXN10034", name: "Prakash R", email: "prakash@gmail.com", amount: 5100, method: "Net Banking", date: "21 Nov 2026", status: "Failed" },
  { id: "TXN10035", name: "Monika Das", email: "monika@gmail.com", amount: 1900, method: "UPI", date: "21 Nov 2026", status: "Completed" },
  { id: "TXN10036", name: "Siddharth Jain", email: "siddharth@gmail.com", amount: 6800, method: "Credit Card", date: "20 Nov 2026", status: "Completed" },
  { id: "TXN10037", name: "Kavya Nair", email: "kavya@gmail.com", amount: 2700, method: "UPI", date: "20 Nov 2026", status: "Pending" },
  { id: "TXN10038", name: "Girish Rao", email: "girish@gmail.com", amount: 4300, method: "Debit Card", date: "20 Nov 2026", status: "Completed" },
  { id: "TXN10039", name: "Pallavi S", email: "pallavi@gmail.com", amount: 1600, method: "UPI", date: "19 Nov 2026", status: "Completed" },
  { id: "TXN10040", name: "Mohit Agarwal", email: "mohit@gmail.com", amount: 9200, method: "Credit Card", date: "19 Nov 2026", status: "Failed" },
  { id: "TXN10041", name: "Divakar M", email: "divakar@gmail.com", amount: 3500, method: "UPI", date: "19 Nov 2026", status: "Completed" },
  { id: "TXN10042", name: "Sakshi Gupta", email: "sakshi@gmail.com", amount: 6100, method: "Net Banking", date: "18 Nov 2026", status: "Completed" },
  { id: "TXN10043", name: "Naveen Kumar", email: "naveen@gmail.com", amount: 2300, method: "Debit Card", date: "18 Nov 2026", status: "Pending" },
  { id: "TXN10044", name: "Ishita Rao", email: "ishita@gmail.com", amount: 4700, method: "UPI", date: "18 Nov 2026", status: "Completed" },
  { id: "TXN10045", name: "Aditya Singh", email: "aditya@gmail.com", amount: 5500, method: "Credit Card", date: "17 Nov 2026", status: "Completed" }
];

function SuccessfulPayments() {

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch =
      transaction.name.toLowerCase().includes(search.toLowerCase()) ||
      transaction.id.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || transaction.status === filter;

    return matchesSearch && matchesFilter;
  });

  const completed = transactions.filter(t => t.status === "Completed");
  const pending = transactions.filter(t => t.status === "Pending");
  const failed = transactions.filter(t => t.status === "Failed");

  const totalAmount = completed.reduce((sum, t) => sum + t.amount, 0);

  const downloadReceipt = (transaction) => {
    const content = `
PAYFLOW - PAYMENT RECEIPT

Transaction ID: ${transaction.id}
Customer: ${transaction.name}
Amount: ₹${transaction.amount.toLocaleString("en-IN")}
Payment Method: ${transaction.method}
Date: ${transaction.date}
Status: ${transaction.status}

Thank you for using PayFlow.
    `;

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `${transaction.id}-receipt.txt`;
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="payment-page">

      {/* Page Header */}

      <div className="payment-header">
        <div>
          <h1>Payment Overview</h1>
          <p>Monitor and manage all your payment transactions.</p>
        </div>

        <div className="header-badge">
          <FaWallet />
          PayFlow Payments
        </div>
      </div>

      {/* Success Banner */}

      <div className="success-banner">

        <div className="success-banner-content">

          <div className="success-animation">
            <FaCheckCircle />
          </div>

          <div>
            <span className="success-label">PAYMENT SYSTEM STATUS</span>
            <h2>Payment Successful!</h2>
            <p>Your payment management dashboard is up to date.</p>
          </div>

        </div>

        <div className="success-banner-right">
          <span>TRANSACTIONS</span>
          <h2>45</h2>
        </div>

      </div>

      {/* Statistics Cards */}

      <div className="payment-stats">

        <div className="stat-card">
          <div className="stat-icon blue">
            <FaExchangeAlt />
          </div>
          <div>
            <p>Total Transactions</p>
            <h2>45</h2>
            <span>All payment records</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">
            <FaCheckCircle />
          </div>
          <div>
            <p>Completed</p>
            <h2>{completed.length}</h2>
            <span>Successful payments</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange">
            <FaArrowUp />
          </div>
          <div>
            <p>Pending</p>
            <h2>{pending.length}</h2>
            <span>Awaiting confirmation</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon red">
            <FaArrowDown />
          </div>
          <div>
            <p>Failed</p>
            <h2>{failed.length}</h2>
            <span>Unsuccessful payments</span>
          </div>
        </div>

      </div>

      {/* Total Amount */}

      <div className="amount-card">
        <div>
          <p>Total Successful Payment Volume</p>
          <h2>₹{totalAmount.toLocaleString("en-IN")}</h2>
          <span>Based on completed sample transactions</span>
        </div>

        <div className="amount-icon">
          <FaCreditCard />
        </div>
      </div>

      {/* Transaction History */}

      <div className="transaction-section">

        <div className="transaction-header">
          <div>
            <h2>Transaction History</h2>
            <p>View and manage your 45 payment records.</p>
          </div>

          <span className="record-count">
            {filteredTransactions.length} Records
          </span>
        </div>

        {/* Search and Filter */}

        <div className="transaction-controls">

          <div className="search-box">
            <FaSearch />
            <input
              type="text"
              placeholder="Search by customer or transaction ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="filter-box">
            <FaFilter />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All Transactions</option>
              <option value="Completed">Completed</option>
              <option value="Pending">Pending</option>
              <option value="Failed">Failed</option>
            </select>
          </div>

        </div>

        {/* Transactions Table */}

        <div className="table-container">

          <table className="payment-table">

            <thead>
              <tr>
                <th>Transaction ID</th>
                <th>Customer</th>
                <th>Amount</th>
                <th>Payment Method</th>
                <th>Date</th>
                <th>Status</th>
                <th>Receipt</th>
              </tr>
            </thead>

            <tbody>

              {filteredTransactions.length > 0 ? (

                filteredTransactions.map((transaction) => (

                  <tr key={transaction.id}>

                    <td className="transaction-id">
                      {transaction.id}
                    </td>

                    <td>
                      <div className="customer-info">
                        <strong>{transaction.name}</strong>
                        <small>{transaction.email}</small>
                      </div>
                    </td>

                    <td className="amount-column">
                      ₹{transaction.amount.toLocaleString("en-IN")}
                    </td>

                    <td>{transaction.method}</td>

                    <td>{transaction.date}</td>

                    <td>
                      <span className={`status-badge ${transaction.status.toLowerCase()}`}>
                        {transaction.status}
                      </span>
                    </td>

                    <td>
                      <button
                        className="receipt-button"
                        onClick={() => downloadReceipt(transaction)}
                        title="Download receipt"
                      >
                        <FaDownload />
                      </button>
                    </td>

                  </tr>

                ))

              ) : (

                <tr>
                  <td colSpan="7" className="no-data">
                    No transactions found.
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

      {/* Footer */}

      <div className="payment-footer">
        <p>© 2026 PayFlow. All rights reserved.</p>
        <p><FaReceipt /> Secure Payment Management System</p>
      </div>

    </div>
  );
}

export default SuccessfulPayments;