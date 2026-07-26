const { Router } = require("express");
const authMiddleware = require("../middleware/auth.middleware");
const transactionController = require("../controllers/transaction.controller");

const transactionRoutes = Router();

/**
 * @swagger
 * tags:
 *   name: Transactions
 *   description: Money transfer and transaction APIs
 */

/**
 * @swagger
 * /api/transactions:
 *   post:
 *     summary: Create a new transaction
 *     tags: [Transactions]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - senderAccount
 *               - receiverAccount
 *               - amount
 *             properties:
 *               senderAccount:
 *                 type: string
 *                 example: 6888abc1234567890abcdef1
 *               receiverAccount:
 *                 type: string
 *                 example: 6888abc1234567890abcdef2
 *               amount:
 *                 type: number
 *                 example: 500
 *     responses:
 *       201:
 *         description: Transaction created successfully
 *       400:
 *         description: Invalid request
 *       401:
 *         description: Unauthorized
 */
transactionRoutes.post(
  "/",
  authMiddleware.authMiddleware,
  transactionController.createTransaction
);

/**
 * @swagger
 * /api/transactions/system/initial-funds:
 *   post:
 *     summary: Add initial funds from system account
 *     tags: [Transactions]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Initial funds added successfully
 *       401:
 *         description: Unauthorized
 */
transactionRoutes.post(
  "/system/initial-funds",
  authMiddleware.authSystemUserMiddleware,
  transactionController.createInitialFundsTransaction
);

module.exports = transactionRoutes;