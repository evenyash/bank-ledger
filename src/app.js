const express = require("express");
const cookieParser = require("cookie-parser");

// Route Imports
const authRouter = require("./routes/auth.routes");
const accountRouter = require("./routes/accounts.routes");
const transactionRouter = require("./routes/transaction.routes");

const app = express();

app.use(express.json());
app.use(cookieParser());

// API Routes
app.get("/", (req, res) => {
  res.send("Ledger system is active and running!");
});

app.use("/api/auth", authRouter);
app.use("/api/accounts", accountRouter);
app.use("/api/transactions", transactionRouter);

module.exports = app;
