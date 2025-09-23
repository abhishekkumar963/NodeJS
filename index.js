// functions are known as modules in node js

//  console.log("We are learning modules in js")

// const {sum, sub, mul, div} = require('./utiles');

import { sum, sub, multi, div} from './util.js'

console.log("adding two number =", sum(10,20));
console.log("subtracting two number =", sub(10,20));
console.log("multiplying two number =", multi(10,20));
