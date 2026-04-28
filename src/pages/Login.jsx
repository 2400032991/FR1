import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { api } from "../lib/api";

export default function Login() {
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isRegister && form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = isRegister
        ? await api.register({
            name: form.name,
            email: form.email,
            password: form.password,
          })
        : await api.login({
            email: form.email,
            password: form.password,
          });

      localStorage.setItem("safeHeavenUser", JSON.stringify(response.user));
      alert(isRegister ? "Account registered successfully" : "Logged in successfully");
      navigate("/dashboard");
    } catch (error) {
      alert(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main
      className="container hero"
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        flexDirection: "column",
      }}
    >
      <h1>{isRegister ? "Register to SafeHeaven" : "Login to SafeHeaven"}</h1>

      <form
        onSubmit={handleSubmit}
        style={{
          background: "#ffeef4",
          padding: "24px",
          borderRadius: "22px",
          boxShadow: "var(--shadow)",
          marginTop: "20px",
          maxWidth: "400px",
        }}
      >
        {isRegister && (
          <>
            <label className="label">Full Name</label>
            <input
              name="name"
              className="input"
              placeholder="Enter your name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </>
        )}

        <label className="label" style={{ marginTop: "16px" }}>
          Email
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
          Password
        </label>
        <input
          name="password"
          type="password"
          className="input"
          placeholder="Enter your password"
          value={form.password}
          onChange={handleChange}
          required
        />

        {isRegister && (
          <>
            <label className="label" style={{ marginTop: "16px" }}>
              Confirm Password
            </label>
            <input
              name="confirmPassword"
              type="password"
              className="input"
              placeholder="Re-enter password"
              value={form.confirmPassword}
              onChange={handleChange}
              required
            />
          </>
        )}

        <button className="btn" style={{ marginTop: "20px" }} disabled={isSubmitting}>
          {isSubmitting ? "Please wait..." : isRegister ? "Register" : "Login"}
        </button>

        <p
          style={{
            marginTop: "20px",
            color: "#6b5f68",
            textAlign: "center",
            cursor: "pointer",
          }}
          onClick={() => setIsRegister(!isRegister)}
        >
          {isRegister
            ? "Already have an account? Login here"
            : "Don't have an account? Register here"}
        </p>
      </form>
    </main>
  );
}
