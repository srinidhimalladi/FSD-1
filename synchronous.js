import fs from 'fs';
const data = "This is a sample text file created using sysnchronous file operations in Node.js";
fs.writeFileSync('sample.txt',data,'utf8');
console.log('File Created successfully using synchronous file operatins.');
const readData = fs.readFileSync('sample.txt','utf8');
console.log('file read successfully using synchronous file operations.');
console.log(readData);