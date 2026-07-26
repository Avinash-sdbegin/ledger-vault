const express = require("express");
const authMiddleware = require("../middleware/auth.middleware");
const accountController = require("../controllers/account.controller");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Accounts
 *   description: Bank account management APIs
 */

/**
 * @swagger
 * /api/accounts:
 *   post:
 *     summary: Create a new bank account
 *     tags: [Accounts]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Account created successfully
 *       401:
 *         description: Unauthorized
 */
router.post("/", authMiddleware.authMiddleware, accountController.createAccountController);

/**
 * @swagger
 * /api/accounts:
 *   get:
 *     summary: Get all accounts of the logged-in user
 *     tags: [Accounts]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of user accounts
 *       401:
 *         description: Unauthorized
 */
router.get("/", authMiddleware.authMiddleware, accountController.getUserAccountsController);

/**
 * @swagger
 * /api/accounts/balance/{accountId}:
 *   get:
 *     summary: Get account balance
 *     tags: [Accounts]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: accountId
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB Account ID
 *     responses:
 *       200:
 *         description: Account balance fetched successfully
 *       404:
 *         description: Account not found
 *       401:
 *         description: Unauthorized
 */
router.get(
  "/balance/:accountId",
  authMiddleware.authMiddleware,
  accountController.getAccountBalanceController
);

module.exports = router;