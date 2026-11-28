// NODEJS PACKAGES: CORE EXTERNAL FILE
// EXTERNAL dependency devdependecy global

const fs = require("fs");
const moment = require("moment");

const data = fs.readFileSync("./message.txt", "utf8");
const time = moment().format("HH:mm:ss");

console.log(data, time);

/* 

GIT COMMANDS:
  - git init

  - git add .
  - git status
  - git commit -m "feat/fix: message title"

  - git remote
  - git remote add origin HTTPS
  - git pull origin master
  - git push origin master

*/
