// task-1 - create a program that writes "hello node.js" into a file called hello.txt than 
// read the content of the file and print it in the console.
// Finally,append - precticee make perfrct to the same file


 const data = require("fs")
 data.appendFileSync("hello.txt","Hello node.js")
 const readData =data.readFileSync("hello.txt","utf-8")
 console.log(readData)
