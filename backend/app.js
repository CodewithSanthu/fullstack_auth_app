const express = require("express");
const cors = require("cors");
const userRoutes = require("./routes/authRoute");
const app = express();
app.use(express.json());
app.use(cors({
    origin: "*"
}));//CROSS ORIGIN RESOURCE SHARING
app.use("/api/v1/users", userRoutes);
module.exports = app;