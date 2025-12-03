"use client";

import React from "react";
import Link from "next/link";

export default function Dashboard() {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "100vh",
      gap: "20px",
    }}>
      <h1 style={{ fontSize: "28px", fontWeight: "bold" }}>Dashboard</h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "15px",
        width: "250px"
      }}>
        <Link href="/home" style={btnStyle}>Home</Link>
        <Link href="/inventory" style={btnStyle}>Inventory</Link>
        <Link href="/orders" style={btnStyle}>Orders</Link>
        <Link href="/payment" style={btnStyle}>Payment</Link>
      </div>
    </div>
  );
}

const btnStyle = {
  padding: "20px",
  fontSize: "18px",
  borderRadius: "8px",
  border: "1px solid #ddd",
  textAlign: "center",
  cursor: "pointer",
  textDecoration: "none",
  color: "black",
};
