const express = require("express");
const errorHandler = require("./middleware/errorHandler");
const connectDb = require("./config/dbConfig");
const dotenv = require("dotenv").config();

// ✅ Connect to MongoDB
connectDb();

const app = express();
const port = process.env.PORT || 5000;

// ✅ Parse JSON bodies
app.use(express.json());

// ✅ Define routes
app.use("/api/clients", require("./routes/clientsRoutes"));
app.use("/api/users", require("./routes/userRoutes"));

// ✅ Custom error handler (should come after routes)
app.use(errorHandler);

// ✅ Start server
app.listen(port, () => {
  console.log(`🚀 Server running on port ${port}`);
});
