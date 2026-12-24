import { redirect } from "react-router";

const appLoader = async () => {
  try {
    // Checks if the user is signed in
    const checkUrl = `${import.meta.env.VITE_SERVER_URL}/check-authentication`;
    const jwtToken = localStorage.getItem("jwtToken");

    const checkResponse = await fetch(checkUrl, {
      method: "POST",
      body: new URLSearchParams({
        jwtToken: jwtToken,
      }),
    });

    const checkResult = await checkResponse.json();

    // if jwtToken is not valid, redirect user to the sign up page
    if (!checkResult) return redirect("/sign-in");

    // return the user info (excluding password)
    const userId = localStorage.getItem("userId");
    if (!userId) return redirect("/sign-in");

    const userUrl = `${import.meta.env.VITE_SERVER_URL}/users/${userId}/info`;

    const userResponse = await fetch(userUrl, {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("jwtToken"),
      },
    });

    const userResult = await userResponse.json();

    // get all the chats of the user (including group chats)
    const chatUrl = `${import.meta.env.VITE_SERVER_URL}/chats`;

    const response = await fetch(chatUrl, {
      method: "POST",
      headers: {
        Authorization: "Bearer " + localStorage.getItem("jwtToken"),
      },
      body: new URLSearchParams({
        userId: Number(userId),
      }),
    });
    const chatResult = await response.json();

    if (chatResult.status === "success") {
      return {
        user: userResult.data,
        chats: chatResult.data,
      };
    } else {
      return {
        user: userResult.data,
        chats: "error",
      };
    }
  } catch (error) {
    console.error(error);
  }
};

const homepageLoader = async () => {
  try {
    const userId = localStorage.getItem("userId");
    if (!userId) return redirect("/sign-in");

    const onlineUsersUrl = `${import.meta.env.VITE_SERVER_URL}/users/online`;
    const onlineUsersResponse = await fetch(onlineUsersUrl);
    const onlineUsersResult = await onlineUsersResponse.json();

    const usersTakeAmount = 20 - onlineUsersResult.data.length;
    const excludedUsers = onlineUsersResult.data
      .map((user) => user.id)
      .join(",");
    const takeUsersUrl = `${import.meta.env.VITE_SERVER_URL}/users/take/${usersTakeAmount}/${excludedUsers || "none"}`;
    const takeUsersResponse = await fetch(takeUsersUrl);
    const takeUsersResult = await takeUsersResponse.json();

    const homepageChatsUrl = `${import.meta.env.VITE_SERVER_URL}/chats/take/2/user/${userId}`;
    const homepageChatsResponse = await fetch(homepageChatsUrl);
    const homepageChatsResult = await homepageChatsResponse.json();

    const usersCountUrl = `${import.meta.env.VITE_SERVER_URL}/users/count`;
    const usersCountResponse = await fetch(usersCountUrl);
    const usersCountResult = await usersCountResponse.json();

    return {
      usersCount: usersCountResult.data,
      onlineUsers: onlineUsersResult.data,
      users: takeUsersResult.data,
      chats: homepageChatsResult.data,
    };
  } catch (error) {
    console.error(error);
  }
};

export { appLoader, homepageLoader };
