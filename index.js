const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.json({
    message: "Server is running!!!! and this is changed to check cache",
  });
});

app.listen(3000, () => console.log("Server is running"));
