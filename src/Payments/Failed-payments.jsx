import { useState } from "react";

import {
  FaTimesCircle,
  FaSearch,
  FaFilter,
  FaExclamationTriangle,
  FaWallet,
  FaDownload,
  FaRedo,
  FaCreditCard,
} from "react-icons/fa";

import "../Styles/Failedpayments.css";

const failedTransactions = [
  { id: "FLD10001", name: "Rahul Sharma", email: "rahul@gmail.com", amount: 2500, method: "UPI", date: "02 Dec 2026", reason: "Insufficient Balance" },
  { id: "FLD10002", name: "Priya Singh", email: "priya@gmail.com", amount: 4500, method: "Credit Card", date: "02 Dec 2026", reason: "Card Declined" },
  { id: "FLD10003", name: "Amit Kumar", email: "amit@gmail.com", amount: 1200, method: "Debit Card", date: "01 Dec 2026", reason: "Bank Server Error" },
  { id: "FLD10004", name: "Sneha Patel", email: "sneha@gmail.com", amount: 3200, method: "UPI", date: "01 Dec 2026", reason: "Transaction Timeout" },
  { id: "FLD10005", name: "Arjun Reddy", email: "arjun@gmail.com", amount: 5600, method: "Net Banking", date: "01 Dec 2026", reason: "Payment Gateway Error" },
  { id: "FLD10006", name: "Kiran Gowda", email: "kiran@gmail.com", amount: 1800, method: "UPI", date: "30 Nov 2026", reason: "Insufficient Balance" },
  { id: "FLD10007", name: "Neha Verma", email: "neha@gmail.com", amount: 2900, method: "Credit Card", date: "30 Nov 2026", reason: "Expired Card" },
  { id: "FLD10008", name: "Vikram Rao", email: "vikram@gmail.com", amount: 7500, method: "UPI", date: "30 Nov 2026", reason: "Bank Server Error" },
  { id: "FLD10009", name: "Ananya Das", email: "ananya@gmail.com", amount: 2100, method: "Debit Card", date: "29 Nov 2026", reason: "Incorrect PIN" },
  { id: "FLD10010", name: "Rohit Mehta", email: "rohit@gmail.com", amount: 6400, method: "Net Banking", date: "29 Nov 2026", reason: "Payment Gateway Error" },
  { id: "FLD10011", name: "Pooja Nair", email: "pooja@gmail.com", amount: 1500, method: "UPI", date: "29 Nov 2026", reason: "Transaction Timeout" },
  { id: "FLD10012", name: "Sanjay Kumar", email: "sanjay@gmail.com", amount: 8900, method: "Credit Card", date: "28 Nov 2026", reason: "Card Declined" },
  { id: "FLD10013", name: "Divya Shetty", email: "divya@gmail.com", amount: 3400, method: "UPI", date: "28 Nov 2026", reason: "Insufficient Balance" },
  { id: "FLD10014", name: "Manoj Bhat", email: "manoj@gmail.com", amount: 2200, method: "Debit Card", date: "28 Nov 2026", reason: "Incorrect PIN" },
  { id: "FLD10015", name: "Aishwarya Rao", email: "aishwarya@gmail.com", amount: 4800, method: "UPI", date: "27 Nov 2026", reason: "Bank Server Error" },
  { id: "FLD10016", name: "Karthik S", email: "karthik@gmail.com", amount: 1100, method: "Net Banking", date: "27 Nov 2026", reason: "Transaction Timeout" },
  { id: "FLD10017", name: "Meera Joshi", email: "meera@gmail.com", amount: 6700, method: "Credit Card", date: "27 Nov 2026", reason: "Expired Card" },
  { id: "FLD10018", name: "Abhishek Jain", email: "abhishek@gmail.com", amount: 3900, method: "UPI", date: "26 Nov 2026", reason: "Payment Gateway Error" },
  { id: "FLD10019", name: "Swathi R", email: "swathi@gmail.com", amount: 2600, method: "Debit Card", date: "26 Nov 2026", reason: "Incorrect PIN" },
  { id: "FLD10020", name: "Nikhil Rao", email: "nikhil@gmail.com", amount: 5200, method: "UPI", date: "26 Nov 2026", reason: "Insufficient Balance" },
  { id: "FLD10021", name: "Deepak Kumar", email: "deepak@gmail.com", amount: 1800, method: "Credit Card", date: "25 Nov 2026", reason: "Card Declined" },
  { id: "FLD10022", name: "Riya Kapoor", email: "riya@gmail.com", amount: 7200, method: "UPI", date: "25 Nov 2026", reason: "Bank Server Error" },
  { id: "FLD10023", name: "Harish Gowda", email: "harish@gmail.com", amount: 3100, method: "Net Banking", date: "25 Nov 2026", reason: "Transaction Timeout" },
  { id: "FLD10024", name: "Tanya Shah", email: "tanya@gmail.com", amount: 4600, method: "Debit Card", date: "24 Nov 2026", reason: "Incorrect PIN" },
  { id: "FLD10025", name: "Ajay Kumar", email: "ajay@gmail.com", amount: 1300, method: "UPI", date: "24 Nov 2026", reason: "Insufficient Balance" }
];

function FailedPayments() {

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [retryMessage, setRetryMessage] = useState("");

  const totalAmount = failedTransactions.reduce(
    (sum, transaction) => sum + transaction.amount,
    0
  );

  const filteredTransactions = failedTransactions.filter((transaction) => {

    const matchesSearch =
      transaction.name.toLowerCase().includes(search.toLowerCase()) ||
      transaction.id.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || transaction.reason === filter;

    return matchesSearch && matchesFilter;
  });

  const downloadReport = () => {

    const report = [
      "Transaction ID,Customer,Email,Amount,Method,Date,Failure Reason",
      ...failedTransactions.map(t =>
        `${t.id},${t.name},${t.email},${t.amount},${t.method},${t.date},${t.reason}`
      )
    ].join("\n");

    const blob = new Blob([report], {
      type: "text/csv"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "PayFlow-Failed-Payments.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const handleRetry = (transaction) => {
    setRetryMessage(
      `Retry requested for ${transaction.id}. This is a frontend demo; no actual payment was initiated.`
    );
  };

  return (

    <div className="failed-page">

      {/* Header */}

      <div className="failed-header">

        <div>
          <h1>Failed Payments</h1>
          <p>Monitor failed transactions and identify payment issues.</p>
        </div>

        <div className="failed-header-badge">
          <FaWallet />
          PayFlow Payments
        </div>

      </div>

      {/* Failure Banner */}

      <div className="failed-banner">

        <div className="failed-banner-content">

          <div className="failed-banner-icon">
            <FaTimesCircle />
          </div>

          <div>
            <span>PAYMENT ALERT</span>
            <h2>Failed Transactions Detected</h2>
            <p>Review payment failures and their reasons below.</p>
          </div>

        </div>

        <div className="failed-total">
          <span>TOTAL FAILED</span>
          <h2>25</h2>
        </div>

      </div>

      {/* Statistics */}

      <div className="failed-stats">

        <div className="failed-stat-card">
          <div className="failed-stat-icon red">
            <FaTimesCircle />
          </div>
          <div>
            <p>Failed Transactions</p>
            <h2>25</h2>
            <span>Payment failures</span>
          </div>
        </div>

        <div className="failed-stat-card">
          <div className="failed-stat-icon orange">
            <FaWallet />
          </div>
          <div>
            <p>Failed Amount</p>
            <h2>₹{totalAmount.toLocaleString("en-IN")}</h2>
            <span>Total attempted amount</span>
          </div>
        </div>

        <div className="failed-stat-card">
          <div className="failed-stat-icon blue">
            <FaCreditCard />
          </div>
          <div>
            <p>Payment Methods</p>
            <h2>4</h2>
            <span>UPI, Cards & Banking</span>
          </div>
        </div>

        <div className="failed-stat-card">
          <div className="failed-stat-icon purple">
            <FaExclamationTriangle />
          </div>
          <div>
            <p>Failure Reasons</p>
            <h2>6</h2>
            <span>Different error types</span>
          </div>
        </div>

      </div>

      {/* Failed Amount Card */}

      <div className="failed-amount-card">

        <div>
          <p>Total Failed Payment Volume</p>
          <h2>₹{totalAmount.toLocaleString("en-IN")}</h2>
          <span>Combined amount of all failed sample transactions</span>
        </div>

        <div className="failed-amount-icon">
          <FaExclamationTriangle />
        </div>

      </div>

      {/* Transaction History */}

      <div className="failed-table-section">

        <div className="failed-table-header">

          <div>
            <h2>Failed Transaction History</h2>
            <p>Review all 25 unsuccessful payment records.</p>
          </div>

          <button
            className="download-report-btn"
            onClick={downloadReport}
          >
            <FaDownload />
            Export CSV
          </button>

        </div>

        {/* Search and Filter */}

        <div className="failed-controls">

          <div className="failed-search">

            <FaSearch />

            <input
              type="text"
              placeholder="Search customer or transaction ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

          </div>

          <div className="failed-filter">

            <FaFilter />

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All Failure Reasons</option>
              <option value="Insufficient Balance">Insufficient Balance</option>
              <option value="Card Declined">Card Declined</option>
              <option value="Bank Server Error">Bank Server Error</option>
              <option value="Transaction Timeout">Transaction Timeout</option>
              <option value="Payment Gateway Error">Payment Gateway Error</option>
              <option value="Expired Card">Expired Card</option>
              <option value="Incorrect PIN">Incorrect PIN</option>
            </select>

          </div>

        </div>

        {retryMessage && (
          <div className="retry-message">
            {retryMessage}
            <button onClick={() => setRetryMessage("")}>×</button>
          </div>
        )}

        {/* Table */}

        <div className="failed-table-container">

          <table className="failed-table">

            <thead>
              <tr>
                <th>Transaction ID</th>
                <th>Customer</th>
                <th>Amount</th>
                <th>Payment Method</th>
                <th>Date</th>
                <th>Failure Reason</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {filteredTransactions.length > 0 ? (

                filteredTransactions.map((transaction) => (

                  <tr key={transaction.id}>

                    <td className="failed-id">
                      {transaction.id}
                    </td>

                    <td>
                      <div className="failed-customer">
                        <strong>{transaction.name}</strong>
                        <small>{transaction.email}</small>
                      </div>
                    </td>

                    <td className="failed-amount">
                      ₹{transaction.amount.toLocaleString("en-IN")}
                    </td>

                    <td>{transaction.method}</td>

                    <td>{transaction.date}</td>

                    <td>
                      <span className="reason-badge">
                        {transaction.reason}
                      </span>
                    </td>

                    <td>
                      <span className="failed-status">
                        Failed
                      </span>
                    </td>

                    <td>
                      <button
                        className="retry-button"
                        onClick={() => handleRetry(transaction)}
                        title="Demo retry"
                      >
                        <FaRedo />
                      </button>
                    </td>

                  </tr>

                ))

              ) : (

                <tr>
                  <td colSpan="8" className="failed-no-data">
                    No failed transactions found.
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

        {/* Footer */}

        <div className="failed-table-footer">
          Showing {filteredTransactions.length} of 25 transactions
        </div>

      </div>

      {/* Bottom Footer */}

      <div className="failed-footer">

        <p>© 2026 PayFlow. All rights reserved.</p>

        <p>
          <FaWallet /> Secure Payment Management System
        </p>

      </div>

    </div>

  );
}

export default FailedPayments;