import { useState } from "react";
import {
  FaUser,
  FaBell,
  FaLock,
  FaPalette,
  FaGlobe,
  FaSave,
  FaCamera,
} from "react-icons/fa";

import "../Styles/Settings.css";

function Settings() {
  const [activeTab, setActiveTab] = useState("profile");

  const [profile, setProfile] = useState({
    name: "Admin User",
    email: "admin@payflow.com",
    phone: "+91 9876543210",
    role: "Administrator",
  });

  const [notifications, setNotifications] = useState({
    email: true,
    disputes: true,
    payments: false,
    updates: true,
  });

  const menuItems = [
    { id: "profile", label: "Profile Settings", icon: <FaUser /> },
    { id: "notifications", label: "Notifications", icon: <FaBell /> },
    { id: "security", label: "Security", icon: <FaLock /> },
    { id: "appearance", label: "Appearance", icon: <FaPalette /> },
    { id: "preferences", label: "Preferences", icon: <FaGlobe /> },
  ];

  const handleProfileChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleNotificationChange = (e) => {
    setNotifications({
      ...notifications,
      [e.target.name]: e.target.checked,
    });
  };

  const handleSave = () => {
    localStorage.setItem("payflowProfile", JSON.stringify(profile));
    localStorage.setItem(
      "payflowNotifications",
      JSON.stringify(notifications)
    );

    alert("Settings saved successfully!");
  };

  return (
    <div className="settings-page">

      <div className="settings-header">
        <div>
          <h2>Settings</h2>
          <p>Manage your account and application preferences.</p>
        </div>

        <button className="save-btn" onClick={handleSave}>
          <FaSave /> Save Changes
        </button>
      </div>

      <div className="settings-container">

        {/* Settings Sidebar */}
        <div className="settings-menu">
          {menuItems.map((item) => (
            <button
              key={item.id}
              className={`settings-menu-item ${
                activeTab === item.id ? "active" : ""
              }`}
              onClick={() => setActiveTab(item.id)}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        {/* Settings Content */}
        <div className="settings-content">

          {/* Profile */}
          {activeTab === "profile" && (
            <div>
              <h3>Profile Settings</h3>
              <p className="settings-description">
                Manage your personal account information.
              </p>

              <div className="profile-avatar">
                <div className="avatar-circle">
                  <FaUser />
                </div>
                <button className="camera-btn">
                  <FaCamera />
                </button>
              </div>

              <div className="settings-form">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={profile.name}
                    onChange={handleProfileChange}
                  />
                </div>

                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={profile.email}
                    onChange={handleProfileChange}
                  />
                </div>

                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="text"
                    name="phone"
                    value={profile.phone}
                    onChange={handleProfileChange}
                  />
                </div>

                <div className="form-group">
                  <label>Role</label>
                  <input
                    type="text"
                    name="role"
                    value={profile.role}
                    disabled
                  />
                </div>
              </div>
            </div>
          )}

          {/* Notifications */}
          {activeTab === "notifications" && (
            <div>
              <h3>Notification Settings</h3>
              <p className="settings-description">
                Control how you receive notifications.
              </p>

              {[
                ["email", "Email Notifications", "Receive email alerts."],
                ["disputes", "Dispute Updates", "Get notified about disputes."],
                ["payments", "Payment Alerts", "Receive payment notifications."],
                ["updates", "System Updates", "Get application updates."],
              ].map(([name, title, description]) => (
                <div className="notification-row" key={name}>
                  <div>
                    <h4>{title}</h4>
                    <p>{description}</p>
                  </div>

                  <input
                    type="checkbox"
                    name={name}
                    checked={notifications[name]}
                    onChange={handleNotificationChange}
                  />
                </div>
              ))}
            </div>
          )}

          {/* Security */}
          {activeTab === "security" && (
            <div>
              <h3>Security Settings</h3>
              <p className="settings-description">
                Manage your account password and security.
              </p>

              <div className="settings-form">
                <div className="form-group">
                  <label>Current Password</label>
                  <input type="password" placeholder="Enter current password" />
                </div>

                <div className="form-group">
                  <label>New Password</label>
                  <input type="password" placeholder="Enter new password" />
                </div>

                <div className="form-group">
                  <label>Confirm Password</label>
                  <input type="password" placeholder="Confirm new password" />
                </div>
              </div>

              <div className="security-status">
                <FaLock /> Your account security settings
              </div>
            </div>
          )}

          {/* Appearance */}
          {activeTab === "appearance" && (
            <div>
              <h3>Appearance</h3>
              <p className="settings-description">
                Customize your application appearance.
              </p>

              <div className="appearance-options">
                <button className="theme-card active">
                  ☀️ Light Mode
                </button>

                <button className="theme-card">
                  🌙 Dark Mode
                </button>
              </div>
            </div>
          )}

          {/* Preferences */}
          {activeTab === "preferences" && (
            <div>
              <h3>Application Preferences</h3>
              <p className="settings-description">
                Configure your application preferences.
              </p>

              <div className="settings-form">
                <div className="form-group">
                  <label>Language</label>
                  <select>
                    <option>English</option>
                    <option>Hindi</option>
                    <option>Kannada</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Timezone</label>
                  <select>
                    <option>Asia/Kolkata (IST)</option>
                    <option>UTC</option>
                    <option>America/New_York</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Date Format</label>
                  <select>
                    <option>DD/MM/YYYY</option>
                    <option>MM/DD/YYYY</option>
                    <option>YYYY-MM-DD</option>
                  </select>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default Settings;