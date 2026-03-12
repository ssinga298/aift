import express from "express";
import pkg from "pg";

const { Pool } = pkg;

const app = express();
const port = process.env.PORT || 3000;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

app.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT name FROM test LIMIT 1"
    );

    const name = result.rows[0]?.name || "UNKNOWN";

    res.send(`<h1>HELLO${name}</h1>`);
  } catch (err) {
    console.error(err);
    res.status(500).send("DB ERROR");
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
