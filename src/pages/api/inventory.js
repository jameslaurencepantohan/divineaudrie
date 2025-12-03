import db from "@/lib/db.js";

export default async function handler(req, res) {
  if (req.method === "GET") {
    try {
      const [rows] = await db.query("SELECT * FROM inventory");
      return res.status(200).json(rows);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Database error" });
    }
  }

  if (req.method === "POST") {
    const { name, price, description } = req.body;
    if (!name || !price) return res.status(400).json({ error: "Missing fields" });

    try {
      const [result] = await db.query(
        "INSERT INTO inventory (name, price, description) VALUES (?, ?, ?)",
        [name, price, description]
      );

      return res.status(201).json({
        message: "Product added",
        product: {
          id: result.insertId,
          name,
          price,
          description,
        },
      });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Database error" });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}
