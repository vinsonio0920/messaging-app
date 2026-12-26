import { prisma } from "../lib/prisma.js";
import { findUserById } from "./authorizationDb.js";

async function countUsers() {
  try {
    const usersCount = await prisma.user.count();

    return usersCount;
  } catch (err) {
    console.error(err);
    throw new Error(err);
  }
}

async function findAllUsers() {
  try {
    const users = await prisma.user.findMany({
      omit: {
        password: true,
      },
    });

    return users;
  } catch (err) {
    console.error(err);
    throw new Error(err);
  }
}

async function findAllOnlineUsers() {
  // find users that were last seen within 5 minutes for now
  try {
    const minuteThreshold = 5 * 60 * 1000; // 5 minutes
    const latestDateInTime = new Date().getTime() - minuteThreshold;
    const latestDate = new Date(latestDateInTime);

    const onlineUsers = await prisma.user.findMany({
      where: {
        lastSeenAt: {
          gt: latestDate,
        },
      },
      take: 20,
    });
    return onlineUsers;
  } catch (err) {
    console.error(err);
    throw new Error(err);
  }
}

async function findUsers(take, excludedUsers) {
  try {
    const users = await prisma.user.findMany({
      where: {
        id: {
          notIn: excludedUsers,
        },
      },
      orderBy: {
        lastSeenAt: "desc",
      },
      take: Number(take),
    });

    return users;
  } catch (err) {
    console.error(err);
    throw new Error(err);
  }
}

async function findOtherFriendRequesting(userId) {
  // find rows where user didn't request but friend did
  try {
    const otherFriendRequesting = await prisma.userFriends.findMany({
      where: {
        AND: {
          user2: {
            equals: Number(userId),
          },
          accepted: false,
        },
      },
    });

    return otherFriendRequesting;
  } catch (err) {
    console.error(err);
    throw new Error(err);
  }
}

async function findUserMutualFriends(userId) {
  try {
    const mutualFriends = await prisma.userFriends.findMany({
      where: {
        user1: {
          equals: Number(userId),
        },
        accepted: true,
      },
    });

    const friendsInfo = await Promise.all(
      mutualFriends.map(async (friend) => {
        const friendInfo = await findUserById(friend.user2);

        return friendInfo;
      }),
    );

    return friendsInfo;
  } catch (err) {
    console.error(err);
    throw new Error(err);
  }
}

async function findUserFriends(userId) {
  try {
    const userFriends = await prisma.userFriends.findMany({
      where: {
        user1: {
          equals: Number(userId),
        },
      },
    });

    return userFriends;
  } catch (err) {
    console.error(err);
    throw new Error(err);
  }
}

async function findUserFriendById(userId, friendId) {
  try {
    const userFriend = await prisma.userFriends.findFirst({
      where: {
        user1: {
          equals: Number(userId),
        },
        user2: {
          equals: Number(friendId),
        },
      },
    });

    return userFriend;
  } catch (err) {
    console.error(err);
    throw new Error(err);
  }
}

async function createUserFriends(userId, friendId) {
  try {
    const userFriends = await prisma.userFriends.create({
      data: {
        user1: Number(userId),
        user2: Number(friendId),
      },
    });

    return userFriends;
  } catch (err) {
    console.error(err);
    throw new Error(err);
  }
}

async function makeUserFriends(useFriends1Id, userFriends2Id) {
  try {
    const userFriend1 = await prisma.userFriends.update({
      where: {
        id: useFriends1Id,
      },
      data: {
        accepted: true,
      },
    });

    const userFriend2 = await prisma.userFriends.update({
      where: {
        id: userFriends2Id,
      },
      data: {
        accepted: true,
      },
    });

    return {
      userFriend1,
      userFriend2,
    };
  } catch (err) {
    console.error(err);
    throw new Error(err);
  }
}

async function updateUser(
  userId,
  profileUrl,
  username,
  previousUsername,
  usernameLastUpdated,
) {
  try {
    const updatedUser = await prisma.user.update({
      where: {
        id: Number(userId),
      },
      data: {
        profile: profileUrl,
        username,
        previousUsernames: {
          push: previousUsername,
        },
        usernameLastUpdated,
      },
    });

    return updatedUser;
  } catch (err) {
    console.error(err);
    throw new Error(err);
  }
}

async function updateLastSeenAt(userId) {
  try {
    const updatedUser = await prisma.user.update({
      where: {
        id: Number(userId),
      },
      data: {
        lastSeenAt: new Date(),
      },
    });

    return updatedUser;
  } catch (err) {
    console.error(err);
    throw new Error(err);
  }
}

async function createTakenUsername(previousUsername) {
  try {
    const takenUsername = await prisma.takenUsernames.create({
      data: {
        username: previousUsername,
      },
    });

    return takenUsername;
  } catch (err) {
    console.error(err);
    throw new Error(err);
  }
}

async function findTakenUsername(username) {
  try {
    const takenUsername = await prisma.takenUsernames.findFirst({
      where: {
        username: {
          equals: username,
          mode: "insensitive",
        },
      },
    });

    return takenUsername;
  } catch (err) {
    console.error(err);
    throw new Error(err);
  }
}

export {
  countUsers,
  findAllUsers,
  findAllOnlineUsers,
  findUsers,
  findUserMutualFriends,
  findUserFriends,
  findOtherFriendRequesting,
  findUserFriendById,
  createUserFriends,
  makeUserFriends,
  updateUser,
  updateLastSeenAt,
  createTakenUsername,
  findTakenUsername,
};
