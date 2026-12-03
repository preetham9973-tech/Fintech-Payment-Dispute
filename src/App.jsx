import { BrowserRouter, Routes, Route } from "react-router-dom";

// Components
import Navbar from "../src/Components/Navbar";
import Sidebar from "../src/Components/Sidebar";
import Profile from "../src/Components/Profile";
import Settings from "../src/Components/Settings";
import SearchBar from "../src/Components/Searchbar";

// Pages
import "./App.css";
import Dashboard from "../src/Pages/Dashboard";

import Customers from "../src/Pages/Customers";
import Merchants from "../src/Pages/Merchants";
import Refunds from "../src/Pages/Refunds";
import Analytics from "./Pages/Analytics";
import Help from "../src/Pages/Help";
import Reports from "../src/Pages/Reports";
import Login from "../src/Pages/Login";
import Signup from "../src/Pages/Signup";

// Payment
import Transactions from "../src/Payments/Transactions";
import SuccessfulPayments from "../src/Payments/Successful-payments";
import FailedPayments from "../src/Payments/Failed-payments";

// Dispute
import Disputes from "../src/Dispute/Disputes";
import PendingDispute from "../src/Dispute/Pending-disputes";
import ResolvedDispute from "../src/Dispute/Resolved-disputes";
import RejectedDisputes from "../src/Dispute/Rejected-disputes";

function App() {
  return (
    <BrowserRouter>

      <Navbar />
      <Sidebar />
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/search" element={<SearchBar />} />
        <Route path="/transactions" element={<Transactions />} />
        <Route path="/Successful-payments" element={<SuccessfulPayments />} />
        <Route path="/Failed-payments" element={<FailedPayments />} />
        <Route path="/profile" element={<Profile />} />
         <Route path="/Disputes" element={<Disputes />} />
        <Route path="/Pending-disputes" element={<PendingDispute />} />
        <Route path="/Resolved-disputes" element={<ResolvedDispute />} />
        <Route path="/Rejected-disputes" element={<RejectedDisputes />} />
        <Route path="/Customers" element={<Customers />} />
        <Route path="/Merchants" element={<Merchants />} />
        <Route path="/Refunds" element={<Refunds />} />
        <Route path="/Analytics" element={<Analytics />} />
        <Route path="/Help" element={<Help />} />
        <Route path="/Reports" element={<Reports />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} /> 
      </Routes>

    </BrowserRouter>
  );
}

export default App;