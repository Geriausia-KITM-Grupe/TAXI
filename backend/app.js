const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

require("dotenv").config();

const helmet = require("helmet");

const app = express();

const indexRoutes = require("./routes/index"); /// Added this for example

app.use(express.json());
app.use(helmet());
app.use(cors());
app.use(morgan("dev"));

const port = process.env.PORT || "3000";
const api = process.env.API_ROOT || "/api/";

app.use(api, indexRoutes); /// Added this for example

app.listen(port, () => {
  console.log("APP is running on port -> " + port);
});
