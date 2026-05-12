const express = require("express");

const {
  authMiddleware,
  authSystemUserMiddleware,
} = require("../middlewares/auth.middleware");
const {
  createTransactionController,
  createInitialTransactionController,
} = require("../controllers/transaction.controller");

const router = express.Router();

// POST /api/transactions/
router.post("/", authMiddleware, createTransactionController);

// POST /api/transactions/system/initial
router.post(
  "/system/initial",
  authSystemUserMiddleware,
  createInitialTransactionController,
);

module.exports = router;
