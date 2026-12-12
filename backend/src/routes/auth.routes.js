const express = require('express');
const {login} = require('../controllers/auth.controller');
const validate = require('../middlewares/validate');
const loginSchema = require('../validators/user.validator');

const router = express.Router();

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Login utilisateur
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: khaoula@test.com
 *               password:
 *                 type: string
 *                 example: password123
 *     responses:
 *       200:
 *         description: Login successful
 *       400:
 *         description: Validation error
 *       401:
 *         description: Invalid email or password
 *       500:
 *         description: Internal server error
 */
router.post('/login',validate(loginSchema),login)

module.exports = router