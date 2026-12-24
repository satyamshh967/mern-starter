// Random per-run secrets: the app no longer has built-in fallbacks
const crypto = require("crypto");

process.env.JWT_SECRET = crypto.randomBytes(32).toString("hex");
process.env.RAZORPAY_KEY_SECRET = crypto.randomBytes(32).toString("hex");
