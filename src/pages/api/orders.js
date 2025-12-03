import db from "@/lib/db";

export default async function handler(req, res) {
  if (req.method === "GET") {
    // Fetch all orders
    try {
      const [rows] = await db.query("SELECT * FROM orders ORDER BY created_at DESC");
      return res.status(200).json(rows);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Database error" });
    }
  }

  if (req.method === "PATCH") {
    // Update order status
    const { id, status } = req.body;
    if (!id || !status) return res.status(400).json({ error: "Missing fields" });

    if (!["Processed","Failed"].includes(status))
      return res.status(400).json({ error: "Invalid status" });

    try {
      await db.query("UPDATE orders SET status = ? WHERE id = ?", [status, id]);
      return res.status(200).json({ message: "Order updated" });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Database error" });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}
