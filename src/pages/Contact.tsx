import React, { useState } from "react";

const Contact: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setError("Please fill in all fields.");
      return;
    }
    setError(null);
    setSubmitted(true);
    // Here you would send the data to your backend or email service
  };

  return (
    <div style={{ maxWidth: 480, margin: "2rem auto", background: "#181818", padding: "2rem", borderRadius: 10, color: "#fff" }}>
      <h1>Contact Us</h1>
      {submitted ? (
        <div style={{ color: "#1da1f2", marginTop: "1rem" }}>
          Thank you for contacting us! We'll get back to you soon.
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <label>
            Name
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ width: "100%", padding: "0.7rem", borderRadius: 6, border: "1px solid #333", background: "#222", color: "#fff", marginTop: 4 }}
              required
            />
          </label>
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ width: "100%", padding: "0.7rem", borderRadius: 6, border: "1px solid #333", background: "#222", color: "#fff", marginTop: 4 }}
              required
            />
          </label>
          <label>
            Message
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={5}
              style={{ width: "100%", padding: "0.7rem", borderRadius: 6, border: "1px solid #333", background: "#222", color: "#fff", marginTop: 4, resize: "vertical" }}
              required
            />
          </label>
          {error && <div style={{ color: "red" }}>{error}</div>}
          <button
            type="submit"
            style={{
              background: "#1da1f2",
              color: "#181818",
              border: "none",
              borderRadius: 6,
              padding: "0.8rem 1.2rem",
              fontSize: "1.1rem",
              fontWeight: 700,
              cursor: "pointer",
              transition: "background 0.2s, color 0.2s",
            }}
          >
            Send Message
          </button>
        </form>
      )}
    </div>
  );
};

export default Contact;
