const express = require("express");
const cors = require("cors");

const app = express();

app.set("trust proxy", true);
app.use(cors());

app.get("/", (req, res) => {
  res.send("Request Header Parser Microservice");
});

// app.set("trust proxy", true);

app.get("/api/whoami", (req, res) => {
  res.json({
    ipaddress: req.headers["x-forwarded-for"] || req.ip,
    language: req.headers["accept-language"],
    software: req.headers["user-agent"]
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});