// import React from "react";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  CreditCard,
  CheckCircle,
  XCircle,
  ArrowUpRight,
  Activity,
  Download,
} from "lucide-react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import "../Styles/Analytics.css";

const monthlyData = [
  { month: "Jan", revenue: 12000, transactions: 8500 },
  { month: "Feb", revenue: 18000, transactions: 12000 },
  { month: "Mar", revenue: 15000, transactions: 11000 },
  { month: "Apr", revenue: 24000, transactions: 18000 },
  { month: "May", revenue: 21000, transactions: 16000 },
  { month: "Jun", revenue: 30000, transactions: 23000 },
  { month: "Jul", revenue: 27000, transactions: 21000 },
  { month: "Aug", revenue: 35000, transactions: 28000 },
  { month: "Sep", revenue: 32000, transactions: 25000 },
  { month: "Oct", revenue: 42000, transactions: 33000 },
  { month: "Nov", revenue: 38000, transactions: 30000 },
  { month: "Dec", revenue: 50000, transactions: 42000 },
];

const paymentData = [
  { name: "UPI", value: 45, color: "#6366f1" },
  { name: "Credit Card", value: 25, color: "#06b6d4" },
  { name: "Debit Card", value: 20, color: "#10b981" },
  { name: "Net Banking", value: 10, color: "#f59e0b" },
];

const transactions = [
  {
    id: "#TXN1001",
    customer: "Rahul Sharma",
    method: "UPI",
    amount: "₹12,500",
    status: "Success",
  },
  {
    id: "#TXN1002",
    customer: "Priya Kumar",
    method: "Credit Card",
    amount: "₹8,200",
    status: "Success",
  },
  {
    id: "#TXN1003",
    customer: "Arjun Reddy",
    method: "Debit Card",
    amount: "₹5,600",
    status: "Failed",
  },
  {
    id: "#TXN1004",
    customer: "Sneha Patel",
    method: "UPI",
    amount: "₹15,000",
    status: "Success",
  },
  {
    id: "#TXN1005",
    customer: "Kiran Rao",
    method: "Net Banking",
    amount: "₹3,400",
    status: "Pending",
  },
  {
  id: "#TXN1006",
  customer: "Vikram Singh",
  method: "UPI",
  amount: "₹9,800",
  status: "Success",
},
{
  id: "#TXN1007",
  customer: "Ananya Reddy",
  method: "Credit Card",
  amount: "₹18,500",
  status: "Pending",
},
{
  id: "#TXN1008",
  customer: "Rohit Verma",
  method: "Debit Card",
  amount: "₹6,750",
  status: "Success",
},
{
  id: "#TXN1009",
  customer: "Meera Nair",
  method: "Net Banking",
  amount: "₹22,000",
  status: "Failed",
},
{
  id: "#TXN1010",
  customer: "Sanjay Kumar",
  method: "UPI",
  amount: "₹4,500",
  status: "Success",
},
{
  id: "#TXN1011",
  customer: "Pooja Sharma",
  method: "Credit Card",
  amount: "₹11,200",
  status: "Success",
},
{
  id: "#TXN1012",
  customer: "Karthik Gowda",
  method: "Debit Card",
  amount: "₹7,900",
  status: "Pending",
},
];

function Analytics() {
  return (
    <div className="analytics-page">

      {/* Header */}
      <div className="analytics-header">
        <div>
          <h1>Analytics Overview</h1>
          <p>Track your payments, revenue and transaction performance.</p>
        </div>

        <button className="analytics-download">
          <Download size={17} />
          Export Report
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="analytics-stats">

        <div className="analytics-card">
          <div className="analytics-card-top">
            <div className="analytics-icon purple">
              <Wallet size={22} />
            </div>
            <span className="growth positive">
              <TrendingUp size={15} /> 12.8%
            </span>
          </div>
          <p>Total Revenue</p>
          <h2>₹8,45,620</h2>
          <small>Compared to last month</small>
        </div>

        <div className="analytics-card">
          <div className="analytics-card-top">
            <div className="analytics-icon blue">
              <CreditCard size={22} />
            </div>
            <span className="growth positive">
              <TrendingUp size={15} /> 8.5%
            </span>
          </div>
          <p>Total Transactions</p>
          <h2>24,580</h2>
          <small>Compared to last month</small>
        </div>

        <div className="analytics-card">
          <div className="analytics-card-top">
            <div className="analytics-icon green">
              <CheckCircle size={22} />
            </div>
            <span className="growth positive">
              <TrendingUp size={15} /> 6.2%
            </span>
          </div>
          <p>Successful Payments</p>
          <h2>22,450</h2>
          <small>91.33% success rate</small>
        </div>

        <div className="analytics-card">
          <div className="analytics-card-top">
            <div className="analytics-icon red">
              <XCircle size={22} />
            </div>
            <span className="growth negative">
              <TrendingDown size={15} /> 2.4%
            </span>
          </div>
          <p>Failed Payments</p>
          <h2>2,130</h2>
          <small>8.67% failure rate</small>
        </div>

      </div>

      {/* Charts Section */}
      <div className="analytics-charts">

        {/* Revenue Chart */}
        <div className="analytics-panel revenue-panel">
          <div className="panel-heading">
            <div>
              <h3>Revenue Overview</h3>
              <p>Monthly revenue and transaction activity</p>
            </div>

            <select defaultValue="2026">
              <option>2026</option>
              <option>2025</option>
              <option>2024</option>
            </select>
          </div>

          <div className="revenue-summary">
            <h2>₹8,45,620</h2>
            <span className="growth positive">
              <ArrowUpRight size={15} /> 18.6%
            </span>
          </div>

          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf0f5" />

              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#8b92a5", fontSize: 12 }}
              />

              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#8b92a5", fontSize: 12 }}
              />

              <Tooltip />

              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#6366f1"
                strokeWidth={3}
                fill="url(#revenueGradient)"
              />

              <Area
                type="monotone"
                dataKey="transactions"
                stroke="#06b6d4"
                strokeWidth={2}
                fill="transparent"
              />
            </AreaChart>
          </ResponsiveContainer>

          <div className="chart-legend">
            <span><i className="legend-purple"></i> Revenue</span>
            <span><i className="legend-blue"></i> Transactions</span>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="analytics-panel payment-panel">
          <div className="panel-heading">
            <div>
              <h3>Payment Methods</h3>
              <p>Transaction distribution</p>
            </div>
            <Activity size={20} color="#6366f1" />
          </div>

          <div className="pie-wrapper">
            <ResponsiveContainer width="100%" height={230}>
              <PieChart>
                <Pie
                  data={paymentData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={90}
                  paddingAngle={5}
                >
                  {paymentData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>

            <div className="pie-center">
              <h2>24.5K</h2>
              <span>Payments</span>
            </div>
          </div>

          <div className="payment-legend">
            {paymentData.map((item) => (
              <div className="payment-legend-item" key={item.name}>
                <span>
                  <i style={{ background: item.color }}></i>
                  {item.name}
                </span>
                <strong>{item.value}%</strong>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Transaction Table */}
      <div className="analytics-panel transactions-panel">
        <div className="panel-heading">
          <div>
            <h3>Recent Transactions</h3>
            <p>Latest payment activities</p>
          </div>

          <button className="view-all">View All <ArrowUpRight size={15} /></button>
        </div>

        <div className="analytics-table-wrapper">
          <table className="analytics-table">
            <thead>
              <tr>
                <th>Transaction ID</th>
                <th>Customer</th>
                <th>Payment Method</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {transactions.map((transaction) => (
                <tr key={transaction.id}>
                  <td className="transaction-id">{transaction.id}</td>
                  <td>{transaction.customer}</td>
                  <td>{transaction.method}</td>
                  <td className="transaction-amount">{transaction.amount}</td>
                  <td>
                    <span className={`status-badge ${transaction.status.toLowerCase()}`}>
                      {transaction.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

export default Analytics;