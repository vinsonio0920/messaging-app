import {
  Link,
  Outlet,
  useLoaderData,
  useNavigate,
  useNavigation,
} from "react-router";
import { logoSvg } from "./assets/index.js";
import styles from "./App.module.css";
import { useEffect, useState } from "react";
import { useSpinDelay } from "spin-delay";
import { MessageForm } from "./friendForm/FriendForm.jsx";
import { ChatForm } from "./chatForm/ChatForm.jsx";
import { ChatSkeleton } from "./chatSkeleton/ChatSkeleton.jsx";

function App() {
  const navigation = useNavigation();
  const navigate = useNavigate();
  const { user, chats } = useLoaderData();
  const [showSidebar, setShowSidebar] = useState(false);
  const [showSidebarOverlay, setShowSidebarOverlay] = useState(false);
  const [showFormOverlay, setShowFormOverlay] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showFriendsForm, setShowFriendsForm] = useState(false);
  const [showChatForm, setShowChatForm] = useState(false);
  const [errors, setErrors] = useState([]);

  const isNavigating =
    navigation.state === "loading" &&
    navigation.location?.pathname.startsWith("/chats");
  const showSkeleton = useSpinDelay(isNavigating, {
    delay: 300,
    minDuration: 400,
  });

  // remove dropdown on any click that isn't the profile's
  useEffect(() => {
    window.addEventListener("click", (event) => {
      if (
        event.target.dataset.type !== "profile" &&
        event.target.parentNode.dataset.type !== "profile"
      ) {
        setShowProfileDropdown(false);
      }
    });
  }, []);

  function handleSidebarClick() {
    setShowSidebar(!showSidebar);
    setShowSidebarOverlay(!showSidebarOverlay);
  }

  function handleSidebarOverlayClick() {
    setShowSidebarOverlay(false);
    setShowSidebar(false);
  }

  function handleFormOverlayClick() {
    setShowFriendsForm(false);
    setShowChatForm(false);
    setShowFormOverlay(false);
  }

  function handleProfileDropdownClick() {
    setShowProfileDropdown(!showProfileDropdown);
  }

  function handleChatButtonClick() {
    setShowChatForm(true);
    setShowFormOverlay(true);
  }

  function handleFriendsClick() {
    setShowFriendsForm(true);
    setShowFormOverlay(true);
  }

  function handleSidebarLiClick() {
    setShowSidebarOverlay(false);
    setShowSidebar(false);
  }

  async function handleSignOutClick() {
    const url = `${import.meta.env.VITE_SERVER_URL}/sign-out`;

    try {
      const response = await fetch(url, {
        method: "POST",
      });

      const result = await response.json();

      if (result.status === "success") {
        // remove all items in local storage
        localStorage.clear();

        handleSidebarClick();
        return navigate("/sign-in", { replace: true });
      } else {
        console.error(result);
        return result;
      }
    } catch {
      setErrors(true);
    }
  }

  if (errors && errors.includes("auth")) {
    return (
      <div className={styles.errorContainer}>
        <p>
          There was an error with the authentication check. Please try again
          later.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.pageContainer}>
      {showFriendsForm && <MessageForm user={user} />}
      {showChatForm && (
        <ChatForm
          user={user}
          setShowChatForm={setShowChatForm}
          setShowFormOverlay={setShowFormOverlay}
        />
      )}
      <nav
        className={`${styles.navbar} ${showSidebar ? styles.showSidebar : styles.hideSidebar}`}
      >
        <ul>
          <li className={styles.logoLi}>
            <Link
              to="/"
              className={styles.logoLink}
              onClick={handleSidebarLiClick}
            >
              <img src={logoSvg} width="40" height="40" alt="Logo" />
              <span className={styles.sidebarText}>Message</span>
            </Link>
            <button
              type="button"
              className={styles.sidebarButton}
              onClick={handleSidebarClick}
            >
              <span
                className={`material-symbols-outlined ${styles.sidebarIcon}`}
              >
                <span className={styles.menuIcon}>menu</span>
                <span className={styles.openSidebarIcon}>
                  arrow_forward_ios
                </span>
                <span className={styles.closeSidebarIcon}>arrow_back_ios</span>
              </span>
            </button>
          </li>
          <li className={styles.messagesParentLi}>
            <ul className={styles.messagesUl}>
              <li onClick={handleSidebarLiClick}>
                <Link to="/" className={styles.homeLink}>
                  <span
                    className={`material-symbols-outlined ${styles.homeIcon}`}
                  >
                    home
                  </span>
                  <span className={styles.sidebarText}>Home</span>
                </Link>
              </li>
              {chats === "error" && (
                <li className={styles.chatsError}>
                  <span
                    className={`material-symbols-outlined ${styles.errorIcon}`}
                  >
                    error
                  </span>
                  <span className={styles.sidebarText}>
                    There was an error getting the chats. Please try again
                    later.
                  </span>
                </li>
              )}
              {chats !== "error" && chats.length > 0 ? (
                <li className={styles.chatsUlContainer}>
                  <ul className={styles.chatsUl}>
                    {chats.map((chat) => {
                      // excludes user in the group chat image (unnecessary)
                      const groupChatMembers = chat.members
                        .filter((member) => member.id !== user.id)
                        .slice(0, 4);
                      return (
                        <li key={chat.id} onClick={handleSidebarLiClick}>
                          <Link to={`/chats/${chat.id}`}>
                            {chat.name ? (
                              <div className={styles.groupChatImageContainer}>
                                <div className={styles.groupChatImage}>
                                  {groupChatMembers.map((member) => (
                                    <img
                                      key={member.username}
                                      src={member.profile}
                                      alt={`${member.username}'s profile picture`}
                                      width="32"
                                    />
                                  ))}
                                </div>
                                {chat.members.length - 1 > 4 && (
                                  <p className={styles.membersCount}>
                                    <span>{chat.members.length - 1}</span>
                                  </p>
                                )}
                              </div>
                            ) : (
                              <img
                                src={groupChatMembers[0].profile}
                                alt={`${groupChatMembers[0].username}'s profile picture`}
                                width="32"
                                className={styles.profilePicture}
                              />
                            )}
                            <p className={styles.sidebarText}>
                              {chat.name
                                ? chat.name
                                : groupChatMembers[0].username}
                            </p>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </li>
              ) : (
                chats !== "error" && (
                  <li>
                    <p
                      className={`${styles.emptyChatsPara} ${styles.sidebarText}`}
                    >
                      You have no chats right now.
                    </p>
                  </li>
                )
              )}
              <li>
                <button
                  type="button"
                  className={styles.chatButton}
                  onClick={handleChatButtonClick}
                >
                  <span
                    className={`material-symbols-outlined ${styles.chatIcon}`}
                  >
                    add
                  </span>
                  <span className={styles.sidebarText}>New chat</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className={styles.friendsButton}
                  onClick={handleFriendsClick}
                >
                  <span
                    className={`material-symbols-outlined ${styles.friendIcon}`}
                  >
                    group_add
                  </span>
                  <span className={styles.sidebarText}>Friends</span>
                </button>
              </li>
            </ul>
          </li>
          <li className={styles.profileLi}>
            {user ? (
              <div className={styles.profileContainer}>
                <button
                  type="button"
                  data-type="profile"
                  className={`${styles.dropdownButton} ${styles.signedInButton}`}
                  onClick={handleProfileDropdownClick}
                >
                  <img
                    src={user.profile}
                    alt="Your profile picture"
                    width="40"
                    className={styles.profilePicture}
                  />
                  <p className={styles.sidebarText}>{user.username}</p>
                  <span
                    className={`material-symbols-outlined ${styles.dropdownIcon} ${styles.sidebarText}`}
                  >
                    keyboard_arrow_down
                  </span>
                </button>
                <ul
                  className={`${styles.profileDropdown} ${showProfileDropdown ? null : styles.hidden}`}
                >
                  <li>
                    <button
                      type="button"
                      data-type="profile"
                      onClick={handleSignOutClick}
                    >
                      <span
                        className={`material-symbols-outlined ${styles.signOutIcon}`}
                      >
                        logout
                      </span>
                      Sign out
                    </button>
                  </li>
                  <li>
                    <Link
                      to={`/users/${user.id}/settings`}
                      className={styles.settingsLink}
                      onClick={handleSidebarLiClick}
                    >
                      <span
                        className={`material-symbols-outlined ${styles.settingsIcon}`}
                      >
                        settings
                      </span>
                      Settings
                    </Link>
                  </li>
                </ul>
              </div>
            ) : (
              <Link
                to="/sign-in"
                className={`${styles.dropdownButton} ${styles.notSignedInButton}`}
                onClick={handleSidebarLiClick}
              >
                <span
                  className={`material-symbols-outlined ${styles.signInIcon}`}
                >
                  login
                </span>
                <p className={styles.sidebarText}>Sign in</p>
              </Link>
            )}
          </li>
        </ul>
      </nav>
      <main className={styles.mainContent}>
        {showSkeleton ? <ChatSkeleton /> : <Outlet context={user} />}
      </main>
      <div
        className={`overlay ${showSidebarOverlay ? "showOverlay" : ""}`}
        onClick={handleSidebarOverlayClick}
      ></div>
      <div
        className={`form-overlay ${showFormOverlay ? "showOverlay" : ""}`}
        onClick={handleFormOverlayClick}
      ></div>
    </div>
  );
}

export { App };
