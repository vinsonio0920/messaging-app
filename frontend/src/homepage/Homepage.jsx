import { Link, useLoaderData, useOutletContext } from "react-router";
import { homepageEvent } from "../assets";
import DOMPurify from "dompurify";
import styles from "./Homepage.module.css";

const ChatOverview = ({ chat, user }) => {
  const otherUser = chat.members?.find((member) => member.id !== user.id);
  // place newest messages at bottom instead of top
  const reversedMessages = chat.messages.toReversed();

  return (
    <Link to={`/chats/${chat.id}`}>
      <div className={styles.chatContainer}>
        <header className={styles.chatHeader}>
          {chat?.name ? (
            <div className={styles.groupChatImage}>
              {chat?.members
                .filter((member) => member.id !== user.id)
                .slice(0, 4)
                .map((member) => (
                  <img
                    key={member.username}
                    src={member.profile}
                    alt={`${member.username}'s profile picture`}
                    width="32"
                  />
                ))}
            </div>
          ) : (
            <img
              src={otherUser?.profile}
              alt={`${otherUser?.username}'s profile picture`}
              width="32"
              className={styles.profilePicture}
            />
          )}
          <h3>{chat?.name ? chat?.name : otherUser?.username}</h3>
        </header>
        {chat.messages.length === 0 ? (
          <p className={styles.emptyMessagesPara}>No messages yet</p>
        ) : (
          <ul className={styles.messagesUl}>
            {reversedMessages.map((message) => (
              <li
                className={`${styles.messageLi} ${styles.groupedMessage} ${message.senderId === user.id ? styles.isUsersMessage : ""}`}
                key={message.id}
              >
                <img
                  src={
                    chat.members.find(
                      (member) => member.id === message.senderId,
                    )?.profile
                  }
                  alt={`${chat.members.find((member) => member.id === message.senderId)?.username}'s profile picture`}
                  width="32"
                  className={`${styles.profilePicture}`}
                />
                <div className={styles.messageRight}>
                  <div>
                    <div>
                      <div className={styles.messageContent}>
                        <div>
                          {message.message && (
                            <p className={styles.messageText}>
                              {/* split the messages by newlines, then map them out */}
                              {message.message
                                .split("\r\n")
                                .map((text, index) => (
                                  <span key={index}>
                                    {DOMPurify.sanitize(text)}
                                  </span>
                                ))}
                            </p>
                          )}
                          {message.image && (
                            <img
                              src={message.image}
                              alt="Image file"
                              width="150"
                              className={styles.messageImage}
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Link>
  );
};

const Homepage = () => {
  const { usersCount, onlineUsers, users, chats } = useLoaderData();
  const user = useOutletContext();

  return (
    <div className={`${styles.homepageContainer} homepage`}>
      <section className={styles.eventSection}>
        <img
          width="200"
          src={homepageEvent}
          alt="Three people in business smart outfits talking to each other."
          className={styles.eventImage}
        />
        <p className={styles.eventPara}>
          <strong>Event</strong>
        </p>
        <div className={styles.eventTextContainer}>
          <h2>MessageCon 2026</h2>
          <p>
            MessageCon pioneers and synergizes next-gen messaging technology and
            ecosystems to empower global connection.{" "}
            <span>Let's connect the world together™!</span>
          </p>
        </div>
      </section>
      <section className={styles.chatsSection}>
        <h2>Suggested Chats</h2>
        {chats.length === 0 ? (
          <div className={styles.emptyChatsContainer}>
            <p>No chats right now</p>
          </div>
        ) : (
          <div className={styles.chatsContainer}>
            {chats.map((chat) => (
              <ChatOverview key={chat.id} chat={chat} user={user} />
            ))}
          </div>
        )}
      </section>
      <section className={styles.usersSection}>
        <h2>Users</h2>
        <p className={styles.usersCount}>
          {usersCount} total users, {onlineUsers.length} online
        </p>
        <ul className={styles.usersList}>
          {onlineUsers.map((user) => (
            <li key={user.id}>
              <div className={styles.profileContainer}>
                <img
                  src={user.profile}
                  width="40"
                  alt={`${user.username}'s profile picture`}
                  className={styles.profilePicture}
                />
                <span className={styles.onlineIcon} />
              </div>
              <div className={styles.userText}>
                <p>{user.username}</p>
              </div>
            </li>
          ))}
          {users.map((user) => (
            <li key={user.id}>
              <img
                src={user.profile}
                width="40"
                alt={`${user.username}'s profile picture`}
                className={styles.profilePicture}
              />
              <div className={styles.userText}>
                <p>{user.username}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export { Homepage };
