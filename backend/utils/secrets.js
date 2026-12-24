// These values were published in this repository, so anyone could use them to
// forge login tokens. Treat them the same as having no secret at all.
const PUBLISHED_JWT_SECRETS = [
  "default_shopkart_jwt_secret",
  "shopkart_super_secret_jwt_key_2026_secure",
];

const getJwtSecret = () => {
  const secret = (process.env.JWT_SECRET || "").trim();

  if (!secret) {
    throw new Error("JWT_SECRET is not set. Set it to a long random string.");
  }

  if (PUBLISHED_JWT_SECRETS.includes(secret)) {
    throw new Error(
      "JWT_SECRET is set to a value published in the repository. Replace it with a new random string."
    );
  }

  return secret;
};

// Returns null when Razorpay is not configured. Callers must then refuse to
// verify payments: a well-known fallback would let anyone forge a signature.
const getRazorpaySecret = () => {
  const secret = (process.env.RAZORPAY_KEY_SECRET || "").trim();
  return secret && secret !== "rzp_secret_placeholder" ? secret : null;
};

module.exports = { getJwtSecret, getRazorpaySecret };
