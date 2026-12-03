import { useState } from "react";
import "../Styles/Disputes.css";

function Disputes() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const disputes = [
    { id: "DSP-2001", customer: "Rahul Sharma", email: "rahul@gmail.com", transaction: "TXN-785501", amount: 2500, method: "UPI", category: "Failed UPI Payment", date: "24 Nov 2026", status: "Pending" },
    { id: "DSP-2002", customer: "Priya Kumar", email: "priya@gmail.com", transaction: "TXN-785502", amount: 1200, method: "Debit Card", category: "Refund Not Received", date: "23 Nov 2026", status: "Resolved" },
    { id: "DSP-2003", customer: "Arun Reddy", email: "arun@gmail.com", transaction: "TXN-785503", amount: 5000, method: "UPI", category: "Money Debited Not Credited", date: "22 Nov 2026", status: "Pending" },
    { id: "DSP-2004", customer: "Sneha Patel", email: "sneha@gmail.com", transaction: "TXN-785504", amount: 3500, method: "Credit Card", category: "Duplicate Payment", date: "21 Nov 2026", status: "Rejected" },
    { id: "DSP-2005", customer: "Vikram Singh", email: "vikram@gmail.com", transaction: "TXN-785505", amount: 800, method: "Net Banking", category: "Incorrect Amount", date: "20 Nov 2026", status: "Resolved" },

    { id: "DSP-2006", customer: "Ananya Rao", email: "ananya@gmail.com", transaction: "TXN-785506", amount: 4200, method: "UPI", category: "Failed UPI Payment", date: "19 Nov 2026", status: "Pending" },
    { id: "DSP-2007", customer: "Karan Mehta", email: "karan@gmail.com", transaction: "TXN-785507", amount: 1750, method: "Debit Card", category: "Unauthorized Transaction", date: "18 Nov 2026", status: "Rejected" },
    { id: "DSP-2008", customer: "Divya Nair", email: "divya@gmail.com", transaction: "TXN-785508", amount: 6000, method: "UPI", category: "Refund Not Received", date: "17 Nov 2026", status: "Resolved" },
    { id: "DSP-2009", customer: "Rohit Verma", email: "rohit@gmail.com", transaction: "TXN-785509", amount: 950, method: "Wallet", category: "Incorrect Amount", date: "16 Nov 2026", status: "Pending" },
    { id: "DSP-2010", customer: "Meera Joshi", email: "meera@gmail.com", transaction: "TXN-785510", amount: 2800, method: "Credit Card", category: "Duplicate Payment", date: "15 Nov 2026", status: "Resolved" },

    { id: "DSP-2011", customer: "Amit Desai", email: "amit@gmail.com", transaction: "TXN-785511", amount: 3200, method: "UPI", category: "Failed UPI Payment", date: "14 Nov 2026", status: "Rejected" },
    { id: "DSP-2012", customer: "Pooja Shah", email: "pooja@gmail.com", transaction: "TXN-785512", amount: 1500, method: "Debit Card", category: "Money Debited Not Credited", date: "13 Nov 2026", status: "Pending" },
    { id: "DSP-2013", customer: "Suresh Kumar", email: "suresh@gmail.com", transaction: "TXN-785513", amount: 7500, method: "Net Banking", category: "Unauthorized Transaction", date: "12 Nov 2026", status: "Resolved" },
    { id: "DSP-2014", customer: "Neha Gupta", email: "neha@gmail.com", transaction: "TXN-785514", amount: 2100, method: "UPI", category: "Refund Not Received", date: "11 Nov 2026", status: "Pending" },
    { id: "DSP-2015", customer: "Manoj Pillai", email: "manoj@gmail.com", transaction: "TXN-785515", amount: 900, method: "Wallet", category: "Incorrect Amount", date: "10 Nov 2026", status: "Rejected" },

    { id: "DSP-2016", customer: "Kavya Shetty", email: "kavya@gmail.com", transaction: "TXN-785516", amount: 4800, method: "UPI", category: "Failed UPI Payment", date: "09 Nov 2026", status: "Resolved" },
    { id: "DSP-2017", customer: "Aditya Rao", email: "aditya@gmail.com", transaction: "TXN-785517", amount: 1100, method: "Credit Card", category: "Duplicate Payment", date: "08 Nov 2026", status: "Pending" },
    { id: "DSP-2018", customer: "Isha Malhotra", email: "isha@gmail.com", transaction: "TXN-785518", amount: 3900, method: "Debit Card", category: "Unauthorized Transaction", date: "07 Nov 2026", status: "Rejected" },
    { id: "DSP-2019", customer: "Nikhil Jain", email: "nikhil@gmail.com", transaction: "TXN-785519", amount: 2600, method: "UPI", category: "Money Debited Not Credited", date: "06 Nov 2026", status: "Resolved" },
    { id: "DSP-2020", customer: "Swati Menon", email: "swati@gmail.com", transaction: "TXN-785520", amount: 5500, method: "Net Banking", category: "Refund Not Received", date: "05 Nov 2026", status: "Pending" },

    { id: "DSP-2021", customer: "Deepak Yadav", email: "deepak@gmail.com", transaction: "TXN-785521", amount: 1800, method: "UPI", category: "Incorrect Amount", date: "04 Nov 2026", status: "Rejected" },
    { id: "DSP-2022", customer: "Aishwarya Das", email: "aishwarya@gmail.com", transaction: "TXN-785522", amount: 6700, method: "Credit Card", category: "Duplicate Payment", date: "03 Nov 2026", status: "Resolved" },
    { id: "DSP-2023", customer: "Ramesh Gowda", email: "ramesh@gmail.com", transaction: "TXN-785523", amount: 2300, method: "UPI", category: "Failed UPI Payment", date: "02 Nov 2026", status: "Pending" },
    { id: "DSP-2024", customer: "Tanya Kapoor", email: "tanya@gmail.com", transaction: "TXN-785524", amount: 950, method: "Wallet", category: "Refund Not Received", date: "01 Nov 2026", status: "Resolved" },
    { id: "DSP-2025", customer: "Harish Babu", email: "harish@gmail.com", transaction: "TXN-785525", amount: 4100, method: "Debit Card", category: "Unauthorized Transaction", date: "31 Oct 2026", status: "Rejected" },

    { id: "DSP-2026", customer: "Nandini Rao", email: "nandini@gmail.com", transaction: "TXN-785526", amount: 1650, method: "UPI", category: "Money Debited Not Credited", date: "30 Oct 2026", status: "Pending" },
    { id: "DSP-2027", customer: "Sanjay Mishra", email: "sanjay@gmail.com", transaction: "TXN-785527", amount: 8000, method: "Net Banking", category: "Duplicate Payment", date: "29 Oct 2026", status: "Resolved" },
    { id: "DSP-2028", customer: "Riya Fernandes", email: "riya@gmail.com", transaction: "TXN-785528", amount: 2750, method: "Credit Card", category: "Incorrect Amount", date: "28 Oct 2026", status: "Pending" },
    { id: "DSP-2029", customer: "Varun Kumar", email: "varun@gmail.com", transaction: "TXN-785529", amount: 3600, method: "UPI", category: "Failed UPI Payment", date: "27 Oct 2026", status: "Rejected" },
    { id: "DSP-2030", customer: "Shreya Iyer", email: "shreya@gmail.com", transaction: "TXN-785530", amount: 1250, method: "Wallet", category: "Refund Not Received", date: "26 Oct 2026", status: "Resolved" },

    { id: "DSP-2031", customer: "Ajay Kumar", email: "ajay@gmail.com", transaction: "TXN-785531", amount: 5200, method: "UPI", category: "Money Debited Not Credited", date: "25 Oct 2026", status: "Pending" },
    { id: "DSP-2032", customer: "Monica Paul", email: "monica@gmail.com", transaction: "TXN-785532", amount: 2400, method: "Debit Card", category: "Duplicate Payment", date: "24 Oct 2026", status: "Rejected" },
    { id: "DSP-2033", customer: "Prakash Hegde", email: "prakash@gmail.com", transaction: "TXN-785533", amount: 900, method: "UPI", category: "Incorrect Amount", date: "23 Oct 2026", status: "Resolved" },
    { id: "DSP-2034", customer: "Simran Kaur", email: "simran@gmail.com", transaction: "TXN-785534", amount: 7200, method: "Credit Card", category: "Unauthorized Transaction", date: "22 Oct 2026", status: "Pending" },
    { id: "DSP-2035", customer: "Mohit Agarwal", email: "mohit@gmail.com", transaction: "TXN-785535", amount: 3300, method: "Net Banking", category: "Failed UPI Payment", date: "21 Oct 2026", status: "Resolved" },
  ];

  const totalAmount = disputes.reduce(
    (total, item) => total + item.amount,
    0
  );

  const pendingCount = disputes.filter(item => item.status === "Pending").length;
  const resolvedCount = disputes.filter(item => item.status === "Resolved").length;
  const rejectedCount = disputes.filter(item => item.status === "Rejected").length;

  const filteredDisputes = disputes.filter((item) => {
    const matchesSearch =
      `${item.id} ${item.customer} ${item.transaction} ${item.category}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="disputes-page">

      {/* HEADER */}
      <div className="disputes-header">
        <div>
          <h1>All Disputes</h1>
          <p>Monitor, review and manage all customer payment disputes.</p>
        </div>

        <div className="disputes-header-icon">📋</div>
      </div>

      {/* STATISTICS */}
      <div className="disputes-stats">

        <div className="dispute-stat-card">
          <div className="dispute-stat-icon blue">📊</div>
          <div>
            <p>Total Disputes</p>
            <h2>{disputes.length}</h2>
            <span>All registered disputes</span>
          </div>
        </div>

        <div className="dispute-stat-card">
          <div className="dispute-stat-icon orange">⏳</div>
          <div>
            <p>Pending Disputes</p>
            <h2>{pendingCount}</h2>
            <span>Waiting for review</span>
          </div>
        </div>

        <div className="dispute-stat-card">
          <div className="dispute-stat-icon green">✓</div>
          <div>
            <p>Resolved Disputes</p>
            <h2>{resolvedCount}</h2>
            <span>Successfully completed</span>
          </div>
        </div>

        <div className="dispute-stat-card">
          <div className="dispute-stat-icon red">✕</div>
          <div>
            <p>Rejected Disputes</p>
            <h2>{rejectedCount}</h2>
            <span>Not approved</span>
          </div>
        </div>

      </div>

      {/* AMOUNT CARD */}
      <div className="dispute-amount-card">
        <div>
          <p>Total Disputed Amount</p>
          <h2>₹{totalAmount.toLocaleString("en-IN")}</h2>
          <span>Combined value of all registered disputes</span>
        </div>

        <div className="amount-icon">₹</div>
      </div>

      {/* TABLE */}
      <div className="disputes-table-container">

        <div className="disputes-table-header">
          <div>
            <h2>Dispute Records</h2>
            <p>View all payment dispute transactions.</p>
          </div>

          <div className="disputes-controls">

            <input
              type="text"
              placeholder="Search disputes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="disputes-search"
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="disputes-filter"
            >
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Resolved">Resolved</option>
              <option value="Rejected">Rejected</option>
            </select>

          </div>
        </div>

        <div className="disputes-table-wrapper">

          <table className="disputes-table">

            <thead>
              <tr>
                <th>Dispute ID</th>
                <th>Customer</th>
                <th>Transaction ID</th>
                <th>Amount</th>
                <th>Payment Method</th>
                <th>Dispute Category</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredDisputes.length > 0 ? (
                filteredDisputes.map((item) => (
                  <tr key={item.id}>

                    <td className="dispute-id">
                      {item.id}
                    </td>

                    <td>
                      <div className="dispute-customer">
                        <div className="dispute-avatar">
                          {item.customer.charAt(0)}
                        </div>

                        <div>
                          <strong>{item.customer}</strong>
                          <small>{item.email}</small>
                        </div>
                      </div>
                    </td>

                    <td>{item.transaction}</td>

                    <td className="dispute-amount">
                      ₹{item.amount.toLocaleString("en-IN")}
                    </td>

                    <td>
                      <span className="payment-method">
                        {item.method}
                      </span>
                    </td>

                    <td>
                      <span className="dispute-category">
                        {item.category}
                      </span>
                    </td>

                    <td>{item.date}</td>

                    <td>
                      <span className={`dispute-status ${item.status.toLowerCase()}`}>
                        <span></span>
                        {item.status}
                      </span>
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="disputes-empty">
                    No disputes found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>

        </div>

        <div className="disputes-footer">
          Showing {filteredDisputes.length} of {disputes.length} disputes
        </div>

      </div>

    </div>
  );
}

export default Disputes;