const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/product.model.js");
const productRoute = require("./routes/product.route.js");

dotenv.config();
const app = express();

//middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false })); // for form data check access in postman

//routes
app.use("/api/products", productRoute);

app.get("/", (req, res) => {
  res.send("Hi Node API this is Arefin from bangladesh 2.0");
});

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Connected to database !");
    app.listen(process.env.PORT || 4000, () => {
      console.log(`Server is running on port ${process.env.PORT || 4000}`);
    });
  })
  .catch(() => {
    console.log("Connection failed!");
  });
