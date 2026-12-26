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
  // resets at utc new day
  const currentDate = new Date();
  currentDate.setUTCHours(0, 0, 0, 0);
  const dayAfterDate = new Date();
  dayAfterDate.setUTCDate(date.getUTCDate() + 1);
  dayAfterDate.setUTCHours(0, 0, 0, 0);

  if (currentDate.getTime() === dayAfterDate.getTime()) {
    // the cooldown has passed and the user can change their username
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
