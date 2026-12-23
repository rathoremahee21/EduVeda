const User = require("./models/User");
const Question = require("./models/Question");

console.log("User Model Loaded:", !!User);
console.log("Question Model Loaded:", !!Question);

console.log("\nUser Schema Fields:");
console.log(Object.keys(User.schema.paths));

console.log("\nQuestion Schema Fields:");
console.log(Object.keys(Question.schema.paths));