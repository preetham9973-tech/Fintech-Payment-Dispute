import { useState } from "react";
import "../Styles/Merchants.css";

const merchantData = [
  {
    id: "MER-1001",
    name: "Amazon India",
    email: "support@amazon.in",
    phone: "+91 9876543210",
    category: "E-Commerce",
    transactions: 1250,
    amount: 450000,
    status: "Active",
  },
  {
    id: "MER-1002",
    name: "Flipkart",
    email: "help@flipkart.com",
    phone: "+91 9876543211",
    category: "Online Shopping",
    transactions: 980,
    amount: 325000,
    status: "Active",
  },
  {
    id: "MER-1003",
    name: "Swiggy",
    email: "support@swiggy.in",
    phone: "+91 9876543212",
    category: "Food Delivery",
    transactions: 760,
    amount: 185000,
    status: "Active",
  },
  {
    id: "MER-1004",
    name: "Zomato",
    email: "help@zomato.com",
    phone: "+91 9876543213",
    category: "Food Delivery",
    transactions: 650,
    amount: 150000,
    status: "Inactive",
  },
  {
    id: "MER-1005",
    name: "Myntra",
    email: "support@myntra.com",
    phone: "+91 9876543214",
    category: "Fashion",
    transactions: 540,
    amount: 210000,
    status: "Active",
  },
  {
    id: "MER-1006",
    name: "BookMyShow",
    email: "support@bookmyshow.com",
    phone: "+91 9876543215",
    category: "Entertainment",
    transactions: 420,
    amount: 95000,
    status: "Pending",
  },
  {
    id: "MER-1001",
    name: "Amazon India",
    email: "support@amazon.in",
    phone: "+91 9876543210",
    category: "E-Commerce",
    transactions: 1250,
    amount: 450000,
    status: "Active",
  },
  {
    id: "MER-1002",
    name: "Flipkart",
    email: "help@flipkart.com",
    phone: "+91 9876543211",
    category: "Online Shopping",
    transactions: 980,
    amount: 325000,
    status: "Active",
  },
  {
    id: "MER-1003",
    name: "Swiggy",
    email: "support@swiggy.in",
    phone: "+91 9876543212",
    category: "Food Delivery",
    transactions: 760,
    amount: 185000,
    status: "Active",
  },
  {
    id: "MER-1004",
    name: "Zomato",
    email: "help@zomato.com",
    phone: "+91 9876543213",
    category: "Food Delivery",
    transactions: 650,
    amount: 150000,
    status: "Inactive",
  },
  {
    id: "MER-1005",
    name: "Myntra",
    email: "support@myntra.com",
    phone: "+91 9876543214",
    category: "Fashion",
    transactions: 540,
    amount: 210000,
    status: "Active",
  },
  {
    id: "MER-1006",
    name: "BookMyShow",
    email: "support@bookmyshow.com",
    phone: "+91 9876543215",
    category: "Entertainment",
    transactions: 420,
    amount: 95000,
    status: "Pending",
  },
  {
    id: "MER-1007",
    name: "Reliance Digital",
    email: "care@reliancedigital.in",
    phone: "+91 9876543216",
    category: "Electronics",
    transactions: 890,
    amount: 520000,
    status: "Active",
  },
  {
    id: "MER-1008",
    name: "BigBasket",
    email: "support@bigbasket.com",
    phone: "+91 9876543217",
    category: "Groceries",
    transactions: 730,
    amount: 175000,
    status: "Active",
  },
  {
    id: "MER-1009",
    name: "Ajio",
    email: "help@ajio.com",
    phone: "+91 9876543218",
    category: "Fashion",
    transactions: 610,
    amount: 195000,
    status: "Pending",
  },
  {
    id: "MER-1010",
    name: "Paytm Mall",
    email: "support@paytmmall.com",
    phone: "+91 9876543219",
    category: "E-Commerce",
    transactions: 470,
    amount: 145000,
    status: "Active",
  },
  {
    id: "MER-1011",
    name: "Meesho",
    email: "support@meesho.com",
    phone: "+91 9876543220",
    category: "Online Shopping",
    transactions: 920,
    amount: 285000,
    status: "Active",
  },
  {
    id: "MER-1012",
    name: "Nykaa",
    email: "support@nykaa.com",
    phone: "+91 9876543221",
    category: "Beauty",
    transactions: 380,
    amount: 125000,
    status: "Inactive",
  },
  {
    id: "MER-1013",
    name: "Tata Cliq",
    email: "care@tatacliq.com",
    phone: "+91 9876543222",
    category: "E-Commerce",
    transactions: 560,
    amount: 240000,
    status: "Active",
  },
  {
    id: "MER-1014",
    name: "Dominos India",
    email: "support@dominos.co.in",
    phone: "+91 9876543223",
    category: "Food Delivery",
    transactions: 840,
    amount: 165000,
    status: "Active",
  },
  {
    id: "MER-1015",
    name: "KFC India",
    email: "care@kfc.co.in",
    phone: "+91 9876543224",
    category: "Restaurant",
    transactions: 690,
    amount: 135000,
    status: "Pending",
  },
  {
    id: "MER-1016",
    name: "MakeMyTrip",
    email: "support@makemytrip.com",
    phone: "+91 9876543225",
    category: "Travel",
    transactions: 350,
    amount: 420000,
    status: "Active",
  },
  {
    id: "MER-1017",
    name: "Goibibo",
    email: "help@goibibo.com",
    phone: "+91 9876543226",
    category: "Travel",
    transactions: 290,
    amount: 310000,
    status: "Inactive",
  },
  {
    id: "MER-1018",
    name: "Uber India",
    email: "support@uber.com",
    phone: "+91 9876543227",
    category: "Transportation",
    transactions: 1100,
    amount: 265000,
    status: "Active",
  },
  {
    id: "MER-1019",
    name: "Ola Cabs",
    email: "support@olacabs.com",
    phone: "+91 9876543228",
    category: "Transportation",
    transactions: 870,
    amount: 220000,
    status: "Active",
  },
  {
    id: "MER-1020",
    name: "Cult.fit",
    email: "support@cult.fit",
    phone: "+91 9876543229",
    category: "Fitness",
    transactions: 240,
    amount: 85000,
    status: "Pending",
  },
  {
    id: "MER-1021",
    name: "Croma",
    email: "care@croma.com",
    phone: "+91 9876543230",
    category: "Electronics",
    transactions: 510,
    amount: 380000,
    status: "Active",
  },
  {
    id: "MER-1022",
    name: "Decathlon India",
    email: "support@decathlon.in",
    phone: "+91 9876543231",
    category: "Sports",
    transactions: 430,
    amount: 175000,
    status: "Active",
  },
  {
    id: "MER-1023",
    name: "Pepperfry",
    email: "support@pepperfry.com",
    phone: "+91 9876543232",
    category: "Furniture",
    transactions: 190,
    amount: 290000,
    status: "Inactive",
  },
  {
    id: "MER-1024",
    name: "Urban Company",
    email: "help@urbancompany.com",
    phone: "+91 9876543233",
    category: "Home Services",
    transactions: 620,
    amount: 155000,
    status: "Active",
  },
  {
    id: "MER-1025",
    name: "FirstCry",
    email: "support@firstcry.com",
    phone: "+91 9876543234",
    category: "Baby Products",
    transactions: 390,
    amount: 145000,
    status: "Pending",
  },
  {
    id: "MER-1026",
    name: "Lenskart",
    email: "support@lenskart.com",
    phone: "+91 9876543235",
    category: "Eyewear",
    transactions: 480,
    amount: 205000,
    status: "Active",
  },
  {
    id: "MER-1027",
    name: "PVR Cinemas",
    email: "support@pvrcinemas.com",
    phone: "+91 9876543236",
    category: "Entertainment",
    transactions: 320,
    amount: 115000,
    status: "Active",
  },
  {
    id: "MER-1028",
    name: "HealthKart",
    email: "support@healthkart.com",
    phone: "+91 9876543237",
    category: "Health & Wellness",
    transactions: 270,
    amount: 98000,
    status: "Inactive",
  },
  {
    id: "MER-1029",
    name: "Westside",
    email: "support@westside.com",
    phone: "+91 9876543238",
    category: "Fashion",
    transactions: 590,
    amount: 230000,
    status: "Active",
  },
  {
    id: "MER-1030",
    name: "JioMart",
    email: "support@jiomart.com",
    phone: "+91 9876543239",
    category: "Groceries",
    transactions: 1050,
    amount: 350000,
    status: "Pending",
  },
];

function Merchant() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [merchants, setMerchants] = useState(merchantData);
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    category: "",
  });

  const filteredMerchants = merchants.filter((merchant) => {
    const matchesSearch =
      merchant.name.toLowerCase().includes(search.toLowerCase()) ||
      merchant.id.toLowerCase().includes(search.toLowerCase()) ||
      merchant.email.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || merchant.status === filter;

    return matchesSearch && matchesFilter;
  });

  const totalTransactions = merchants.reduce(
    (total, merchant) => total + merchant.transactions,
    0
  );

  const totalAmount = merchants.reduce(
    (total, merchant) => total + merchant.amount,
    0
  );

  const activeMerchants = merchants.filter(
    (merchant) => merchant.status === "Active"
  ).length;

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddMerchant = (e) => {
    e.preventDefault();

    const newMerchant = {
      id: `MER-${Date.now().toString().slice(-6)}`,
      ...formData,
      transactions: 0,
      amount: 0,
      status: "Pending",
    };

    setMerchants([...merchants, newMerchant]);

    setFormData({
      name: "",
      email: "",
      phone: "",
      category: "",
    });

    setShowForm(false);
  };

  const updateStatus = (id, newStatus) => {
    setMerchants((previous) =>
      previous.map((merchant) =>
        merchant.id === id
          ? { ...merchant, status: newStatus }
          : merchant
      )
    );
  };

  return (
    <div className="merchant-page">
      <div className="merchant-header">
        <div>
          <h1>Merchant Management</h1>
          <p>Manage and monitor all registered merchants.</p>
        </div>

        <button
          className="add-merchant-btn"
          onClick={() => setShowForm(!showForm)}
        >
          + Add Merchant
        </button>
      </div>

      {/* Statistics */}
      <div className="merchant-stats">
        <div className="merchant-stat-card">
          <div className="stat-icon purple">🏪</div>
          <div>
            <p>Total Merchants</p>
            <h2>{merchants.length}</h2>
          </div>
        </div>

        <div className="merchant-stat-card">
          <div className="stat-icon green">✓</div>
          <div>
            <p>Active Merchants</p>
            <h2>{activeMerchants}</h2>
          </div>
        </div>

        <div className="merchant-stat-card">
          <div className="stat-icon blue">💳</div>
          <div>
            <p>Total Transactions</p>
            <h2>{totalTransactions.toLocaleString("en-IN")}</h2>
          </div>
        </div>

        <div className="merchant-stat-card">
          <div className="stat-icon orange">₹</div>
          <div>
            <p>Total Transaction Value</p>
            <h2>₹{totalAmount.toLocaleString("en-IN")}</h2>
          </div>
        </div>
      </div>

      {/* Add Merchant Form */}
      {showForm && (
        <form className="merchant-form" onSubmit={handleAddMerchant}>
          <h2>Register New Merchant</h2>

          <div className="merchant-form-grid">
            <input
              type="text"
              name="name"
              placeholder="Merchant Name"
              value={formData.name}
              onChange={handleInputChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleInputChange}
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleInputChange}
              required
            />

            <select
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              required
            >
              <option value="">Select Category</option>
              <option value="E-Commerce">E-Commerce</option>
              <option value="Food Delivery">Food Delivery</option>
              <option value="Fashion">Fashion</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Retail">Retail</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <button type="submit" className="save-merchant-btn">
            Register Merchant
          </button>
        </form>
      )}

      {/* Merchant Table */}
      <div className="merchant-table-container">
        <div className="merchant-table-header">
          <div>
            <h2>All Merchants</h2>
            <p>View and manage merchant accounts</p>
          </div>

          <div className="merchant-controls">
            <input
              type="text"
              placeholder="Search merchant..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
        </div>

        <div className="merchant-table-scroll">
          <table className="merchant-table">
            <thead>
              <tr>
                <th>Merchant</th>
                <th>Merchant ID</th>
                <th>Category</th>
                <th>Transactions</th>
                <th>Total Amount</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredMerchants.length > 0 ? (
                filteredMerchants.map((merchant) => (
                  <tr key={merchant.id}>
                    <td>
                      <div className="merchant-info">
                        <div className="merchant-avatar">
                          {merchant.name.charAt(0).toUpperCase()}
                        </div>

                        <div>
                          <strong>{merchant.name}</strong>
                          <span>{merchant.email}</span>
                        </div>
                      </div>
                    </td>

                    <td>{merchant.id}</td>
                    <td>{merchant.category}</td>
                    <td>{merchant.transactions.toLocaleString("en-IN")}</td>
                    <td>₹{merchant.amount.toLocaleString("en-IN")}</td>

                    <td>
                      <span
                        className={`merchant-status ${merchant.status.toLowerCase()}`}
                      >
                        {merchant.status}
                      </span>
                    </td>

                    <td>
                      <select
                        className="merchant-action"
                        value={merchant.status}
                        onChange={(e) =>
                          updateStatus(merchant.id, e.target.value)
                        }
                      >
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                        <option value="Pending">Pending</option>
                      </select>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="no-merchants">
                    No merchants found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Merchant;