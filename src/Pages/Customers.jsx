import { useState } from "react";
import "../Styles/Customers.css";

function Customers() {
  const [formData, setFormData] = useState({
    customerName: "",
    email: "",
    phone: "",
    transactionId: "",
    amount: "",
    paymentMethod: "",
    disputeType: "",
    description: "",
  });

  const [file, setFile] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newDispute = {
      ...formData,
      id: "DSP-" + Date.now(),
      fileName: file ? file.name : "",
      status: "Pending",
      date: new Date().toLocaleDateString(),
    };

    const existingDisputes =
      JSON.parse(localStorage.getItem("customerDisputes")) || [];

    existingDisputes.push(newDispute);

    localStorage.setItem(
      "customerDisputes",
      JSON.stringify(existingDisputes)
    );

    setSuccess(true);

    setFormData({
      customerName: "",
      email: "",
      phone: "",
      transactionId: "",
      amount: "",
      paymentMethod: "",
      disputeType: "",
      description: "",
    });

    setFile(null);

    e.target.reset();
  };

  return (
    <div className="customer-page">

      {/* Header */}
      <div className="customer-header">
        <div>
          <h1>Raise a Dispute</h1>
          <p>Report your payment issue and let our support team help you.</p>
        </div>

        <div className="customer-header-icon">💬</div>
      </div>

      {/* Information Cards */}
      <div className="customer-info-cards">

        <div className="customer-info-card">
          <div className="customer-info-icon blue">🛡️</div>
          <div>
            <h3>Secure Process</h3>
            <p>Your information is handled securely.</p>
          </div>
        </div>

        <div className="customer-info-card">
          <div className="customer-info-icon green">⏱️</div>
          <div>
            <h3>Quick Resolution</h3>
            <p>Our team will review your complaint.</p>
          </div>
        </div>

        <div className="customer-info-card">
          <div className="customer-info-icon purple">📋</div>
          <div>
            <h3>Track Dispute</h3>
            <p>Keep your dispute ID for future reference.</p>
          </div>
        </div>

      </div>

      {/* Success Message */}
      {success && (
        <div className="customer-success">
          <span>✓</span>
          Your dispute has been submitted successfully!
        </div>
      )}

      {/* Main Form */}
      <div className="customer-form-container">

        <div className="customer-form-heading">
          <div>
            <h2>Payment Dispute Form</h2>
            <p>Fill in the details below to raise your complaint.</p>
          </div>

          <span className="customer-required">* Required fields</span>
        </div>

        <form onSubmit={handleSubmit}>

          {/* Customer Details */}
          <div className="customer-section">
            <h3>
              <span>01</span>
              Customer Information
            </h3>

            <div className="customer-form-grid">

              <div className="customer-field">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="customerName"
                  placeholder="Enter your full name"
                  value={formData.customerName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="customer-field">
                <label>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  placeholder="example@gmail.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="customer-field">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  pattern="[0-9]{10}"
                  maxLength="10"
                  required
                />
              </div>

            </div>
          </div>

          {/* Transaction Details */}
          <div className="customer-section">

            <h3>
              <span>02</span>
              Transaction Information
            </h3>

            <div className="customer-form-grid">

              <div className="customer-field">
                <label>Transaction ID *</label>
                <input
                  type="text"
                  name="transactionId"
                  placeholder="Enter transaction ID"
                  value={formData.transactionId}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="customer-field">
                <label>Transaction Amount (₹) *</label>
                <input
                  type="number"
                  name="amount"
                  placeholder="Enter amount"
                  min="1"
                  step="0.01"
                  value={formData.amount}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="customer-field">
                <label>Payment Method *</label>
                <select
                  name="paymentMethod"
                  value={formData.paymentMethod}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select payment method</option>
                  <option value="UPI">UPI</option>
                  <option value="Debit Card">Debit Card</option>
                  <option value="Credit Card">Credit Card</option>
                  <option value="Net Banking">Net Banking</option>
                  <option value="Wallet">Mobile Wallet</option>
                </select>
              </div>

            </div>
          </div>

          {/* Dispute Details */}
          <div className="customer-section">

            <h3>
              <span>03</span>
              Dispute Information
            </h3>

            <div className="customer-field">
              <label>Dispute Category *</label>

              <select
                name="disputeType"
                value={formData.disputeType}
                onChange={handleChange}
                required
              >
                <option value="">Select your problem</option>
                <option value="Money Debited but Not Credited">
                  Money Debited but Not Credited
                </option>
                <option value="Failed UPI Transaction">
                  Failed UPI Transaction
                </option>
                <option value="Incorrect Amount Deducted">
                  Incorrect Amount Deducted
                </option>
                <option value="Duplicate Payment">
                  Duplicate Payment
                </option>
                <option value="Unauthorized Transaction">
                  Unauthorized Transaction
                </option>
                <option value="Refund Not Received">
                  Refund Not Received
                </option>
                <option value="Other Payment Issue">
                  Other Payment Issue
                </option>
              </select>
            </div>

            <div className="customer-field customer-description">
              <label>Describe Your Problem *</label>

              <textarea
                name="description"
                placeholder="Explain what happened with your transaction..."
                value={formData.description}
                onChange={handleChange}
                rows="5"
                required
              />
            </div>

          </div>

          {/* Upload Evidence */}
          <div className="customer-section">

            <h3>
              <span>04</span>
              Supporting Documents
            </h3>

            <div className="customer-upload">

              <div className="upload-icon">📎</div>

              <label htmlFor="customer-file">
                Upload Payment Screenshot
              </label>

              <p>Attach your transaction screenshot or payment receipt.</p>

              <input
                id="customer-file"
                type="file"
                accept="image/png,image/jpeg,image/jpg,application/pdf"
                onChange={(e) => setFile(e.target.files[0])}
              />

              {file && (
                <div className="customer-file-name">
                  ✓ {file.name}
                </div>
              )}

              <small>Accepted formats: JPG, PNG, PDF (Maximum 5 MB)</small>

            </div>

          </div>

          {/* Terms */}
          <div className="customer-terms">
            <input type="checkbox" id="customer-agreement" required />

            <label htmlFor="customer-agreement">
              I confirm that the information provided above is accurate
              and correct.
            </label>
          </div>

          {/* Buttons */}
          <div className="customer-form-actions">

            <button
              type="button"
              className="customer-reset-btn"
              onClick={() => {
                setFormData({
                  customerName: "",
                  email: "",
                  phone: "",
                  transactionId: "",
                  amount: "",
                  paymentMethod: "",
                  disputeType: "",
                  description: "",
                });
                setFile(null);
                setSuccess(false);
              }}
            >
              Clear Form
            </button>

            <button type="submit" className="customer-submit-btn">
              Submit Dispute →
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default Customers;