const jwt = require("jsonwebtoken");
const { getJwtSecret } = require("./secrets");

const generateToken = (customerId) => {
  return jwt.sign(
    { id: customerId },
    getJwtSecret(),
    {
      expiresIn: "7d",
    }
  );
};

module.exports = generateToken;
