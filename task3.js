
const fs = require('fs');


fs.writeFileSync('welcome.txt', 'Hello Node');


fs.writeFileSync('hello.txt', 'This is hello.txt content');

const data = fs.readFileSync('hello.txt', 'utf8');
console.log('Content of hello.txt:', data);