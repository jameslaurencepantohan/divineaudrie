import db from "@/lib/db";

export default async function handler(req, res) {
  // GET → fetch all orders
  if (req.method === "GET") {
    try {
      const [rows] = await db.query(
        "SELECT * FROM orders ORDER BY created_at DESC"
      );
      return res.status(200).json(rows);
    } catch (err) {
      console.error("GET ERROR:", err);
      return res.status(500).json({ error: "Database error" });
    }
  }

  // PATCH → update status (Processed / Failed)
  if (req.method === "PATCH") {
    const { id, status } = req.body;

    if (!id || !status) {
      return res.status(400).json({ error: "Missing id or status" });
    }

    if (!["Processed", "Failed"].includes(status)) {
      return res.status(400).json({ error: "Invalid status" });
    }

    try {
      await db.query("UPDATE orders SET status = ? WHERE id = ?", [status, id]);

      return res.status(200).json({
        message: "Payment updated",
        id,
        status,
      });
    } catch (err) {
      console.error("UPDATE ERROR:", err);
      return res.status(500).json({ error: "Database error" });
    }
  }

  return res.status(405).json({ error: "Method Not Allowed" });
}
