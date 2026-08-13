const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let inventory = [
  {
    id: 1,
    name: "Laptop",
    quantity: 10,
  },
  {
    id: 2,
    name: "Mouse",
    quantity: 25,
  },
];

app.get("/api/inventory", (req, res) => {
  res.json({
    success: true,
    count: inventory.length,
    data: inventory,
  });
});

app.post("/api/inventory", (req, res) => {
  const newItem = {
    id: inventory.length + 1,
    name: req.body.name,
    quantity: req.body.quantity,
  };

  inventory.push(newItem);

  res.status(201).json({
    success: true,
    data: newItem,
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});