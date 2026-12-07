
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({
  origin: "https://set-vercel-demo-14.vercel.app"
}));

app.use(express.json());

app.get("/", (req, res) => {
  res.send("SET Demo Backend is running!");
});

app.post("/login-demo", (req, res) => {
  const { email } = req.body;

  console.log("Test submission received");
  console.log("Test identifier:", email);

  res.json({
    success: true,
    message: "Test submission successful"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Backend running on port ${PORT}`);
});
