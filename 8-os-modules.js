const os = require("os");

//info about current user
const user = os.userInfo();

//methods returns the system uptime in second
console.log("The system Uptime is : ", os.uptime(), " seconds");

const currentOs = {
  name: os.type(),
  release: os.release(),
  titalMem: os.totalmem(),
  freemem: os.freemem(),
};

console.log(currentOs);

