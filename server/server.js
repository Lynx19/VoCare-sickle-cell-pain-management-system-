require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

connectDB();

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/patients", require("./routes/patient"));
app.use("/api/admissions", require("./routes/admission"));
app.use("/api/pain-scores", require("./routes/painScore"));
app.use("/api/medications", require("./routes/medication"));
app.use("/api/administer", require("./routes/administration"));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
