const crypto = require("crypto");

const password = "Amxr@inder1";
const hashedPassword = crypto
    .createHash("sha256")
    .update(password)
    .digest("hex");

console.log(hashedPassword);