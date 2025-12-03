import Link from "next/link";

export default function HomePage() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Home Page</h1>
      <p>Welcome to the home screen.</p>

      <Link href="/dashboard" style={btnStyle}>Back to Dashboard</Link>
    </div>
  );
}

const btnStyle = {
  display: "inline-block",
  marginTop: "20px",
  padding: "10px 20px",
  background: "#ddd",
  borderRadius: "6px",
  textDecoration: "none",
  color: "black",
};
