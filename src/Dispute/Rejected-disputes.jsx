import { useState } from "react";
import "../Styles/Rejected-disputes.css";

function RejectedDisputes() {
  const [search, setSearch] = useState("");

  const rejectedDisputes = [
  {id: "DSP-1001",customer: "Rahul Sharma",email: "rahul@gmail.com",transaction: "TXN-785421",amount: "₹2,500",date: "24 Nov 2026",reason: "Invalid Transaction Proof",status: "Rejected",},
  {id: "DSP-1002",customer: "Priya Kumar",email: "priya@gmail.com",transaction: "TXN-785422",amount: "₹1,200",date: "22 Nov 2026",reason: "Duplicate Dispute",status: "Rejected",},
  {id: "DSP-1003", customer: "Arun Reddy", email: "arun@gmail.com",transaction: "TXN-785423",amount: "₹5,000",date: "20 Nov 2026",reason: "Transaction Successfully Completed",status: "Rejected",},
  {id: "DSP-1004", customer: "Sneha Patel",email: "sneha@gmail.com",transaction: "TXN-785424",amount: "₹3,500",date: "18 Nov 2026",reason: "Insufficient Evidence",status: "Rejected",},
  { id: "DSP-1005",customer: "Vikram Singh",email: "vikram@gmail.com",transaction: "TXN-785425",amount: "₹800",date: "15 Nov 2026",reason: "Dispute Raised After Deadline",status: "Rejected",},
  { id: "DSP-1001", customer: "Rahul Sharma", email: "rahul@gmail.com", transaction: "TXN-785421", amount: "₹2,500", date: "24 Nov 2026", reason: "Invalid Transaction Proof", status: "Rejected" },
  { id: "DSP-1002", customer: "Priya Kumar", email: "priya@gmail.com", transaction: "TXN-785422", amount: "₹1,200", date: "23 Nov 2026", reason: "Duplicate Dispute", status: "Rejected" },
  { id: "DSP-1003", customer: "Arun Reddy", email: "arun@gmail.com", transaction: "TXN-785423", amount: "₹5,000", date: "22 Nov 2026", reason: "Transaction Successfully Completed", status: "Rejected" },
  { id: "DSP-1004", customer: "Sneha Patel", email: "sneha@gmail.com", transaction: "TXN-785424", amount: "₹3,500", date: "21 Nov 2026", reason: "Insufficient Evidence", status: "Rejected" },
  { id: "DSP-1005", customer: "Vikram Singh", email: "vikram@gmail.com", transaction: "TXN-785425", amount: "₹800", date: "20 Nov 2026", reason: "Dispute Raised After Deadline", status: "Rejected" },
  { id: "DSP-1006", customer: "Ananya Rao", email: "ananya@gmail.com", transaction: "TXN-785426", amount: "₹4,200", date: "19 Nov 2026", reason: "Invalid Transaction Proof", status: "Rejected" },
  { id: "DSP-1007", customer: "Karan Mehta", email: "karan@gmail.com", transaction: "TXN-785427", amount: "₹1,750", date: "18 Nov 2026", reason: "Duplicate Dispute", status: "Rejected" },
  { id: "DSP-1008", customer: "Divya Nair", email: "divya@gmail.com", transaction: "TXN-785428", amount: "₹6,000", date: "17 Nov 2026", reason: "Transaction Successfully Completed", status: "Rejected" },
  { id: "DSP-1009", customer: "Rohit Verma", email: "rohit@gmail.com", transaction: "TXN-785429", amount: "₹950", date: "16 Nov 2026", reason: "Insufficient Evidence", status: "Rejected" },
  { id: "DSP-1010", customer: "Meera Joshi", email: "meera@gmail.com", transaction: "TXN-785430", amount: "₹2,800", date: "15 Nov 2026", reason: "Incorrect Transaction Details", status: "Rejected" },

  { id: "DSP-1011", customer: "Amit Desai", email: "amit@gmail.com", transaction: "TXN-785431", amount: "₹3,200", date: "14 Nov 2026", reason: "Duplicate Dispute", status: "Rejected" },
  { id: "DSP-1012", customer: "Pooja Shah", email: "pooja@gmail.com", transaction: "TXN-785432", amount: "₹1,500", date: "13 Nov 2026", reason: "Invalid Transaction Proof", status: "Rejected" },
  { id: "DSP-1013", customer: "Suresh Kumar", email: "suresh@gmail.com", transaction: "TXN-785433", amount: "₹7,500", date: "12 Nov 2026", reason: "Insufficient Evidence", status: "Rejected" },
  { id: "DSP-1014", customer: "Neha Gupta", email: "neha@gmail.com", transaction: "TXN-785434", amount: "₹2,100", date: "11 Nov 2026", reason: "Dispute Raised After Deadline", status: "Rejected" },
  { id: "DSP-1015", customer: "Manoj Pillai", email: "manoj@gmail.com", transaction: "TXN-785435", amount: "₹900", date: "10 Nov 2026", reason: "Incorrect Transaction Details", status: "Rejected" },
  { id: "DSP-1016", customer: "Kavya Shetty", email: "kavya@gmail.com", transaction: "TXN-785436", amount: "₹4,800", date: "09 Nov 2026", reason: "Transaction Successfully Completed", status: "Rejected" },
  { id: "DSP-1017", customer: "Aditya Rao", email: "aditya@gmail.com", transaction: "TXN-785437", amount: "₹1,100", date: "08 Nov 2026", reason: "Duplicate Dispute", status: "Rejected" },
  { id: "DSP-1018", customer: "Isha Malhotra", email: "isha@gmail.com", transaction: "TXN-785438", amount: "₹3,900", date: "07 Nov 2026", reason: "Insufficient Evidence", status: "Rejected" },
  { id: "DSP-1019", customer: "Nikhil Jain", email: "nikhil@gmail.com", transaction: "TXN-785439", amount: "₹2,600", date: "06 Nov 2026", reason: "Invalid Transaction Proof", status: "Rejected" },
  { id: "DSP-1020", customer: "Swati Menon", email: "swati@gmail.com", transaction: "TXN-785440", amount: "₹5,500", date: "05 Nov 2026", reason: "Dispute Raised After Deadline", status: "Rejected" },

  { id: "DSP-1021", customer: "Deepak Yadav", email: "deepak@gmail.com", transaction: "TXN-785441", amount: "₹1,800", date: "04 Nov 2026", reason: "Incorrect Transaction Details", status: "Rejected" },
  { id: "DSP-1022", customer: "Aishwarya Das", email: "aishwarya@gmail.com", transaction: "TXN-785442", amount: "₹6,700", date: "03 Nov 2026", reason: "Duplicate Dispute", status: "Rejected" },
  { id: "DSP-1023", customer: "Ramesh Gowda", email: "ramesh@gmail.com", transaction: "TXN-785443", amount: "₹2,300", date: "02 Nov 2026", reason: "Transaction Successfully Completed", status: "Rejected" },
  { id: "DSP-1024", customer: "Tanya Kapoor", email: "tanya@gmail.com", transaction: "TXN-785444", amount: "₹950", date: "01 Nov 2026", reason: "Insufficient Evidence", status: "Rejected" },
  { id: "DSP-1025", customer: "Harish Babu", email: "harish@gmail.com", transaction: "TXN-785445", amount: "₹4,100", date: "31 Oct 2026", reason: "Invalid Transaction Proof", status: "Rejected" },
  { id: "DSP-1026", customer: "Nandini Rao", email: "nandini@gmail.com", transaction: "TXN-785446", amount: "₹1,650", date: "30 Oct 2026", reason: "Dispute Raised After Deadline", status: "Rejected" },
  { id: "DSP-1027", customer: "Sanjay Mishra", email: "sanjay@gmail.com", transaction: "TXN-785447", amount: "₹8,000", date: "29 Oct 2026", reason: "Duplicate Dispute", status: "Rejected" },
  { id: "DSP-1028", customer: "Riya Fernandes", email: "riya@gmail.com", transaction: "TXN-785448", amount: "₹2,750", date: "28 Oct 2026", reason: "Incorrect Transaction Details", status: "Rejected" },
  { id: "DSP-1029", customer: "Varun Kumar", email: "varun@gmail.com", transaction: "TXN-785449", amount: "₹3,600", date: "27 Oct 2026", reason: "Insufficient Evidence", status: "Rejected" },
  { id: "DSP-1030", customer: "Shreya Iyer", email: "shreya@gmail.com", transaction: "TXN-785450", amount: "₹1,250", date: "26 Oct 2026", reason: "Transaction Successfully Completed", status: "Rejected" },

  { id: "DSP-1031", customer: "Ajay Kumar", email: "ajay@gmail.com", transaction: "TXN-785451", amount: "₹5,200", date: "25 Oct 2026", reason: "Invalid Transaction Proof", status: "Rejected" },
  { id: "DSP-1032", customer: "Monica Paul", email: "monica@gmail.com", transaction: "TXN-785452", amount: "₹2,400", date: "24 Oct 2026", reason: "Duplicate Dispute", status: "Rejected" },
  { id: "DSP-1033", customer: "Prakash Hegde", email: "prakash@gmail.com", transaction: "TXN-785453", amount: "₹900", date: "23 Oct 2026", reason: "Insufficient Evidence", status: "Rejected" },
  { id: "DSP-1034", customer: "Simran Kaur", email: "simran@gmail.com", transaction: "TXN-785454", amount: "₹7,200", date: "22 Oct 2026", reason: "Dispute Raised After Deadline", status: "Rejected" },
  { id: "DSP-1035", customer: "Mohit Agarwal", email: "mohit@gmail.com", transaction: "TXN-785455", amount: "₹3,300", date: "21 Oct 2026", reason: "Incorrect Transaction Details", status: "Rejected" },
  { id: "DSP-1036", customer: "Lavanya Reddy", email: "lavanya@gmail.com", transaction: "TXN-785456", amount: "₹1,450", date: "20 Oct 2026", reason: "Transaction Successfully Completed", status: "Rejected" },
  { id: "DSP-1037", customer: "Abhishek Roy", email: "abhishek@gmail.com", transaction: "TXN-785457", amount: "₹6,500", date: "19 Oct 2026", reason: "Invalid Transaction Proof", status: "Rejected" },
  { id: "DSP-1038", customer: "Pallavi Naidu", email: "pallavi@gmail.com", transaction: "TXN-785458", amount: "₹2,200", date: "18 Oct 2026", reason: "Duplicate Dispute", status: "Rejected" },
  { id: "DSP-1039", customer: "Gaurav Sinha", email: "gaurav@gmail.com", transaction: "TXN-785459", amount: "₹4,700", date: "17 Oct 2026", reason: "Insufficient Evidence", status: "Rejected" },
  { id: "DSP-1040", customer: "Anjali Verma", email: "anjali@gmail.com", transaction: "TXN-785460", amount: "₹1,000", date: "16 Oct 2026", reason: "Dispute Raised After Deadline", status: "Rejected" },

  { id: "DSP-1041", customer: "Suraj Patil", email: "suraj@gmail.com", transaction: "TXN-785461", amount: "₹3,800", date: "15 Oct 2026", reason: "Incorrect Transaction Details", status: "Rejected" },
  { id: "DSP-1042", customer: "Diya Sharma", email: "diya@gmail.com", transaction: "TXN-785462", amount: "₹2,650", date: "14 Oct 2026", reason: "Invalid Transaction Proof", status: "Rejected" },
  { id: "DSP-1043", customer: "Naveen Kumar", email: "naveen@gmail.com", transaction: "TXN-785463", amount: "₹5,900", date: "13 Oct 2026", reason: "Transaction Successfully Completed", status: "Rejected" },
  { id: "DSP-1044", customer: "Sakshi Jain", email: "sakshi@gmail.com", transaction: "TXN-785464", amount: "₹1,750", date: "12 Oct 2026", reason: "Duplicate Dispute", status: "Rejected" },
  { id: "DSP-1045", customer: "Kishore Rao", email: "kishore@gmail.com", transaction: "TXN-785465", amount: "₹4,300", date: "11 Oct 2026", reason: "Insufficient Evidence", status: "Rejected" },
  ];

  const filteredDisputes = rejectedDisputes.filter((item) =>
    `${item.id} ${item.customer} ${item.transaction}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const totalAmount = rejectedDisputes.reduce(
    (total, item) =>
      total + Number(item.amount.replace(/[₹,]/g, "")),
    0
  );

  return (
    <div className="rejected-page">

      {/* Header */}
      <div className="rejected-header">
        <div>
          <h1>Rejected Disputes</h1>
          <p>Review and manage all rejected payment disputes.</p>
        </div>

        <div className="rejected-header-icon">✕</div>
      </div>

      {/* Statistics */}
      <div className="rejected-stats">

        <div className="rejected-stat-card">
          <div className="stat-icon red">✕</div>
          <div>
            <p>Total Rejected</p>
            <h2>{rejectedDisputes.length}</h2>
            <span>All rejected disputes</span>
          </div>
        </div>

        <div className="rejected-stat-card">
          <div className="stat-icon orange">₹</div>
          <div>
            <p>Rejected Amount</p>
            <h2>₹{totalAmount.toLocaleString("en-IN")}</h2>
            <span>Total disputed value</span>
          </div>
        </div>

        <div className="rejected-stat-card">
          <div className="stat-icon purple">!</div>
          <div>
            <p>Latest Rejection</p>
            <h2>24 Nov</h2>
            <span>Most recent decision</span>
          </div>
        </div>

      </div>

      {/* Table Section */}
      <div className="rejected-table-container">

        <div className="rejected-table-header">
          <div>
            <h2>Rejected Transactions</h2>
            <p>Details of disputes that were not approved.</p>
          </div>

          <input
            type="text"
            placeholder="Search disputes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rejected-search"
          />
        </div>

        <div className="rejected-table-wrapper">
          <table className="rejected-table">

            <thead>
              <tr>
                <th>Dispute ID</th>
                <th>Customer</th>
                <th>Transaction ID</th>
                <th>Amount</th>
                <th>Rejected Date</th>
                <th>Rejection Reason</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredDisputes.length > 0 ? (
                filteredDisputes.map((item) => (
                  <tr key={item.id}>
                    <td className="dispute-id">{item.id}</td>

                    <td>
                      <div className="customer-info">
                        <div className="customer-avatar">
                          {item.customer.charAt(0)}
                        </div>
                        <div>
                          <strong>{item.customer}</strong>
                          <small>{item.email}</small>
                        </div>
                      </div>
                    </td>

                    <td>{item.transaction}</td>

                    <td className="amount-text">{item.amount}</td>

                    <td>{item.date}</td>

                    <td>
                      <span className="rejection-reason">
                        {item.reason}
                      </span>
                    </td>

                    <td>
                      <span className="rejected-badge">
                        <span></span>
                        Rejected
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="no-disputes">
                    No rejected disputes found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

        <div className="rejected-footer">
          Showing {filteredDisputes.length} of {rejectedDisputes.length} disputes
        </div>

      </div>

    </div>
  );
}

export default RejectedDisputes;