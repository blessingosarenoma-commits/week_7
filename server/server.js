import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import pg from "pg";
const app = express();
app.use(express.json());
dotenv.config();
app.use(cors());
const db = new pg.pool({
  connectionstring: process.env.DB_CONN,
});
app.get("/", (req, res) => {
  res.status(200).json("my first database");
});
app.get("/animals", async (req, res) => {
  const result = await db.query("SELECT * FROM ANIMALS");
  res.json(result);
});
app.listen(8080, () => {
  console.log("server started on http://localhost:8080");
});
