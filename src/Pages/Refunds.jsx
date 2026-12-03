import { useState } from "react";
import "../Styles/Refunds.css";

const refundData = [
  { id: "REF-1001", disputeId: "DSP-2001", customer: "Rahul Sharma", transaction: "TXN-50101", amount: 2500, date: "2026-11-01", method: "UPI", reason: "Payment Failed", status: "Completed" },
  { id: "REF-1002", disputeId: "DSP-2002", customer: "Priya Reddy", transaction: "TXN-50102", amount: 1800, date: "2026-11-02", method: "Credit Card", reason: "Duplicate Payment", status: "Pending" },
  { id: "REF-1003", disputeId: "DSP-2003", customer: "Amit Kumar", transaction: "TXN-50103", amount: 3200, date: "2026-11-03", method: "Debit Card", reason: "Amount Deducted", status: "Completed" },
  { id: "REF-1004", disputeId: "DSP-2004", customer: "Sneha Patel", transaction: "TXN-50104", amount: 950, date: "2026-11-04", method: "UPI", reason: "Wrong Transaction", status: "Pending" },
  { id: "REF-1005", disputeId: "DSP-2005", customer: "Karan Singh", transaction: "TXN-50105", amount: 4500, date: "2026-11-05", method: "Net Banking", reason: "Payment Not Received", status: "Completed" },
  { id: "REF-1006", disputeId: "DSP-2006", customer: "Neha Verma", transaction: "TXN-50106", amount: 1200, date: "2026-11-06", method: "UPI", reason: "Duplicate Payment", status: "Rejected" },
  { id: "REF-1007", disputeId: "DSP-2007", customer: "Arjun Rao", transaction: "TXN-50107", amount: 2800, date: "2026-11-07", method: "Credit Card", reason: "Payment Failed", status: "Completed" },
  { id: "REF-1008", disputeId: "DSP-2008", customer: "Divya Nair", transaction: "TXN-50108", amount: 1600, date: "2026-11-08", method: "UPI", reason: "Amount Deducted", status: "Pending" },
  { id: "REF-1009", disputeId: "DSP-2009", customer: "Vikram Das", transaction: "TXN-50109", amount: 5200, date: "2026-11-09", method: "Debit Card", reason: "Payment Not Received", status: "Completed" },
  { id: "REF-1010", disputeId: "DSP-2010", customer: "Pooja Mehta", transaction: "TXN-50110", amount: 750, date: "2026-11-10", method: "UPI", reason: "Wrong Transaction", status: "Rejected" },
  { id: "REF-1011", disputeId: "DSP-2011", customer: "Rohit Gupta", transaction: "TXN-50111", amount: 2100, date: "2026-11-11", method: "Net Banking", reason: "Payment Failed", status: "Completed" },
  { id: "REF-1012", disputeId: "DSP-2012", customer: "Ananya Rao", transaction: "TXN-50112", amount: 3400, date: "2026-11-12", method: "Credit Card", reason: "Duplicate Payment", status: "Pending" },
  { id: "REF-1013", disputeId: "DSP-2013", customer: "Manoj Kumar", transaction: "TXN-50113", amount: 1900, date: "2026-11-13", method: "UPI", reason: "Amount Deducted", status: "Completed" },
  { id: "REF-1014", disputeId: "DSP-2014", customer: "Kavya Shetty", transaction: "TXN-50114", amount: 2700, date: "2026-11-14", method: "Debit Card", reason: "Payment Not Received", status: "Rejected" },
  { id: "REF-1015", disputeId: "DSP-2015", customer: "Sanjay Rao", transaction: "TXN-50115", amount: 1100, date: "2026-11-15", method: "UPI", reason: "Payment Failed", status: "Completed" },
  { id: "REF-1016", disputeId: "DSP-2016", customer: "Meera Joshi", transaction: "TXN-50116", amount: 3900, date: "2026-11-16", method: "Credit Card", reason: "Duplicate Payment", status: "Pending" },
  { id: "REF-1017", disputeId: "DSP-2017", customer: "Ajay Reddy", transaction: "TXN-50117", amount: 2300, date: "2026-11-17", method: "Net Banking", reason: "Wrong Transaction", status: "Completed" },
  { id: "REF-1018", disputeId: "DSP-2018", customer: "Isha Kapoor", transaction: "TXN-50118", amount: 850, date: "2026-11-18", method: "UPI", reason: "Amount Deducted", status: "Rejected" },
  { id: "REF-1019", disputeId: "DSP-2019", customer: "Varun Kumar", transaction: "TXN-50119", amount: 4700, date: "2026-11-19", method: "Debit Card", reason: "Payment Not Received", status: "Completed" },
  { id: "REF-1020", disputeId: "DSP-2020", customer: "Nisha Sharma", transaction: "TXN-50120", amount: 1400, date: "2026-11-20", method: "UPI", reason: "Payment Failed", status: "Pending" },
  { id: "REF-1021", disputeId: "DSP-2021", customer: "Akash Patel", transaction: "TXN-50121", amount: 3100, date: "2026-11-21", method: "Credit Card", reason: "Duplicate Payment", status: "Completed" },
  { id: "REF-1022", disputeId: "DSP-2022", customer: "Riya Das", transaction: "TXN-50122", amount: 2200, date: "2026-11-22", method: "UPI", reason: "Wrong Transaction", status: "Pending" },
  { id: "REF-1023", disputeId: "DSP-2023", customer: "Naveen Rao", transaction: "TXN-50123", amount: 1800, date: "2026-11-23", method: "Net Banking", reason: "Amount Deducted", status: "Completed" },
  { id: "REF-1024", disputeId: "DSP-2024", customer: "Swathi Reddy", transaction: "TXN-50124", amount: 2900, date: "2026-11-24", method: "Debit Card", reason: "Payment Failed", status: "Rejected" },
  { id: "REF-1025", disputeId: "DSP-2025", customer: "Deepak Singh", transaction: "TXN-50125", amount: 3600, date: "2026-11-25", method: "UPI", reason: "Payment Not Received", status: "Completed" },
  { id: "REF-1026", disputeId: "DSP-2026", customer: "Asha Nair", transaction: "TXN-50126", amount: 1250, date: "2026-11-26", method: "Credit Card", reason: "Duplicate Payment", status: "Pending" },
  { id: "REF-1027", disputeId: "DSP-2027", customer: "Ramesh Kumar", transaction: "TXN-50127", amount: 2400, date: "2026-11-27", method: "UPI", reason: "Wrong Transaction", status: "Completed" },
  { id: "REF-1028", disputeId: "DSP-2028", customer: "Sonal Mehta", transaction: "TXN-50128", amount: 1750, date: "2026-11-28", method: "Debit Card", reason: "Amount Deducted", status: "Rejected" },
  { id: "REF-1029", disputeId: "DSP-2029", customer: "Harish Gowda", transaction: "TXN-50129", amount: 4100, date: "2026-11-29", method: "Net Banking", reason: "Payment Failed", status: "Completed" },
  { id: "REF-1030", disputeId: "DSP-2030", customer: "Tanya Roy", transaction: "TXN-50130", amount: 1950, date: "2026-11-30", method: "UPI", reason: "Payment Not Received", status: "Pending" },
];

function Refunds() {
  const [refunds, setRefunds] = useState(refundData);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const completedRefunds = refunds.filter(
    (refund) => refund.status === "Completed"
  );

  const pendingRefunds = refunds.filter(
    (refund) => refund.status === "Pending"
  );

  const rejectedRefunds = refunds.filter(
    (refund) => refund.status === "Rejected"
  );

  const totalRefundAmount = completedRefunds.reduce(
    (total, refund) => total + refund.amount,
    0
  );

  const filteredRefunds = refunds.filter((refund) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      refund.id.toLowerCase().includes(searchText) ||
      refund.disputeId.toLowerCase().includes(searchText) ||
      refund.customer.toLowerCase().includes(searchText) ||
      refund.transaction.toLowerCase().includes(searchText);

    const matchesFilter =
      filter === "All" || refund.status === filter;

    return matchesSearch && matchesFilter;
  });

  const updateRefundStatus = (id, newStatus) => {
    setRefunds((previous) =>
      previous.map((refund) =>
        refund.id === id
          ? { ...refund, status: newStatus }
          : refund
      )
    );
  };

  return (
    <div className="refunds-page">

      {/* Header */}
      <div className="refunds-header">
        <div>
          <h1>Refund Management</h1>
          <p>Monitor, review and manage customer refunds.</p>
        </div>

        <div className="refunds-header-badge">
          💳 Payment Refunds
        </div>
      </div>

      {/* Statistics */}
      <div className="refunds-stats">

        <div className="refund-stat-card">
          <div className="refund-icon purple">↩</div>
          <div>
            <p>Total Refund Requests</p>
            <h2>{refunds.length}</h2>
          </div>
        </div>

        <div className="refund-stat-card">
          <div className="refund-icon green">✓</div>
          <div>
            <p>Completed Refunds</p>
            <h2>{completedRefunds.length}</h2>
          </div>
        </div>

        <div className="refund-stat-card">
          <div className="refund-icon orange">◷</div>
          <div>
            <p>Pending Refunds</p>
            <h2>{pendingRefunds.length}</h2>
          </div>
        </div>

        <div className="refund-stat-card">
          <div className="refund-icon red">✕</div>
          <div>
            <p>Rejected Refunds</p>
            <h2>{rejectedRefunds.length}</h2>
          </div>
        </div>

      </div>

      {/* Refund Amount */}
      <div className="refund-amount-card">
        <div>
          <p>Total Completed Refund Amount</p>
          <h2>₹{totalRefundAmount.toLocaleString("en-IN")}</h2>
          <span>Based on completed refund records</span>
        </div>

        <div className="refund-amount-icon">₹</div>
      </div>

      {/* Refund Table */}
      <div className="refunds-table-container">

        <div className="refunds-table-header">
          <div>
            <h2>All Refund Requests</h2>
            <p>Review and manage refund transactions.</p>
          </div>

          <div className="refunds-controls">
            <input
              type="text"
              placeholder="Search refund..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Completed">Completed</option>
              <option value="Pending">Pending</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        <div className="refunds-table-scroll">
          <table className="refunds-table">

            <thead>
              <tr>
                <th>Refund ID</th>
                <th>Customer</th>
                <th>Dispute ID</th>
                <th>Transaction ID</th>
                <th>Amount</th>
                <th>Payment Method</th>
                <th>Reason</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredRefunds.length > 0 ? (
                filteredRefunds.map((refund) => (
                  <tr key={refund.id}>

                    <td className="refund-id">
                      {refund.id}
                    </td>

                    <td>
                      <div className="refund-customer">
                        <div className="refund-avatar">
                          {refund.customer.charAt(0)}
                        </div>
                        <strong>{refund.customer}</strong>
                      </div>
                    </td>

                    <td>{refund.disputeId}</td>

                    <td>{refund.transaction}</td>

                    <td className="refund-money">
                      ₹{refund.amount.toLocaleString("en-IN")}
                    </td>

                    <td>{refund.method}</td>

                    <td>{refund.reason}</td>

                    <td>{refund.date}</td>

                    <td>
                      <span
                        className={`refund-status ${refund.status.toLowerCase()}`}
                      >
                        {refund.status}
                      </span>
                    </td>

                    <td>
                      <select
                        className="refund-action"
                        value={refund.status}
                        onChange={(e) =>
                          updateRefundStatus(refund.id, e.target.value)
                        }
                      >
                        <option value="Completed">Completed</option>
                        <option value="Pending">Pending</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="10" className="no-refunds">
                    No refund records found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

        <div className="refunds-footer">
          Showing {filteredRefunds.length} of {refunds.length} refund records
        </div>

      </div>
    </div>
  );
}

export default Refunds;