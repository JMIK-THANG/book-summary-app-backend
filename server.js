require("dotenv").config();

const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const bookRoutes = require("./routes/bookRoutes");
const commentRoutes = require("./routes/commentRoutes");
const googleLoginRoute = require("./routes/googleLoginRoutes");
const dashboardRoute = require("./routes/homeRoutes");
const shortReadRoutes = require("./routes/shortReadRoutes");

const pool = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes(pool));
app.use("/books", bookRoutes(pool));
app.use("/comments", commentRoutes(pool));
app.use("/google-login", googleLoginRoute(pool));
app.use("/home", dashboardRoute(pool));
app.use("/short-reads", shortReadRoutes(pool));

const PORT = process.env.PORT || 5000;

async function start() {
  await pool.query(
    "ALTER TABLE books ADD COLUMN IF NOT EXISTS falam_title TEXT, ADD COLUMN IF NOT EXISTS summarizer TEXT",
  );
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

start().catch((error) => {
  console.error("Unable to start the server:", error.message);
  process.exitCode = 1;
  void pool.end();
});
