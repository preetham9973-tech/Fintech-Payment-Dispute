import { useState } from "react";
import {
  Search,
  MessageCircle,
  Mail,
  Phone,
  CreditCard,
  ShieldCheck,
  Wallet,
  FileText,
  ChevronDown,
  ChevronUp,
  Headphones,
  ArrowUpRight,
  CircleHelp,
  Clock,
  Send,
} from "lucide-react";

import "../Styles/Help.css";

const helpCategories = [
  {
    icon: <CreditCard />,
    title: "Payments",
    description: "Payment issues and transaction help",
    color: "help-purple",
  },
  {
    icon: <Wallet />,
    title: "Refunds",
    description: "Refund status and processing",
    color: "help-blue",
  },
  {
    icon: <ShieldCheck />,
    title: "Security",
    description: "Account security and protection",
    color: "help-green",
  },
  {
    icon: <FileText />,
    title: "Disputes",
    description: "Manage and track disputes",
    color: "help-orange",
  },
];

const faqs = [
  {
    question: "How can I track my payment transaction?",
    answer:
      "Navigate to the Transactions page from the sidebar. You can view transaction IDs, payment amounts, dates, payment methods, and transaction statuses.",
  },
  {
    question: "What should I do if my payment fails?",
    answer:
      "First, check your transaction history. If the amount was deducted but the payment failed, create a dispute with the transaction ID and supporting details.",
  },
  {
    question: "How can I raise a payment dispute?",
    answer:
      "Open the Disputes section from the sidebar, click Raise New Dispute, enter the transaction details, select the dispute reason, and submit your request.",
  },
  {
    question: "How long does a refund take?",
    answer:
      "Refund processing times depend on the payment method and financial institution. You can check the refund status through your transaction or dispute details.",
  },
  {
    question: "How can I update my account information?",
    answer:
      "Navigate to the Settings section to manage your profile information and account preferences.",
  },
  {
    question: "How can I contact customer support?",
    answer:
      "You can contact the support team using the email, phone, or message options available in the Help Center.",
  },
];

function Help() {
  const [search, setSearch] = useState("");
  const [activeFAQ, setActiveFAQ] = useState(0);

  const filteredFAQs = faqs.filter((faq) =>
    faq.question.toLowerCase().includes(search.toLowerCase())
  );

  const [contact, setContact] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleContact = (e) => {
    e.preventDefault();

    alert("Your support request has been submitted successfully!");

    setContact({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="help-page">

      {/* Header */}
      <div className="help-header">
        <div>
          <h1>Help Center</h1>
          <p>We're here to help you with your payment experience.</p>
        </div>

        <div className="help-header-icon">
          <Headphones size={25} />
        </div>
      </div>

      {/* Hero Section */}
      <div className="help-hero">
        <div className="help-hero-content">
          <span className="help-tag">PAYFLOW SUPPORT</span>

          <h2>How can we help you today?</h2>

          <p>
            Our support team is available to help you.
          </p>

          <div className="help-search">
            <Search size={20} />

            <input
              type="text"
              placeholder="Search for help..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="help-hero-icon">
          <MessageCircle size={100} />
        </div>
      </div>

      {/* Help Categories */}
      <section className="help-section">
        <div className="help-section-heading">
          <div>
            <h2>Browse Help Categories</h2>
            <p>Choose a category to find relevant information.</p>
          </div>
        </div>

        <div className="help-categories">
          {helpCategories.map((category, index) => (
            <div className="help-category-card" key={index}>
              <div className={`help-category-icon ${category.color}`}>
                {category.icon}
              </div>

              <h3>{category.title}</h3>
              <p>{category.description}</p>

              <button
                className="help-category-link"
                onClick={() => setSearch(category.title)}
              >
                Explore <ArrowUpRight size={15} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="help-section">
        <div className="help-section-heading">
          <div>
            <h2>Frequently Asked Questions</h2>
            <p>Quick answers to common questions.</p>
          </div>

          <CircleHelp size={24} color="#6366f1" />
        </div>

        <div className="faq-container">
          {filteredFAQs.map((faq, index) => (
            <div className="faq-item" key={index}>
              <button
                className="faq-question"
                onClick={() =>
                  setActiveFAQ(activeFAQ === index ? -1 : index)
                }
              >
                <span>{faq.question}</span>

                {activeFAQ === index ? (
                  <ChevronUp size={20} />
                ) : (
                  <ChevronDown size={20} />
                )}
              </button>

              {activeFAQ === index && (
                <div className="faq-answer">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}

          {filteredFAQs.length === 0 && (
            <p className="no-faq">
              No matching questions found. Try another search.
            </p>
          )}
        </div>
      </section>

      {/* Contact Support */}
      <section className="help-section">
        <div className="help-section-heading">
          <div>
            <h2>Contact Support</h2>
            <p>Still need assistance? Get in touch with our team.</p>
          </div>
        </div>

        <div className="help-contact-grid">

          {/* Contact Information */}
          <div className="help-contact-info">
            <h3>We're always ready to help!</h3>

            <p>
              Our support team is available to assist you with
              payments, refunds, disputes and account-related questions.
            </p>

            <div className="contact-detail">
              <div className="contact-detail-icon">
                <Mail size={20} />
              </div>

              <div>
                <span>Email Support</span>
                <h4>support@payflow.com</h4>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-detail-icon">
                <Phone size={20} />
              </div>

              <div>
                <span>Phone Support</span>
                <h4>+91 98765 43210</h4>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-detail-icon">
                <Clock size={20} />
              </div>

              <div>
                <span>Working Hours</span>
                <h4>Mon - Sat, 9 AM - 6 PM</h4>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="help-contact-form">
            <h3>Send us a message</h3>

            <form onSubmit={handleContact}>
              <div className="help-form-row">
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  value={contact.name}
                  onChange={(e) =>
                    setContact({ ...contact, name: e.target.value })
                  }
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  required
                  value={contact.email}
                  onChange={(e) =>
                    setContact({ ...contact, email: e.target.value })
                  }
                />
              </div>

              <input
                type="text"
                placeholder="Subject"
                required
                value={contact.subject}
                onChange={(e) =>
                  setContact({ ...contact, subject: e.target.value })
                }
              />

              <textarea
                placeholder="Describe your issue..."
                rows="5"
                required
                value={contact.message}
                onChange={(e) =>
                  setContact({ ...contact, message: e.target.value })
                }
              />

              <button type="submit" className="help-submit-btn">
                <Send size={17} />
                Send Message
              </button>
            </form>
          </div>

        </div>
      </section>

      {/* Bottom Support Banner */}
      <div className="help-bottom-banner">
        <div>
          <h3>Need immediate assistance?</h3>
          <p>Our support team is ready to help you.</p>
        </div>

        <div className="help-bottom-icon">
          <Headphones size={30} />
        </div>
      </div>

    </div>
  );
}

export default Help;