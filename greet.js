/**
 * Greeting functions for the application
 */

function greet(name) {
  return `Hello, ${name}! Welcome to pi-flywheel.`;
}

function farewell(name) {
  return `Goodbye, ${name}! Thanks for using pi-flywheel.`;
}

module.exports = { greet, farewell };
