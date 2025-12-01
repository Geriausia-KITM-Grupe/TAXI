const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

require("dotenv").config();

const helmet = require("helmet");

const app = express();

app.use(helmet());
app.use(cors());
app.use(morgan("dev"));

const port = process.env.PORT || "3000";
const api = process.env.API_ROOT || "/api/";

app.get(api, (_req, res) => {
  res.send("api is running");
});

app.listen(port, () => {
  console.log("APP is running on port -> " + port);
});
