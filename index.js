const path = require("path");
const express = require("express");
const loggerReqRes = require("./middlewares/loggerReqRes");
const staticRouter = require("./routes/staticRoutes");

const PORT = 8000;
const app = express();

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

// Middlewares
app.use(express.json());
app.use(loggerReqRes("log.txt"));

// Routes
app.use("/", staticRouter);

// Server
app.listen(PORT, () => {
  console.log("Server is running http://localhost:8000");
});
