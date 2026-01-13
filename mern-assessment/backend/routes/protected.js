const express = require("express");
const authMiddleware = require("./auth");
const router = express.Router();

router.get("/api/protected", authMiddleware, (req, res) => {
  res.json({
    success: true,
    message: "Access granted",
    user: req.user
  });
});

module.exports = router;
