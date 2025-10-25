const fs = require("fs")
console.log(fs)

console.log("starting")
// fs.writeFileSync("umer.txt","pakistan is bast")
fs.writeFile("umer1.txt", "pakistan is bast", ()=>{
console.log("done")
fs.readFile("umer1.txt", (error, data)=>{
    console.log(error, data.toString())
})
})
fs.appendFile("umer2.txt", "umerali", (e, d)=>{
    console.log(d)
})
console.log("ending")