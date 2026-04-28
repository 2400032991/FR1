import { useEffect, useState } from "react";

import { api } from "../lib/api";

export default function Report() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    type: "",
    customIssue: "",
    title: "",
    description: "",
  });
  const [reports, setReports] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem("safeHeavenUser");

    if (!savedUser) {
      setIsLoading(false);
      return;
    }

    const parsedUser = JSON.parse(savedUser);
    setCurrentUser(parsedUser);
    setForm((previous) => ({
      ...previous,
      name: parsedUser.name || "",
      email: parsedUser.email || "",
    }));

    api
      .getReports(parsedUser.id)
      .then((data) => setReports(data))
      .catch((error) => alert(error.message))
      .finally(() => setIsLoading(false));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!currentUser) {
      alert("Please login before submitting a report");
      return;
    }

    setIsSubmitting(true);

    try {
      const newReport = await api.createReport({
        ...form,
        userId: currentUser.id,
        createdAt: new Date().toLocaleString(),
      });

      setReports((previous) => [newReport, ...previous]);
      alert("Your report has been safely submitted");
      setForm((previous) => ({
        ...previous,
        phone: "",
        type: "",
        customIssue: "",
        title: "",
        description: "",
      }));
    } catch (error) {
      alert(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="container hero">
      <h1>Report an Issue</h1>
      <p style={{ color: "#6b5f68", maxWidth: "700px" }}>
        You can confidentially report your issue here. Your data is safe and visible only to you.
      </p>
      {!currentUser && (
        <p style={{ color: "#cc3c68", maxWidth: "700px" }}>
          Login first so your report can be saved to the backend and linked to your account.
        </p>
      )}

      <form
        onSubmit={handleSubmit}
        style={{
          background: "#ffeef4",
          padding: "24px",
          borderRadius: "22px",
          boxShadow: "var(--shadow)",
          marginTop: "20px",
          maxWidth: "600px",
        }}
      >
        <label className="label">Full Name</label>
        <input
          name="name"
          className="input"
          placeholder="Enter your full name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <label className="label" style={{ marginTop: "16px" }}>
          Email ID
        </label>
        <input
          name="email"
          type="email"
          className="input"
          placeholder="Enter your email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <label className="label" style={{ marginTop: "16px" }}>
          Phone Number
        </label>
        <input
          name="phone"
          className="input"
          placeholder="Enter your phone number"
          value={form.phone}
          onChange={handleChange}
          required
        />

        <label className="label" style={{ marginTop: "16px" }}>
          Issue Title
        </label>
        <input
          name="title"
          className="input"
          placeholder="Short title for your issue"
          value={form.title}
          onChange={handleChange}
          required
        />

        <label className="label" style={{ marginTop: "16px" }}>
          Type of Issue
        </label>
        <select
          name="type"
          className="input"
          value={form.type}
          onChange={handleChange}
          required
        >
          <option value="">Select</option>
          <option>Harassment</option>
          <option>Domestic Violence</option>
          <option>Abuse</option>
          <option>Cyber Threat</option>
          <option value="Other">Other</option>
        </select>

        {form.type === "Other" && (
          <>
            <label className="label" style={{ marginTop: "16px" }}>
              Specify Issue
            </label>
            <input
              name="customIssue"
              className="input"
              placeholder="Describe your issue type"
              value={form.customIssue}
              onChange={handleChange}
              required
            />
          </>
        )}

        <label className="label" style={{ marginTop: "16px" }}>
          Description
        </label>
        <textarea
          name="description"
          rows="5"
          className="input"
          placeholder="Describe what happened..."
          value={form.description}
          onChange={handleChange}
          required
        />

        <button className="btn" style={{ marginTop: "20px" }} disabled={isSubmitting}>
          {isSubmitting ? "Submitting..." : "Submit Report"}
        </button>
      </form>

      <section style={{ marginTop: "60px", width: "100%" }}>
        <h2 style={{ color: "#e24d7a" }}>Your Report History</h2>
        {isLoading ? (
          <p style={{ color: "#6b5f68" }}>Loading reports...</p>
        ) : reports.length === 0 ? (
          <p style={{ color: "#6b5f68" }}>No reports yet. Submit one to get started.</p>
        ) : (
          <div
            className="grid"
            style={{ marginTop: "20px", gridTemplateColumns: "1fr", gap: "15px" }}
          >
            {reports.map((report) => (
              <div
                key={report.id}
                className="support-card"
                style={{
                  textAlign: "left",
                  background: "#fff",
                  padding: "20px",
                  borderRadius: "16px",
                  boxShadow: "var(--shadow)",
                }}
              >
                <h3 style={{ color: "#cc3c68" }}>{report.title}</h3>
                <p>
                  <strong>Type:</strong>{" "}
                  {report.type === "Other" ? report.customIssue : report.type}
                </p>
                <p>
                  <strong>Date:</strong> {report.createdAt || "Not available"}
                </p>
                <p>
                  <strong>Status:</strong>{" "}
                  <span
                    style={{
                      color:
                        report.status === "Solved"
                          ? "green"
                          : report.status === "Under Review"
                            ? "#e6a700"
                            : "red",
                      fontWeight: "bold",
                    }}
                  >
                    {report.status}
                  </span>
                </p>
                <p style={{ color: "#6b5f68" }}>{report.description}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
