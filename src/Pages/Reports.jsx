import { useState } from "react";
import "../Styles/Reports.css";

function Reports() {
  const [filter, setFilter] = useState("All");

  const reports = [
    {
      id: 1,
      transactionId: "TXN1001",
      customer: "Rahul Sharma",
      amount: 5000,
      date: "2026-12-01",
      status: "Success",
    },
    {
      id: 2,
      transactionId: "TXN1002",
      customer: "Priya Singh",
      amount: 2500,
      date: "2026-12-01",
      status: "Failed",
    },
    {
      id: 3,
      transactionId: "TXN1003",
      customer: "Amit Kumar",
      amount: 7500,
      date: "2026-12-02",
      status: "Success",
    },
    {
      id: 4,
      transactionId: "TXN1004",
      customer: "Sneha Rao",
      amount: 1200,
      date: "2026-12-02",
      status: "Pending",
    },
    {
      id: 5,
      transactionId: "TXN1005",
      customer: "Arjun Patel",
      amount: 4000,
      date: "2026-12-02",
      status: "Success",
    },
  {
    id: 1,
    transactionId: "TXN1001",
    customer: "Rahul Sharma",
    method: "UPI",
    amount: 5000,
    date: "2026-12-02",
    status: "Success",
  },
  {
    id: 2,
    transactionId: "TXN1002",
    customer: "Priya Singh",
    method: "Credit Card",
    amount: 2500,
    date: "2026-12-02",
    status: "Failed",
  },
  {
    id: 3,
    transactionId: "TXN1003",
    customer: "Amit Kumar",
    method: "Debit Card",
    amount: 7500,
    date: "2026-12-01",
    status: "Success",
  },
  {
    id: 4,
    transactionId: "TXN1004",
    customer: "Sneha Rao",
    method: "UPI",
    amount: 1200,
    date: "2026-12-01",
    status: "Pending",
  },
  {
    id: 5,
    transactionId: "TXN1005",
    customer: "Arjun Patel",
    method: "Net Banking",
    amount: 4000,
    date: "2026-11-30",
    status: "Success",
  },
  {
    id: 6,
    transactionId: "TXN1006",
    customer: "Divya Reddy",
    method: "UPI",
    amount: 3500,
    date: "2026-11-30",
    status: "Success",
  },
  {
    id: 7,
    transactionId: "TXN1007",
    customer: "Kiran Kumar",
    method: "Credit Card",
    amount: 8000,
    date: "2026-11-29",
    status: "Failed",
  },
  {
    id: 8,
    transactionId: "TXN1008",
    customer: "Pooja Sharma",
    method: "Debit Card",
    amount: 6200,
    date: "2026-11-29",
    status: "Success",
  },
  {
    id: 9,
    transactionId: "TXN1009",
    customer: "Naveen Gowda",
    method: "UPI",
    amount: 900,
    date: "2026-11-28",
    status: "Pending",
  },
  {
    id: 10,
    transactionId: "TXN1010",
    customer: "Anjali Verma",
    method: "Net Banking",
    amount: 10000,
    date: "2026-11-28",
    status: "Success",
  },
  ];

  const filteredReports =
    filter === "All"
      ? reports
      : reports.filter((item) => item.status === filter);

  const totalTransactions = reports.length;

  const successfulPayments = reports.filter(
    (item) => item.status === "Success"
  ).length;

  const failedPayments = reports.filter(
    (item) => item.status === "Failed"
  ).length;

  const totalRevenue = reports
    .filter((item) => item.status === "Success")
    .reduce((total, item) => total + item.amount, 0);

  const downloadCSV = () => {
    const headers = [
      "Transaction ID",
      "Customer",
      "Amount",
      "Date",
      "Status",
    ];

    const rows = filteredReports.map((item) => [
      item.transactionId,
      item.customer,
      item.amount,
      item.date,
      item.status,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "payment-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="reports-container">

      <div className="reports-header">
        <div>
          <h2>Reports & Analytics</h2>
          <p>Monitor your payment transactions and performance.</p>
        </div>

        <button className="download-btn" onClick={downloadCSV}>
          Download Report
        </button>
      </div>

      {/* Summary Cards */}

      <div className="report-cards">

        <div className="report-card">
          <h4>Total Transactions</h4>
          <h2>{totalTransactions}</h2>
          <span>All transactions</span>
        </div>

        <div className="report-card">
          <h4>Total Revenue</h4>
          <h2>₹{totalRevenue.toLocaleString("en-IN")}</h2>
          <span>Successful payments</span>
        </div>

        <div className="report-card">
          <h4>Successful Payments</h4>
          <h2>{successfulPayments}</h2>
          <span>Completed transactions</span>
        </div>

        <div className="report-card">
          <h4>Failed Payments</h4>
          <h2>{failedPayments}</h2>
          <span>Failed transactions</span>
        </div>

      </div>

      {/* Transaction Reports */}

      <div className="report-table-section">

        <div className="table-header">
          <h3>Transaction Reports</h3>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All Transactions</option>
            <option value="Success">Success</option>
            <option value="Failed">Failed</option>
            <option value="Pending">Pending</option>
          </select>
        </div>

        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Transaction ID</th>
                <th>Customer</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredReports.map((item) => (
                <tr key={item.id}>
                  <td>{item.transactionId}</td>
                  <td>{item.customer}</td>
                  <td>₹{item.amount.toLocaleString("en-IN")}</td>
                  <td>{item.date}</td>
                  <td>
                    <span className={`status ${item.status.toLowerCase()}`}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}

              {filteredReports.length === 0 && (
                <tr>
                  <td colSpan="5">No transactions found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>

    </div>
  );
}

export default Reports;