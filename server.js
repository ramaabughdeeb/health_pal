const express = require("express");
const cors = require("cors");
const db = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

// routes
const userRoutes = require("./routes/user");
app.use("/api", userRoutes);

// test
app.get("/", (req, res) => {
  res.send("HealthPal API is running...");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
