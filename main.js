#!/usr/bin/env node
const { greet, farewell } = require('./greet');

const name = process.argv[2] || 'World';

console.log(greet(name));
console.log('---');
console.log(farewell(name));
