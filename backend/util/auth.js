const { sign, verify } = require("jsonwebtoken");
const { compare } = require("bcryptjs");
const { NotAuthError } = require("./errors");

const KEY = "supersecret";

// explain this
// The createJSONToken function takes an email as input
// and generates a JSON Web Token (JWT) using the jsonwebtoken
//  library. The token is signed with a secret key (KEY) and
// has an expiration time of 1 hour. The validateJSONToken function
// takes a token as input and verifies its validity using the
// same secret key. If the token is valid, it returns the
// decoded token data; otherwise, it throws an error. The isValidPassword
// function compares a plaintext password with a stored hashed password
// using bcryptjs to check if they match. The checkAuthMiddleware
// function is an Express middleware that checks for the presence
// of an authorization header in the incoming request,
//  validates the token, and attaches the decoded token data
// to the request object for further use in subsequent middleware
//  or route handlers. If any of these checks fail,
// it responds with a NotAuthError indicating that the
// user is not authenticated.
function createJSONToken(email) {
  return sign({ email }, KEY, { expiresIn: "1h" });
}

function validateJSONToken(token) {
  return verify(token, KEY);
}

function isValidPassword(password, storedPassword) {
  return compare(password, storedPassword);
}

function checkAuthMiddleware(req, res, next) {
  if (req.method === "OPTIONS") {
    return next();
  }
  if (!req.headers.authorization) {
    console.log("NOT AUTH. AUTH HEADER MISSING.");
    return next(new NotAuthError("Not authenticated."));
  }
  const authFragments = req.headers.authorization.split(" ");

  if (authFragments.length !== 2) {
    console.log("NOT AUTH. AUTH HEADER INVALID.");
    return next(new NotAuthError("Not authenticated."));
  }
  const authToken = authFragments[1];
  try {
    const validatedToken = validateJSONToken(authToken);
    req.token = validatedToken;
  } catch (error) {
    console.log("NOT AUTH. TOKEN INVALID.");
    return next(new NotAuthError("Not authenticated."));
  }
  next();
}

exports.createJSONToken = createJSONToken;
exports.validateJSONToken = validateJSONToken;
exports.isValidPassword = isValidPassword;
exports.checkAuth = checkAuthMiddleware;
