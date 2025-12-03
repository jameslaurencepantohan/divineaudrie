import { useEffect, useState } from "react";
import Link from "next/link";

export default function PaymentPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("orders");
    if (saved) setOrders(JSON.parse(saved));
  }, []);

  const grandTotal = orders.reduce(
    (sum, item) => sum + parseFloat(item.total),
    0
  );

  return (
    <div style={{ padding: 20 }}>
      <h1>Payment</h1>

      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <table border="1" cellPadding="10" style={{ width: "100%" }}>
          <thead>
            <tr style={{ background: "#eee" }}>
              <th>Product</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Total</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td>{o.name}</td>
                <td>{o.quantity}</td>
                <td>₱{o.price}</td>
                <td>₱{o.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <h2 style={{ marginTop: "20px" }}>
        Grand Total: <b>₱{grandTotal.toFixed(2)}</b>
      </h2>

      <div style={{ marginTop: "20px" }}>
        <button style={processBtn}>Process</button>
        <button style={failBtn}>Mark as Failed</button>
      </div>

      <Link href="/dashboard" style={backBtn}>
        Back
      </Link>
    </div>
  );
}

const processBtn = {
  padding: "10px 20px",
  marginRight: "10px",
  background: "green",
  color: "white",
  border: "none",
  borderRadius: "5px",
};

const failBtn = {
  padding: "10px 20px",
  background: "red",
  color: "white",
  border: "none",
  borderRadius: "5px",
};

const backBtn = {
  display: "inline-block",
  marginTop: "20px",
  padding: "10px 20px",
  background: "#ddd",
  borderRadius: "6px",
  textDecoration: "none",
  color: "black",
};
