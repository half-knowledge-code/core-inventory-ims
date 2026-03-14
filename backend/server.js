const express = require("express");
const cors = require("cors");

const moveroutes = require("./routes/moveroutes");
const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api", authRoutes);
app.use("/api", moveroutes);
app.use("/api", productRoutes);

app.get("/", (req, res) => {
  res.send("CoreInventory Backend Running 🚀");
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/inventory")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));