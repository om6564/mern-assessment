const express = require("express");
const router = express.Router();

router.post("/api/data", (req, res) => {
  const { email, password } = req.body;

  if (!email || !/\S+@\S+\.\S+/.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Invalid email format"
    });
  }

  if (!password || password.length < 8) {
    return res.status(400).json({
      success: false,
      message: "Password must be at least 8 characters"
    });
  }

  res.status(200).json({
    success: true,
    message: "Validation successful"
  });
});

module.exports = router;
