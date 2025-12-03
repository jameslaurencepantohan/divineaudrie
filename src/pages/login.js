import { useState } from "react";
import { useRouter } from "next/router";

export default function Login() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        localStorage.setItem("isLoggedIn", "true");

        setMsg("Login successful!");
        setTimeout(() => router.push("/dashboard"), 1000);
      } else {
        setMsg(data.message || "Login failed.");
      }
    } catch (error) {
      setMsg("Login failed, please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-center">
      <div className="card">
        <h1 className="card-title">Welcome Back</h1>
        <p className="card-subtitle">Sign in to your account</p>

        <form onSubmit={handleSubmit} className="space-y">
          <label>Email Address</label>
          <input
            type="email"
            placeholder="your@email.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="••••••••"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />

          <button type="submit" className="button-primary" disabled={loading}>
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        {msg && (
          <div
            className={`message ${
              msg.includes("successful") ? "success" : "error"
            }`}
          >
            {msg}
          </div>
        )}

        <p className="text-center">
          Don't have an account?{" "}
          <a href="/register" className="text-link">
            Create Account
          </a>
        </p>
      </div>
    </div>
  );
}
