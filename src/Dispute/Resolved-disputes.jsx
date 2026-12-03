import { useState } from "react";

import {
  FaCheckCircle,
  FaExclamationCircle,
  FaSearch,
  FaEye,
  FaFileAlt,
  FaWallet,
  FaDownload,
  FaFilter,
  FaCheckDouble,
} from "react-icons/fa";

import "../Styles/Resolved-disputes.css";

function ResolvedDispute() {
  const [search, setSearch] = useState("");
  const [resolution, setResolution] = useState("All");

  const [disputes] = useState([
    {
      id: "RSD1001",
      customer: "Rahul Sharma",
      transaction: "TXN6001",
      amount: 2500,
      reason: "UPI Payment Failed",
      resolution: "Refunded",
      date: "20 Nov 2026",
    },
    {
      id: "RSD1002",
      customer: "Priya Kumar",
      transaction: "TXN6002",
      amount: 4500,
      reason: "Amount Debited Twice",
      resolution: "Refunded",
      date: "20 Nov 2026",
    },
    {
      id: "RSD1003",
      customer: "Arjun Reddy",
      transaction: "TXN6003",
      amount: 1200,
      reason: "Money Not Credited",
      resolution: "Credited",
      date: "21 Nov 2026",
    },
    {
      id: "RSD1004",
      customer: "Sneha Patel",
      transaction: "TXN6004",
      amount: 3200,
      reason: "Incorrect Transaction",
      resolution: "Rejected",
      date: "21 Nov 2026",
    },
    {
      id: "RSD1005",
      customer: "Vikram Singh",
      transaction: "TXN6005",
      amount: 5600,
      reason: "Refund Not Received",
      resolution: "Refunded",
      date: "21 Nov 2026",
    },
    {
      id: "RSD1006",
      customer: "Ananya Rao",
      transaction: "TXN6006",
      amount: 1800,
      reason: "UPI Payment Failed",
      resolution: "Credited",
      date: "22 Nov 2026",
    },
    {
      id: "RSD1007",
      customer: "Karthik Gowda",
      transaction: "TXN6007",
      amount: 7500,
      reason: "Amount Debited Twice",
      resolution: "Refunded",
      date: "22 Nov 2026",
    },
    {
      id: "RSD1008",
      customer: "Meera Nair",
      transaction: "TXN6008",
      amount: 950,
      reason: "Money Not Credited",
      resolution: "Credited",
      date: "22 Nov 2026",
    },
    {
      id: "RSD1009",
      customer: "Aditya Verma",
      transaction: "TXN6009",
      amount: 6200,
      reason: "Refund Not Received",
      resolution: "Refunded",
      date: "23 Nov 2026",
    },
    {
      id: "RSD1010",
      customer: "Pooja Desai",
      transaction: "TXN6010",
      amount: 3400,
      reason: "Incorrect Transaction",
      resolution: "Rejected",
      date: "23 Nov 2026",
    },
    {
      id: "RSD1011",
      customer: "Rohan Mehta",
      transaction: "TXN6011",
      amount: 1500,
      reason: "UPI Payment Failed",
      resolution: "Refunded",
      date: "23 Nov 2026",
    },
    {
      id: "RSD1012",
      customer: "Divya Shetty",
      transaction: "TXN6012",
      amount: 8900,
      reason: "Amount Debited Twice",
      resolution: "Refunded",
      date: "24 Nov 2026",
    },
    {
      id: "RSD1013",
      customer: "Manoj Kumar",
      transaction: "TXN6013",
      amount: 2700,
      reason: "Money Not Credited",
      resolution: "Credited",
      date: "24 Nov 2026",
    },
    {
      id: "RSD1014",
      customer: "Ishita Kapoor",
      transaction: "TXN6014",
      amount: 4100,
      reason: "Refund Not Received",
      resolution: "Refunded",
      date: "24 Nov 2026",
    },
    {
      id: "RSD1015",
      customer: "Sanjay Rao",
      transaction: "TXN6015",
      amount: 6800,
      reason: "Incorrect Transaction",
      resolution: "Rejected",
      date: "25 Nov 2026",
    },
    {
      id: "RSD1016",
      customer: "Neha Reddy",
      transaction: "TXN6016",
      amount: 2200,
      reason: "UPI Payment Failed",
      resolution: "Credited",
      date: "25 Nov 2026",
    },
    {
      id: "RSD1017",
      customer: "Abhishek Jain",
      transaction: "TXN6017",
      amount: 5300,
      reason: "Amount Debited Twice",
      resolution: "Refunded",
      date: "25 Nov 2026",
    },
    {
      id: "RSD1018",
      customer: "Kavya Iyer",
      transaction: "TXN6018",
      amount: 1600,
      reason: "Money Not Credited",
      resolution: "Credited",
      date: "26 Nov 2026",
    },
    {
      id: "RSD1019",
      customer: "Nikhil Bhat",
      transaction: "TXN6019",
      amount: 7200,
      reason: "Refund Not Received",
      resolution: "Refunded",
      date: "26 Nov 2026",
    },
    {
      id: "RSD1020",
      customer: "Aishwarya Rao",
      transaction: "TXN6020",
      amount: 3900,
      reason: "Incorrect Transaction",
      resolution: "Rejected",
      date: "26 Nov 2026",
    },
    {
      id: "RSD1021",
      customer: "Varun Malhotra",
      transaction: "TXN6021",
      amount: 8400,
      reason: "UPI Payment Failed",
      resolution: "Refunded",
      date: "27 Nov 2026",
    },
    {
      id: "RSD1022",
      customer: "Swathi Kumar",
      transaction: "TXN6022",
      amount: 1900,
      reason: "Amount Debited Twice",
      resolution: "Credited",
      date: "27 Nov 2026",
    },
    {
      id: "RSD1023",
      customer: "Deepak Shetty",
      transaction: "TXN6023",
      amount: 4600,
      reason: "Money Not Credited",
      resolution: "Refunded",
      date: "27 Nov 2026",
    },
    {
      id: "RSD1024",
      customer: "Nandini Patel",
      transaction: "TXN6024",
      amount: 3100,
      reason: "Refund Not Received",
      resolution: "Rejected",
      date: "28 Nov 2026",
    },
    {
      id: "RSD1025",
      customer: "Suresh Gowda",
      transaction: "TXN6025",
      amount: 9800,
      reason: "Incorrect Transaction",
      resolution: "Refunded",
      date: "28 Nov 2026",
    },
    {
      id: "RSD1026",
      customer: "Ritika Sharma",
      transaction: "TXN6026",
      amount: 2400,
      reason: "UPI Payment Failed",
      resolution: "Credited",
      date: "28 Nov 2026",
    },
    {
      id: "RSD1027",
      customer: "Akash Verma",
      transaction: "TXN6027",
      amount: 5700,
      reason: "Amount Debited Twice",
      resolution: "Refunded",
      date: "29 Nov 2026",
    },
    {
      id: "RSD1028",
      customer: "Monica Das",
      transaction: "TXN6028",
      amount: 1300,
      reason: "Money Not Credited",
      resolution: "Credited",
      date: "29 Nov 2026",
    },
    {
      id: "RSD1029",
      customer: "Harish Reddy",
      transaction: "TXN6029",
      amount: 6600,
      reason: "Refund Not Received",
      resolution: "Refunded",
      date: "30 Nov 2026",
    },
    {
      id: "RSD1030",
      customer: "Shreya Nair",
      transaction: "TXN6030",
      amount: 2800,
      reason: "Incorrect Transaction",
      resolution: "Rejected",
      date: "30 Nov 2026",
    },
    {
  id: "RSD1031",
  customer: "Praveen Kumar",
  transaction: "TXN6031",
  amount: 3500,
  reason: "UPI Payment Failed",
  resolution: "Refunded",
  date: "01 Dec 2026",
},
{
  id: "RSD1032",
  customer: "Tanvi Shah",
  transaction: "TXN6032",
  amount: 7800,
  reason: "Amount Debited Twice",
  resolution: "Credited",
  date: "01 Dec 2026",
},
{
  id: "RSD1033",
  customer: "Mohit Agarwal",
  transaction: "TXN6033",
  amount: 2100,
  reason: "Money Not Credited",
  resolution: "Refunded",
  date: "01 Dec 2026",
},
{
  id: "RSD1034",
  customer: "Pallavi Rao",
  transaction: "TXN6034",
  amount: 4900,
  reason: "Refund Not Received",
  resolution: "Rejected",
  date: "01 Dec 2026",
},
{
  id: "RSD1035",
  customer: "Gaurav Mishra",
  transaction: "TXN6035",
  amount: 6500,
  reason: "Incorrect Transaction",
  resolution: "Refunded",
  date: "01 Dec 2026",
},
{
  id: "RSD1036",
  customer: "Sanjana Reddy",
  transaction: "TXN6036",
  amount: 1750,
  reason: "UPI Payment Failed",
  resolution: "Credited",
  date: "02 Dec 2026",
},
{
  id: "RSD1037",
  customer: "Naveen Hegde",
  transaction: "TXN6037",
  amount: 9200,
  reason: "Amount Debited Twice",
  resolution: "Refunded",
  date: "02 Dec 2026",
},
{
  id: "RSD1038",
  customer: "Aditi Verma",
  transaction: "TXN6038",
  amount: 2850,
  reason: "Money Not Credited",
  resolution: "Credited",
  date: "02 Dec 2026",
},
{
  id: "RSD1039",
  customer: "Suraj Patil",
  transaction: "TXN6039",
  amount: 5400,
  reason: "Refund Not Received",
  resolution: "Refunded",
  date: "02 Dec 2026",
},
{
  id: "RSD1040",
  customer: "Keerthi Nair",
  transaction: "TXN6040",
  amount: 3300,
  reason: "Incorrect Transaction",
  resolution: "Rejected",
  date: "02 Dec 2026",
},
  ]);

  // Search and filter
  const filteredDisputes = disputes.filter((item) => {
    const searchMatch =
      item.customer.toLowerCase().includes(search.toLowerCase()) ||
      item.id.toLowerCase().includes(search.toLowerCase()) ||
      item.transaction.toLowerCase().includes(search.toLowerCase());

    const resolutionMatch =
      resolution === "All" || item.resolution === resolution;

    return searchMatch && resolutionMatch;
  });

  // Statistics
  const totalAmount = disputes.reduce(
    (total, item) => total + item.amount,
    0
  );

  const refundedAmount = disputes
    .filter((item) => item.resolution === "Refunded")
    .reduce((total, item) => totalAmount + item.amount, 0);

  const creditedCount = disputes.filter(
    (item) => item.resolution === "Credited"
  ).length;

  const rejectedCount = disputes.filter(
    (item) => item.resolution === "Rejected"
  ).length;

  // View dispute details
  const handleView = (item) => {
    alert(
      `Dispute ID: ${item.id}\nCustomer: ${item.customer}\nTransaction: ${item.transaction}\nAmount: ₹${item.amount.toLocaleString("en-IN")}\nReason: ${item.reason}\nResolution: ${item.resolution}\nDate: ${item.date}`
    );
  };

  // CSV download
  const downloadReport = () => {
    const headers = [
      "Dispute ID",
      "Customer",
      "Transaction ID",
      "Amount",
      "Reason",
      "Resolution",
      "Date",
    ];

    const rows = disputes.map((item) => [
      item.id,
      item.customer,
      item.transaction,
      item.amount,
      item.reason,
      item.resolution,
      item.date,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      ),
    ].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "resolved-disputes-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="resolved-page">

      {/* Header */}
      <div className="resolved-header">
        <div>
          <span className="resolved-subtitle">DISPUTE MANAGEMENT</span>
          <h1>Resolved Disputes</h1>
          <p>Monitor successfully reviewed and closed customer disputes.</p>
        </div>

        <div className="resolved-header-icon">
          <FaCheckDouble />
        </div>
      </div>

      {/* Banner */}
      <div className="resolved-banner">
        <div className="resolved-banner-content">
          <div className="resolved-banner-icon">
            <FaCheckCircle />
          </div>

          <div>
            <h2>Disputes Successfully Processed</h2>
            <p>
              You have completed {disputes.length} dispute cases.
            </p>
          </div>
        </div>

        <div className="resolved-banner-count">
          <h2>{disputes.length}</h2>
          <span>Resolved Cases</span>
        </div>
      </div>

      {/* Statistics */}
      <div className="resolved-stats">

        <div className="resolved-stat-card">
          <div className="resolved-stat-icon purple">
            <FaFileAlt />
          </div>

          <div>
            <p>Total Resolved</p>
            <h2>{disputes.length}</h2>
            <span>Completed dispute cases</span>
          </div>
        </div>

        <div className="resolved-stat-card">
          <div className="resolved-stat-icon green">
            <FaCheckCircle />
          </div>

          <div>
            <p>Refunded Amount</p>
            <h2>₹{refundedAmount.toLocaleString("en-IN")}</h2>
            <span>Successfully refunded</span>
          </div>
        </div>

        <div className="resolved-stat-card">
          <div className="resolved-stat-icon blue">
            <FaWallet />
          </div>

          <div>
            <p>Credited Cases</p>
            <h2>{creditedCount}</h2>
            <span>Money successfully credited</span>
          </div>
        </div>

        <div className="resolved-stat-card">
          <div className="resolved-stat-icon red">
            <FaExclamationCircle />
          </div>

          <div>
            <p>Rejected Cases</p>
            <h2>{rejectedCount}</h2>
            <span>Disputes not approved</span>
          </div>
        </div>

      </div>

      {/* Table Section */}
      <div className="resolved-table-section">

        <div className="resolved-table-heading">
          <div>
            <h2>Resolved Dispute Records</h2>
            <p>View all completed dispute transactions.</p>
          </div>

          <button
            className="resolved-download-btn"
            onClick={downloadReport}
          >
            <FaDownload />
            Download Report
          </button>
        </div>

        {/* Search and Filter */}
        <div className="resolved-controls">

          <div className="resolved-search">
            <FaSearch />

            <input
              type="text"
              placeholder="Search customer or dispute ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="resolved-filter">
            <FaFilter />

            <select
              value={resolution}
              onChange={(e) => setResolution(e.target.value)}
            >
              <option value="All">All Resolutions</option>
              <option value="Refunded">Refunded</option>
              <option value="Credited">Credited</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

        </div>

        {/* Table */}
        <div className="resolved-table-container">

          <table className="resolved-table">

            <thead>
              <tr>
                <th>DISPUTE ID</th>
                <th>CUSTOMER</th>
                <th>TRANSACTION</th>
                <th>AMOUNT</th>
                <th>REASON</th>
                <th>RESOLUTION</th>
                <th>DATE</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {filteredDisputes.length > 0 ? (
                filteredDisputes.map((item) => (
                  <tr key={item.id}>

                    <td>
                      <span className="resolved-id">{item.id}</span>
                    </td>

                    <td>
                      <div className="resolved-customer">
                        <div className="resolved-avatar">
                          {item.customer.charAt(0)}
                        </div>

                        <span>{item.customer}</span>
                      </div>
                    </td>

                    <td>{item.transaction}</td>

                    <td className="resolved-amount">
                      ₹{item.amount.toLocaleString("en-IN")}
                    </td>

                    <td>{item.reason}</td>

                    <td>
                      <span
                        className={`resolution-badge ${item.resolution.toLowerCase()}`}
                      >
                        <FaCheckCircle />
                        {item.resolution}
                      </span>
                    </td>

                    <td>{item.date}</td>

                    <td>
                      <button
                        className="resolved-view-btn"
                        onClick={() => handleView(item)}
                      >
                        <FaEye />
                        View
                      </button>
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="resolved-no-data">
                    No resolved disputes found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>

        </div>

        <div className="resolved-table-footer">
          Showing {filteredDisputes.length} of {disputes.length} resolved disputes
        </div>

      </div>

    </div>
  );
}

export default ResolvedDispute;