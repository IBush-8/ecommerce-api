require("dotenv").config();
const express = require("express");
const swaggerUi = require("swagger-ui-express");
const cors = require("cors");
const errorHandler = require("./middlewares/error.middleware");
const swaggerSpec = require("./docs/swagger");

const { connectDB } = require("./config/db");
const routes = require("./routes/index.routes");
const app = express();

// Middlewares---
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// routes---
app.use("/v1/api", routes);

connectDB();

app.use(errorHandler);

module.exports = app;
