import { Router } from "express";
import {
  createFriendRequest,
  getAllOnlineUsers,
  getAllUsers,
  getUser,
  getUserFriend,
  getUserFriends,
  getUserInfo,
  getUserMutualFriends,
  getUsers,
  getUsersCount,
  putUser,
} from "../controllers/userController.js";
import { verifyToken } from "../utils.js";
import { upload } from "../lib/multer.js";

const userRouter = Router();

userRouter.get("/", getAllUsers);
userRouter.get("/count", getUsersCount);
userRouter.get("/take/:take/:excludedUsers", getUsers);
userRouter.get("/online", getAllOnlineUsers);
userRouter.get("/:userId", verifyToken, getUser);
userRouter.get("/:userId/info", verifyToken, getUserInfo);
userRouter.put("/:userId", verifyToken, upload.single("profile"), putUser);
userRouter.get("/:userId/friends", getUserFriends);
userRouter.get("/:userId/friends/mutual", getUserMutualFriends);
userRouter.get("/:userId/friends/:friendId", verifyToken, getUserFriend);
userRouter.post("/:userId/friends/:friendId", verifyToken, createFriendRequest);

export { userRouter };
