const Razorpay = require("razorpay");
const { getRazorpaySecret } = require("../utils/secrets");

// Created on first use so the server can run without Razorpay keys
const getRazorpay = () => {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = getRazorpaySecret();

  if (!keyId || !keySecret) {
    throw new Error("RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET must both be set");
  }

  return new Razorpay({ key_id: keyId, key_secret: keySecret });
};

module.exports = getRazorpay;
