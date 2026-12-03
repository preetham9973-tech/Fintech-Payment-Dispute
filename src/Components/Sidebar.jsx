import { useState } from "react";
import { NavLink } from "react-router-dom";

import {
  FaThLarge,
  FaExchangeAlt,
  FaCheckCircle,
  FaTimesCircle,
  FaExclamationCircle,
  FaUsers,
  FaStore,
  FaMoneyBillWave,
  FaChartLine,
  FaFileAlt,
  FaQuestionCircle,
  FaHeadset,
  FaChevronDown,
  FaChevronRight,
  FaCreditCard,
  FaShieldAlt,
  FaSignInAlt,
} from "react-icons/fa";

import "../Styles/Sidebar.css";

function Sidebar() {

  const [expanded, setExpanded] = useState({
    payments: true,
    disputes: true,
  });

  const toggleMenu = (menu) => {
    setExpanded((prev) => ({
      ...prev,
      [menu]: !prev[menu],
    }));
  };

  const navClass = ({ isActive }) =>
    isActive ? "sidebar-link active" : "sidebar-link";

  return (
    <aside className="sidebar">

      {/* NAVIGATION */}
      <div className="sidebar-menu">

        {/* OVERVIEW */}
        <p className="sidebar-heading">OVERVIEW</p>

        <NavLink to="/dashboard" className={navClass}>
          <FaThLarge />
          <span>Dashboard</span>
        </NavLink>


        {/* PAYMENTS */}
        <p className="sidebar-heading">PAYMENT MANAGEMENT</p>

        <div
          className="sidebar-link menu-parent"
          onClick={() => toggleMenu("payments")}
        >
          <FaCreditCard />
          <span>Payments</span>

          {expanded.payments ? (
            <FaChevronDown className="menu-arrow" />
          ) : (
            <FaChevronRight className="menu-arrow" />
          )}
        </div>

        {expanded.payments && (
          <div className="submenu">

            <NavLink to="/transactions" className={navClass}>
              <FaExchangeAlt />
              <span>All Transactions</span>
            </NavLink>

            <NavLink to="/successful-payments" className={navClass}>
              <FaCheckCircle />
              <span>Successful</span>
            </NavLink>

            <NavLink to="/failed-payments" className={navClass}>
              <FaTimesCircle />
              <span>Failed Payments</span>
            </NavLink>

          </div>
        )}


        {/* DISPUTES */}
        <p className="sidebar-heading">DISPUTE MANAGEMENT</p>

        <div
          className="sidebar-link menu-parent"
          onClick={() => toggleMenu("disputes")}
        >
          <FaShieldAlt />
          <span>Disputes</span>

          <span className="sidebar-badge">103</span>

          {expanded.disputes ? (
            <FaChevronDown className="menu-arrow" />
          ) : (
            <FaChevronRight className="menu-arrow" />
          )}
        </div>

        {expanded.disputes && (
          <div className="submenu">

            <NavLink to="/disputes" className={navClass}>
              <FaExclamationCircle />
              <span>All Disputes</span>
              <span className="sidebar-badge">35</span>
            </NavLink>

            <NavLink to="/pending-disputes" className={navClass}>
              <FaExchangeAlt />
              <span>Pending</span>
              <span className="sidebar-badge">36</span>
            </NavLink>

            <NavLink to="/resolved-disputes" className={navClass}>
              <FaCheckCircle />
              <span>Resolved</span>
              <span className="sidebar-badge">32</span>
            </NavLink>

            <NavLink to="/rejected-disputes" className={navClass}>
              <FaTimesCircle />
              <span>Rejected</span>
              <span className="sidebar-badge">30</span>
            </NavLink>

          </div>
        )}

        {/* MANAGEMENT */}
        <p className="sidebar-heading">MANAGEMENT</p>

        <NavLink to="/customers" className={navClass}>
          <FaUsers />
          <span>Customers</span>
        </NavLink>

        <NavLink to="/merchants" className={navClass}>
          <FaStore />
          <span>Merchants</span>
        </NavLink>

        <NavLink to="/refunds" className={navClass}>
          <FaMoneyBillWave />
          <span>Refunds</span>
        </NavLink>


        {/* ANALYTICS */}
        <p className="sidebar-heading">ANALYTICS</p>

        <NavLink to="/analytics" className={navClass}>
          <FaChartLine />
          <span>Analytics</span>
        </NavLink>

        <NavLink to="/reports" className={navClass}>
          <FaFileAlt />
          <span>Reports</span>
        </NavLink>

      </div>


      {/* BOTTOM SECTION */}
      <div className="sidebar-bottom">

        <p className="sidebar-heading">SUPPORT</p>

        <NavLink to="/help" className={navClass}>
          <FaQuestionCircle />
          <span>Help Center</span>
        </NavLink>


        {/* SUPPORT CARD */}
        <div className="sidebar-support">

          <div className="support-icon">
            <FaHeadset />
          </div>

          <h4>Need Assistance?</h4>

          <p>
            Our support team is available to help you.
          </p>

          <NavLink to="/help" className="support-button">
            Contact Support
          </NavLink>

        </div>


        {/* LOGIN */}
        <NavLink to="/login" className="sidebar-link login-link">
          <FaSignInAlt />
          <span>Login</span>
        </NavLink>

      </div>

    </aside>
  );
}

export default Sidebar;