import express from "express";
import cors from "cors";
import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());

// Database connection function
async function db() {
  try {
    const connection = await mysql.createConnection({
      host: "localhost",
      user: "root",
      password: process.env.MYSQL_PASSWORD, // ✅ fixed
      database: "beyondchats",
    });
    return connection;
  } catch (err) {
    console.error("❌ Database connection error:", err.message);
    throw err;
  }
}

// CREATE article
app.post("/articles", async (req, res) => {
  const connection = await db();
  try {
    const { title, link, content } = req.body;
    await connection.execute(
      "INSERT INTO articles (title, link, content) VALUES (?, ?, ?)",
      [title, link, content]
    );
    res.send({ message: "Article added successfully" });
  } catch (err) {
    res.status(500).send({ error: "Insert failed", details: err.message });
  }
  await connection.end();
});

// READ all articles
app.get("/articles", async (req, res) => {
  const connection = await db();
  try {
    const [articles] = await connection.execute("SELECT * FROM articles");
    res.send(articles);
  } catch (err) {
    res.status(500).send({ error: "Fetch failed", details: err.message });
  }
  await connection.end();
});

// UPDATE article
app.put("/articles/:id", async (req, res) => {
  const connection = await db();
  try {
    const { content } = req.body;
    await connection.execute("UPDATE articles SET content = ? WHERE id = ?", [
      content,
      req.params.id,
    ]);
    res.send({ message: "Article updated successfully" });
  } catch (err) {
    res.status(500).send({ error: "Update failed", details: err.message });
  }
  await connection.end();
});

// DELETE article
app.delete("/articles/:id", async (req, res) => {
  const connection = await db();
  try {
    await connection.execute("DELETE FROM articles WHERE id = ?", [
      req.params.id,
    ]);
    res.send({ message: "Article deleted successfully" });
  } catch (err) {
    res.status(500).send({ error: "Delete failed", details: err.message });
  }
  await connection.end();
});

// Start server safely
app.listen(5000, () => console.log("🚀 Server running on port 5000"));
