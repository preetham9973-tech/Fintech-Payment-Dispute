import { useState } from "react";
import {
  FaClock,
  FaSearch,
  FaEye,
  FaExclamationCircle,
  FaFileAlt,
  FaWallet,
  FaFilter,
} from "react-icons/fa";

import "../Styles/Pending-disputes.css";

function PendingDispute() {
  const [search, setSearch] = useState("");
  const [priority, setPriority] = useState("All");

  const [disputes] = useState([
    {
      id: "DSP1001",
      customer: "Rahul Sharma",
      transaction: "TXN5001",
      amount: 2500,
      reason: "UPI Payment Failed",
      date: "28 Nov 2026",
      priority: "High",
    },
    {
      id: "DSP1002",
      customer: "Priya Kumar",
      transaction: "TXN5002",
      amount: 4500,
      reason: "Amount Debited Twice",
      date: "29 Nov 2026",
      priority: "Medium",
    },
    {
      id: "DSP1003",
      customer: "Arjun Reddy",
      transaction: "TXN5003",
      amount: 1200,
      reason: "Money Not Credited",
      date: "29 Nov 2026",
      priority: "High",
    },
    {
      id: "DSP1004",
      customer: "Sneha Patel",
      transaction: "TXN5004",
      amount: 3200,
      reason: "Incorrect Transaction",
      date: "30 Nov 2026",
      priority: "Low",
    },
    {
      id: "DSP1005",
      customer: "Vikram Singh",
      transaction: "TXN5005",
      amount: 5600,
      reason: "Refund Not Received",
      date: "01 Dec 2026",
      priority: "Medium",
    },
    {
      id: "DSP1006",
      customer: "Ananya Rao",
      transaction: "TXN5006",
      amount: 1800,
      reason: "UPI Payment Failed",
      date: "02 Dec 2026",
      priority: "High",
    },
  {
    id: "DSP1007",
    customer: "Rahul Sharma",
    transaction: "TXN5001",
    amount: 2500,
    reason: "UPI Payment Failed",
    date: "28 Nov 2026",
    priority: "High",
  },
  {
    id: "DSP1008",
    customer: "Priya Kumar",
    transaction: "TXN5002",
    amount: 4500,
    reason: "Amount Debited Twice",
    date: "28 Nov 2026",
    priority: "Medium",
  },
  {
    id: "DSP1009",
    customer: "Arjun Reddy",
    transaction: "TXN5003",
    amount: 1200,
    reason: "Money Not Credited",
    date: "28 Nov 2026",
    priority: "High",
  },
  {
    id: "DSP1010",
    customer: "Sneha Patel",
    transaction: "TXN5004",
    amount: 3200,
    reason: "Incorrect Transaction",
    date: "29 Nov 2026",
    priority: "Low",
  },
  {
    id: "DSP1011",
    customer: "Vikram Singh",
    transaction: "TXN5005",
    amount: 5600,
    reason: "Refund Not Received",
    date: "29 Nov 2026",
    priority: "Medium",
  },
  {
    id: "DSP1012",
    customer: "Ananya Rao",
    transaction: "TXN5006",
    amount: 1800,
    reason: "UPI Payment Failed",
    date: "29 Nov 2026",
    priority: "High",
  },
  {
    id: "DSP1013",
    customer: "Karthik Gowda",
    transaction: "TXN5007",
    amount: 7500,
    reason: "Amount Debited Twice",
    date: "29 Nov 2026",
    priority: "High",
  },
  {
    id: "DSP1014",
    customer: "Meera Nair",
    transaction: "TXN5008",
    amount: 950,
    reason: "Money Not Credited",
    date: "30 Nov 2026",
    priority: "Low",
  },
  {
    id: "DSP1015",
    customer: "Aditya Verma",
    transaction: "TXN5009",
    amount: 6200,
    reason: "Refund Not Received",
    date: "30 Nov 2026",
    priority: "Medium",
  },
  {
    id: "DSP1016",
    customer: "Pooja Desai",
    transaction: "TXN5010",
    amount: 3400,
    reason: "Incorrect Transaction",
    date: "30 Nov 2026",
    priority: "High",
  },
  {
    id: "DSP1017",
    customer: "Rohan Mehta",
    transaction: "TXN5011",
    amount: 1500,
    reason: "UPI Payment Failed",
    date: "30 Nov 2026",
    priority: "Medium",
  },
  {
    id: "DSP1018",
    customer: "Divya Shetty",
    transaction: "TXN5012",
    amount: 8900,
    reason: "Amount Debited Twice",
    date: "01 Dec 2026",
    priority: "High",
  },
  {
    id: "DSP1019",
    customer: "Manoj Kumar",
    transaction: "TXN5013",
    amount: 2700,
    reason: "Money Not Credited",
    date: "01 Dec 2026",
    priority: "Low",
  },
  {
    id: "DSP1020",
    customer: "Ishita Kapoor",
    transaction: "TXN5014",
    amount: 4100,
    reason: "Refund Not Received",
    date: "01 Dec 2026",
    priority: "Medium",
  },
  {
    id: "DSP1021",
    customer: "Sanjay Rao",
    transaction: "TXN5015",
    amount: 6800,
    reason: "Incorrect Transaction",
    date: "01 Dec 2026",
    priority: "High",
  },
  {
    id: "DSP1022",
    customer: "Neha Reddy",
    transaction: "TXN5016",
    amount: 2200,
    reason: "UPI Payment Failed",
    date: "01 Dec 2026",
    priority: "Low",
  },
  {
    id: "DSP1023",
    customer: "Abhishek Jain",
    transaction: "TXN5017",
    amount: 5300,
    reason: "Amount Debited Twice",
    date: "01 Dec 2026",
    priority: "Medium",
  },
  {
    id: "DSP1024",
    customer: "Kavya Iyer",
    transaction: "TXN5018",
    amount: 1600,
    reason: "Money Not Credited",
    date: "02 Dec 2026",
    priority: "High",
  },
  {
    id: "DSP1025",
    customer: "Nikhil Bhat",
    transaction: "TXN5019",
    amount: 7200,
    reason: "Refund Not Received",
    date: "02 Dec 2026",
    priority: "Medium",
  },
  {
    id: "DSP1026",
    customer: "Aishwarya Rao",
    transaction: "TXN5020",
    amount: 3900,
    reason: "Incorrect Transaction",
    date: "02 Dec 2026",
    priority: "Low",
  },
  {
    id: "DSP1027",
    customer: "Varun Malhotra",
    transaction: "TXN5021",
    amount: 8400,
    reason: "UPI Payment Failed",
    date: "02 Dec 2026",
    priority: "High",
  },
  {
    id: "DSP1028",
    customer: "Swathi Kumar",
    transaction: "TXN5022",
    amount: 1900,
    reason: "Amount Debited Twice",
    date: "02 Dec 2026",
    priority: "Medium",
  },
  {
    id: "DSP1029",
    customer: "Deepak Shetty",
    transaction: "TXN5023",
    amount: 4600,
    reason: "Money Not Credited",
    date: "02 Dec 2026",
    priority: "High",
  },
  {
    id: "DSP1030",
    customer: "Nandini Patel",
    transaction: "TXN5024",
    amount: 3100,
    reason: "Refund Not Received",
    date: "02 Dec 2026",
    priority: "Low",
  },
  {
    id: "DSP1031",
    customer: "Suresh Gowda",
    transaction: "TXN5025",
    amount: 9800,
    reason: "Incorrect Transaction",
    date: "02 Dec 2026",
    priority: "High",
  },
  {
    id: "DSP1032",
    customer: "Ritika Sharma",
    transaction: "TXN5026",
    amount: 2400,
    reason: "UPI Payment Failed",
    date: "02 Dec 2026",
    priority: "Medium",
  },
  {
    id: "DSP1033",
    customer: "Akash Verma",
    transaction: "TXN5027",
    amount: 5700,
    reason: "Amount Debited Twice",
    date: "02 Dec 2026",
    priority: "High",
  },
  {
    id: "DSP1034",
    customer: "Monica Das",
    transaction: "TXN5028",
    amount: 1300,
    reason: "Money Not Credited",
    date: "02 Dec 2026",
    priority: "Low",
  },
  {
    id: "DSP1035",
    customer: "Harish Reddy",
    transaction: "TXN5029",
    amount: 6600,
    reason: "Refund Not Received",
    date: "02 Dec 2026",
    priority: "Medium",
  },
  {
    id: "DSP1036",
    customer: "Shreya Nair",
    transaction: "TXN5030",
    amount: 2800,
    reason: "Incorrect Transaction",
    date: "02 Dec 2026",
    priority: "High",
  },
  ]);

  const filteredDisputes = disputes.filter((item) => {
    const searchMatch =
      item.customer.toLowerCase().includes(search.toLowerCase()) ||
      item.id.toLowerCase().includes(search.toLowerCase()) ||
      item.transaction.toLowerCase().includes(search.toLowerCase());

    const priorityMatch =
      priority === "All" || item.priority === priority;

    return searchMatch && priorityMatch;
  });

  const totalAmount = disputes.reduce(
    (total, item) => total + item.amount,
    0
  );

  const handleView = (dispute) => {
    alert(
      `Dispute ID: ${dispute.id}\nCustomer: ${dispute.customer}\nReason: ${dispute.reason}\nAmount: ₹${dispute.amount.toLocaleString("en-IN")}`
    );
  };

  return (
    <div className="pending-page">

      {/* Header */}
      <div className="pending-header">
        <div>
          <span className="pending-subtitle">DISPUTE MANAGEMENT</span>
          <h1>Pending Disputes</h1>
          <p>Review and manage customer payment disputes.</p>
        </div>

        <div className="pending-header-icon">
          <FaClock />
        </div>
      </div>

      {/* Overview Banner */}
      <div className="pending-banner">
        <div className="pending-banner-content">
          <div className="pending-banner-icon">
            <FaExclamationCircle />
          </div>

          <div>
            <h2>Disputes Awaiting Review</h2>
            <p>
              You have {disputes.length} disputes waiting for resolution.
            </p>
          </div>
        </div>

        <div className="pending-banner-count">
          <h2>{disputes.length}</h2>
          <span>Pending Cases</span>
        </div>
      </div>

      {/* Statistics */}
      <div className="pending-stats">

        <div className="pending-stat-card">
          <div className="pending-stat-icon purple">
            <FaFileAlt />
          </div>
          <div>
            <p>Total Pending</p>
            <h2>{disputes.length}</h2>
            <span>Awaiting review</span>
          </div>
        </div>

        <div className="pending-stat-card">
          <div className="pending-stat-icon orange">
            <FaWallet />
          </div>
          <div>
            <p>Disputed Amount</p>
            <h2>₹{totalAmount.toLocaleString("en-IN")}</h2>
            <span>Total amount involved</span>
          </div>
        </div>

        <div className="pending-stat-card">
          <div className="pending-stat-icon red">
            <FaExclamationCircle />
          </div>
          <div>
            <p>High Priority</p>
            <h2>
              {disputes.filter((d) => d.priority === "High").length}
            </h2>
            <span>Requires attention</span>
          </div>
        </div>

        <div className="pending-stat-card">
          <div className="pending-stat-icon blue">
            <FaClock />
          </div>
          <div>
            <p>Medium Priority</p>
            <h2>
              {disputes.filter((d) => d.priority === "Medium").length}
            </h2>
            <span>Under observation</span>
          </div>
        </div>

      </div>

      {/* Dispute Table */}
      <div className="pending-table-section">

        <div className="pending-table-heading">
          <div>
            <h2>Pending Dispute Records</h2>
            <p>Track and review all unresolved disputes.</p>
          </div>

          <span className="pending-record-count">
            {filteredDisputes.length} Records
          </span>
        </div>

        {/* Search and Filter */}
        <div className="pending-controls">

          <div className="pending-search">
            <FaSearch />
            <input
              type="text"
              placeholder="Search customer or dispute ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="pending-filter">
            <FaFilter />
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="All">All Priorities</option>
              <option value="High">High Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="Low">Low Priority</option>
            </select>
          </div>

        </div>

        {/* Table */}
        <div className="pending-table-container">
          <table className="pending-table">

            <thead>
              <tr>
                <th>DISPUTE ID</th>
                <th>CUSTOMER</th>
                <th>TRANSACTION</th>
                <th>AMOUNT</th>
                <th>REASON</th>
                <th>PRIORITY</th>
                <th>DATE</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {filteredDisputes.length > 0 ? (
                filteredDisputes.map((item) => (
                  <tr key={item.id}>

                    <td>
                      <span className="pending-id">{item.id}</span>
                    </td>

                    <td>
                      <div className="pending-customer">
                        <div className="customer-avatar">
                          {item.customer.charAt(0)}
                        </div>
                        <span>{item.customer}</span>
                      </div>
                    </td>

                    <td>{item.transaction}</td>

                    <td className="pending-amount">
                      ₹{item.amount.toLocaleString("en-IN")}
                    </td>

                    <td>{item.reason}</td>

                    <td>
                      <span
                        className={`priority-badge ${item.priority.toLowerCase()}`}
                      >
                        {item.priority}
                      </span>
                    </td>

                    <td>{item.date}</td>

                    <td>
                      <button
                        className="pending-view-btn"
                        onClick={() => handleView(item)}
                      >
                        <FaEye /> View
                      </button>
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="pending-no-data">
                    No pending disputes found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

        <div className="pending-table-footer">
          Showing {filteredDisputes.length} of {disputes.length} disputes
        </div>

      </div>

    </div>
  );
}

export default PendingDispute;