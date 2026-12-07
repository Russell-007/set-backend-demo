
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({
  origin: "https://set-vercel-demo-13.vercel.app"
}));

app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("SET Demo Backend is running!");
});

// Login demo route
app.post("/login-demo", (req, res) => {
  const { email, password } = req.body;

  console.log("Demo login submission received");
  console.log("Test email:", email);
  console.log("Password:", password);

  res.json({
    success: true,
    message: "Demo submission successful"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Demo backend running on port ${PORT}`);
});
