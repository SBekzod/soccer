const fs = require("fs");
const moment = require("moment");
const calculate = require("./calculate");

const data = fs.readFileSync("./message.txt", "utf8");
const time = moment().format("HH:mm:ss");
const result = calculate(10, 5, "ayirish");

console.log(data, time, result);
