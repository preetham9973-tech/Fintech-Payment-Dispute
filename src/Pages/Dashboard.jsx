import { useNavigate } from "react-router-dom";
import {
  FaWallet,
  FaExchangeAlt,
  FaCheckCircle,
  FaTimesCircle,
  FaExclamationCircle,
  FaArrowUp,
  FaArrowDown,
  FaDownload,
  FaEllipsisH,
} from "react-icons/fa";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import "../Styles/Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  // Revenue Data
  const revenueData = [
    { month: "Jan", revenue: 45000 },
    { month: "Feb", revenue: 52000 },
    { month: "Mar", revenue: 48000 },
    { month: "Apr", revenue: 65000 },
    { month: "May", revenue: 58000 },
    { month: "Jun", revenue: 75000 },
    { month: "Jul", revenue: 68000 },
    { month: "Aug", revenue: 90000 },
    { month: "Sep", revenue: 85000 },
    { month: "Oct", revenue: 105000 },
    { month: "Nov", revenue: 98000 },
    { month: "Dec", revenue: 120000 },
  ];

  // Payment Method Data
  const paymentData = [
    { name: "UPI", value: 45 },
    { name: "Cards", value: 30 },
    { name: "Net Banking", value: 15 },
    { name: "Wallet", value: 10 },
  ];

  const COLORS = ["#625BFF", "#FF9F43", "#27C99A", "#4DA3FF"];

  // Recent Transactions
  const transactions = [
    {
      id: "#TXN1001",
      customer: "Rahul Sharma",
      email: "rahul@gmail.com",
      amount: "₹12,500",
      method: "UPI",
      status: "Success",
    },
    {
      id: "#TXN1002",
      customer: "Priya Singh",
      email: "priya@gmail.com",
      amount: "₹8,200",
      method: "Credit Card",
      status: "Pending",
    },
    {
      id: "#TXN1003",
      customer: "Amit Kumar",
      email: "amit@gmail.com",
      amount: "₹5,000",
      method: "Net Banking",
      status: "Failed",
    },
    {
      id: "#TXN1004",
      customer: "Sneha Reddy",
      email: "sneha@gmail.com",
      amount: "₹15,800",
      method: "UPI",
      status: "Success",
    },
    {
      id: "#TXN1005",
      customer: "Arjun Patel",
      email: "arjun@gmail.com",
      amount: "₹9,500",
      method: "Debit Card",
      status: "Success",
    },
  ];

  // Statistics Cards
  const stats = [
    {
      title: "Total Revenue",
      value: "₹12,45,800",
      change: "+12.8%",
      icon: <FaWallet />,
      color: "purple",
      positive: true,
    },
    {
      title: "Total Transactions",
      value: "24,580",
      change: "+8.2%",
      icon: <FaExchangeAlt />,
      color: "blue",
      positive: true,
    },
    {
      title: "Successful Payments",
      value: "22,450",
      change: "+15.4%",
      icon: <FaCheckCircle />,
      color: "green",
      positive: true,
    },
    {
      title: "Failed Payments",
      value: "1,230",
      change: "-3.5%",
      icon: <FaTimesCircle />,
      color: "red",
      positive: false,
    },
  ];

  return (
    <div className="dashboard-container">

      {/* WELCOME SECTION */}
      <div className="dashboard-header">

        <div>
          <h1>Dashboard Overview</h1>

          <p>
            Welcome back! Here's what's happening with your payments today.
          </p>
        </div>

        <div className="header-actions">

          <button className="date-button">
            December 2026
          </button>

          <button className="export-button">
            <FaDownload />
            Export Report
          </button>

        </div>

      </div>

      {/* STATISTICS CARDS */}
      <div className="stats-grid">

        {stats.map((item, index) => (

          <div className="stat-card" key={index}>

            <div className="stat-top">

              <div className={`stat-icon ${item.color}`}>
                {item.icon}
              </div>

              <FaEllipsisH className="stat-more" />

            </div>

            <h3>{item.title}</h3>

            <div className="stat-bottom">

              <h2>{item.value}</h2>

              <span className={item.positive ? "positive" : "negative"}>

                {item.positive ? <FaArrowUp /> : <FaArrowDown />}

                {item.change}

              </span>

            </div>

            <p>Compared to last month</p>

          </div>

        ))}

      </div>

      {/* REVENUE AND PAYMENT ANALYTICS */}
      <div className="analytics-grid">

        {/* REVENUE CHART */}
        <div className="dashboard-card revenue-card">

          <div className="card-header">

            <div>
              <h3>Revenue Analytics</h3>
              <p>Monthly payment revenue overview</p>
            </div>

            <button className="chart-filter">
              This Year
            </button>

          </div>

          <div className="revenue-total">

            <h2>₹12,45,800</h2>

            <span>
              <FaArrowUp /> 12.8%
            </span>

          </div>

          <div className="revenue-chart">

            <ResponsiveContainer width="100%" height="100%">

              <AreaChart data={revenueData}>

                <defs>
                  <linearGradient
                    id="revenueGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="5%"
                      stopColor="#625BFF"
                      stopOpacity={0.25}
                    />

                    <stop
                      offset="95%"
                      stopColor="#625BFF"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#edf0f5"
                />

                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#9298a8", fontSize: 11 }}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#9298a8", fontSize: 11 }}
                  tickFormatter={(value) => `₹${value / 1000}k`}
                />

                <Tooltip
                  formatter={(value) => [
                    `₹${Number(value).toLocaleString("en-IN")}`,
                    "Revenue",
                  ]}
                />

                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#625BFF"
                  strokeWidth={3}
                  fill="url(#revenueGradient)"
                />

              </AreaChart>

            </ResponsiveContainer>

          </div>

        </div>

        {/* PAYMENT METHODS */}
        <div className="dashboard-card payment-card">

          <div className="card-header">

            <div>
              <h3>Payment Methods</h3>
              <p>Transaction distribution</p>
            </div>

            <FaEllipsisH className="stat-more" />

          </div>

          <div className="payment-chart">

            <ResponsiveContainer width="100%" height="100%">

              <PieChart>

                <Pie
                  data={paymentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={90}
                  paddingAngle={4}
                  dataKey="value"
                >

                  {paymentData.map((entry, index) => (

                    <Cell
                      key={entry.name}
                      fill={COLORS[index]}
                    />

                  ))}

                </Pie>

                <Tooltip />

              </PieChart>

            </ResponsiveContainer>

          </div>

          <div className="payment-legend">

            {paymentData.map((item, index) => (

              <div className="legend-item" key={item.name}>

                <div>

                  <span
                    className="legend-dot"
                    style={{ background: COLORS[index] }}
                  ></span>

                  <span>{item.name}</span>

                </div>

                <strong>{item.value}%</strong>

              </div>

            ))}

          </div>

        </div>

      </div>

      {/* LOWER SECTION */}
      <div className="bottom-grid">

        {/* RECENT TRANSACTIONS */}
        <div className="dashboard-card transactions-card">

          <div className="card-header">

            <div>
              <h3>Recent Transactions</h3>
              <p>Latest payment activities</p>
            </div>

            <button className="view-all">
              View All
            </button>

          </div>

          <div className="table-container">

            <table>

              <thead>
                <tr>
                  <th>TRANSACTION ID</th>
                  <th>CUSTOMER</th>
                  <th>AMOUNT</th>
                  <th>METHOD</th>
                  <th>STATUS</th>
                </tr>
              </thead>

              <tbody>

                {transactions.map((transaction) => (

                  <tr key={transaction.id}>

                    <td className="transaction-id">
                      {transaction.id}
                    </td>

                    <td>

                      <div className="customer-info">

                        <strong>{transaction.customer}</strong>

                        <span>{transaction.email}</span>

                      </div>

                    </td>

                    <td className="amount">
                      {transaction.amount}
                    </td>

                    <td>
                      {transaction.method}
                    </td>

                    <td>

                      <span
                        className={`status ${transaction.status.toLowerCase()}`}
                      >
                        {transaction.status}
                      </span>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

        {/* DISPUTE OVERVIEW */}
        <div className="dashboard-card dispute-card">

          <div className="card-header">

            <div>
              <h3>Dispute Overview</h3>
              <p>Current dispute status</p>
            </div>

            <FaEllipsisH className="stat-more" />

          </div>

          <div className="dispute-summary">

            <div className="dispute-icon pending-icon">
              <FaExclamationCircle />
            </div>

            <div>
              <span>Pending Disputes</span>
              <h2>24</h2>
            </div>

          </div>

          <div className="dispute-summary">

            <div className="dispute-icon resolved-icon">
              <FaCheckCircle />
            </div>

            <div>
              <span>Resolved Disputes</span>
              <h2>186</h2>
            </div>

          </div>

          <div className="dispute-summary">

            <div className="dispute-icon rejected-icon">
              <FaTimesCircle />
            </div>

            <div>
              <span>Rejected Disputes</span>
              <h2>12</h2>
            </div>

          </div>

            {/* {NAVBAR} */}
          <button className="dispute-button" onClick={() => navigate("/Disputes")}>
            Manage Disputes
          </button>

        </div>

      </div>

      {/* FOOTER */}
      <div className="dashboard-footer">

        <p>
          © 2026 PayFlow. All Rights Reserved.
        </p>

        <span>
          Secure Payments. Smart Management.
        </span>

      </div>

    </div>
  );
}

export default Dashboard;