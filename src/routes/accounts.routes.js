const express = require("express");

const { authMiddleware } = require("../middlewares/auth.middleware");
const {
  createAccountController,
  getUserAccountController,
  getAccountBalanceController,
} = require("../controllers/account.controller");

const router = express.Router();

// POST /api/accounts/
router.post("/", authMiddleware, createAccountController);

// GET /api/accounts/
router.get("/", authMiddleware, getUserAccountController);

// GET /api/accounts/balance/:accountId
router.get("/balance/:accountId", authMiddleware, getAccountBalanceController);

module.exports = router;
