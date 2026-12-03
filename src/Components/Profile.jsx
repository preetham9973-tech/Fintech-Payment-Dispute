import { useState } from "react";

import {
  FaUserCircle,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaUserShield,
  FaCalendarAlt,
  FaEdit,
  FaCheckCircle,
  FaTimes,
  FaSave,
  FaUser,
  FaIdBadge,
} from "react-icons/fa";

import "../Styles/Profile.css";

function Profile() {
  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState({
    name: "Admin User",
    email: "admin@payflow.com",
    phone: "+91 9876543210",
    role: "Administrator",
    location: "Bangalore, India",
    memberSince: "January 2026",
  });

  const [formData, setFormData] = useState({ ...profile });

  const handleEdit = () => {
    setFormData({ ...profile });
    setIsEditing(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();

    setProfile({ ...formData });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({ ...profile });
    setIsEditing(false);
  };

  return (
    <div className="profile-page">

      {/* PAGE HEADER */}
      <div className="profile-header">
        <div>
          <span className="profile-label">ACCOUNT MANAGEMENT</span>
          <h1>My Profile</h1>
          <p>Manage your personal information and account settings.</p>
        </div>

        {!isEditing && (
          <button className="edit-profile-btn" onClick={handleEdit}>
            <FaEdit />
            Edit Profile
          </button>
        )}
      </div>

      {/* PROFILE CARD */}
      <div className="profile-container">

        {/* PROFILE BANNER */}
        <div className="profile-banner">
          <div className="banner-content">
            <div className="profile-avatar">
              <FaUserCircle />
            </div>

            <div className="profile-user-details">
              <h2>{profile.name}</h2>
              <p>{profile.role}</p>

              <span className="account-status">
                <FaCheckCircle />
                Active Account
              </span>
            </div>
          </div>
        </div>

        {/* PROFILE BODY */}
        <div className="profile-body">

          {isEditing ? (

            /* EDIT PROFILE FORM */
            <form onSubmit={handleSave}>

              <div className="section-heading">
                <div>
                  <h3>Edit Personal Information</h3>
                  <p>Update your profile details below.</p>
                </div>
              </div>

              <div className="profile-details-grid">

                <div className="detail-item">
                  <label>Full Name</label>
                  <div className="input-wrapper">
                    <FaUser />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      required
                    />
                  </div>
                </div>

                <div className="detail-item">
                  <label>Email Address</label>
                  <div className="input-wrapper">
                    <FaEnvelope />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>

                <div className="detail-item">
                  <label>Phone Number</label>
                  <div className="input-wrapper">
                    <FaPhone />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter phone number"
                    />
                  </div>
                </div>

                <div className="detail-item">
                  <label>Account Role</label>
                  <div className="input-wrapper">
                    <FaUserShield />
                    <input
                      type="text"
                      name="role"
                      value={formData.role}
                      onChange={handleChange}
                      placeholder="Enter your role"
                    />
                  </div>
                </div>

                <div className="detail-item full-width">
                  <label>Location</label>
                  <div className="input-wrapper">
                    <FaMapMarkerAlt />
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="Enter your location"
                    />
                  </div>
                </div>

              </div>

              {/* FORM BUTTONS */}
              <div className="profile-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={handleCancel}
                >
                  <FaTimes />
                  Cancel
                </button>

                <button type="submit" className="save-btn">
                  <FaSave />
                  Save Changes
                </button>
              </div>

            </form>

          ) : (

            /* PROFILE INFORMATION */
            <>
              <div className="section-heading">
                <div>
                  <h3>Personal Information</h3>
                  <p>Your personal and contact information.</p>
                </div>
              </div>

              <div className="profile-details-grid">

                <div className="detail-item">
                  <div className="detail-icon">
                    <FaUser />
                  </div>
                  <div>
                    <span>Full Name</span>
                    <h4>{profile.name}</h4>
                  </div>
                </div>

                <div className="detail-item">
                  <div className="detail-icon">
                    <FaEnvelope />
                  </div>
                  <div>
                    <span>Email Address</span>
                    <h4>{profile.email}</h4>
                  </div>
                </div>

                <div className="detail-item">
                  <div className="detail-icon">
                    <FaPhone />
                  </div>
                  <div>
                    <span>Phone Number</span>
                    <h4>{profile.phone || "Not provided"}</h4>
                  </div>
                </div>

                <div className="detail-item">
                  <div className="detail-icon">
                    <FaUserShield />
                  </div>
                  <div>
                    <span>Account Role</span>
                    <h4>{profile.role}</h4>
                  </div>
                </div>

                <div className="detail-item">
                  <div className="detail-icon">
                    <FaMapMarkerAlt />
                  </div>
                  <div>
                    <span>Location</span>
                    <h4>{profile.location || "Not provided"}</h4>
                  </div>
                </div>

                <div className="detail-item">
                  <div className="detail-icon">
                    <FaCalendarAlt />
                  </div>
                  <div>
                    <span>Member Since</span>
                    <h4>{profile.memberSince}</h4>
                  </div>
                </div>

              </div>

              {/* ACCOUNT INFORMATION */}
              <div className="account-information">
                <div className="section-heading">
                  <div>
                    <h3>Account Information</h3>
                    <p>Your PayFlow account overview.</p>
                  </div>
                </div>

                <div className="account-row">
                  <div className="account-row-icon">
                    <FaCheckCircle />
                  </div>
                  <div>
                    <span>Account Status</span>
                    <h4>Active</h4>
                  </div>
                  <span className="active-badge">Verified</span>
                </div>

                <div className="account-row">
                  <div className="account-row-icon">
                    <FaIdBadge />
                  </div>
                  <div>
                    <span>Account Type</span>
                    <h4>Administrator Account</h4>
                  </div>
                </div>
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
}

export default Profile;