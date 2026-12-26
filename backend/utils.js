import jwt from "jsonwebtoken";
import { CustomForbiddenError } from "./errors/CustomForbiddenError.js";
import { jwtDecode } from "jwt-decode";

const requiredErr = "is required";
const lengthErr = (minLength, maxLength) =>
  `must be between ${minLength} and ${maxLength} characters`;

// make sure user can't sign in a second time
function verifyNotSignedin(req, res, next) {
  if (req.isAuthenticated()) {
    throw new CustomForbiddenError("You are already signed in.");
  } else {
    next();
  }
}

// jwt verification middleware
function verifyToken(req, res, next) {
  // get auth header value
  const bearerHeader = req.headers["authorization"];

  if (typeof bearerHeader !== "undefined") {
    // get jwt token from bearerHeader
    const bearer = bearerHeader.split(" ");
    const bearerToken = bearer[1];
    req.token = bearerToken;

    // verify the jwt token
    jwt.verify(req.token, process.env.SECRET, (err, authData) => {
      if (err) throw new CustomForbiddenError("You are not signed in yet.");

      next();
    });
  } else {
    // forbidden
    throw new CustomForbiddenError("You are not signed in yet.");
  }
}

function jwtUserIdMatches(userId, jwtToken) {
  // make sure that the signed in user's id matches the user in the param (security)
  const decoded = jwtDecode(jwtToken);

  return decoded.user.id === Number(userId);
}

function getFilePathFromPublicUrl(publicUrl) {
  if (!publicUrl?.includes("/object/public/")) return null;

  const path = publicUrl
    // remove the first part of the url up to the beginning of the file path
    .replace(/^.*\/object\/public\/[^/]+\//, "")
    // omit any possible queries
    .split("?")[0];

  return decodeURIComponent(path);
}

function checkUsernameCanUpdate(date) {
  const cooldown = 24 * 60 * 60 * 1000; // 1 day (24 hours)
  const currentDate = new Date();
  const minimumDate = date.getTime() + cooldown;

  if (currentDate.getTime() >= minimumDate) {
    return true;
  } else {
    return false;
  }
}

export {
  requiredErr,
  lengthErr,
  verifyNotSignedin,
  verifyToken,
  jwtUserIdMatches,
  getFilePathFromPublicUrl,
  checkUsernameCanUpdate,
};
