
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({
  origin: https://sultry-serpents.vercel.app/
}));

app.use(express.json());

app.post("/login-demo", (req, res) => {
  const { email,password } = req.body;

  console.log("Demo login submission received");
  console.log("Test email:", email);
  console.log("Password: ", password);

  res.json({
    success: true,
    message: "Demo submission successful"
  });
});

app.listen(3000, () => {
  console.log("Demo backend running on port 3000");
});
