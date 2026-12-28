import styles from "./ChatSkeleton.module.css";

const ChatSkeleton = () => {
  return (
    <>
      <header className={styles.chatHeader}>
        <div className={`${styles.profilePicture} pulse`}></div>
        <div className={styles.profileInfo}>
          <div className={`${styles.chatName} pulse`}></div>
          <div className={`${styles.chatStartDate} pulse`}></div>
        </div>
      </header>
      <div className={`${styles.messageForm} pulse`}>
        <div className={`${styles.submitButton} pulse`}></div>
      </div>
    </>
  );
};

export { ChatSkeleton };
