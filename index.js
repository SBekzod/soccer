// NODEJS PACKAGES: CORE EXTERNAL FILE

const fs = require("fs");
const moment = require("moment");

const data = fs.readFileSync("./message.txt", "utf8");
moment().format();
