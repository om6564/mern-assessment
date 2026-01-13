const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const dataRoutes = require("./routes/data");
const authRoutes = require("./routes/auth");
const protectedRoutes = require("./routes/protected");
app.use(dataRoutes);
app.use(authRoutes);
app.use(protectedRoutes);

// Error handling
const { notFound, errorHandler } = require("./middleware/errorHandler");
app.use(notFound);
app.use(errorHandler);




// Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
