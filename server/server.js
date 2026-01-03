const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const passwordRoutes = require("../routes/password.routes");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/passwords");

app.use("/api/password", passwordRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
