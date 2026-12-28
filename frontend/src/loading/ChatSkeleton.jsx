import styles from "./ChatSkeleton.module.css";

const ChatSkeleton = () => {
  return (
    <>
      <header className={styles.chatHeader}>
        <div className={styles.leftHeader}>
          <div className={styles.profilePicture}></div>
          <div className={styles.chatName}></div>
        </div>
        <div className={styles.chatStartDate}></div>
      </header>
      <div className={styles.messageForm}>
        <div className={styles.submitButton}></div>
      </div>
    </>
  );
};

export { ChatSkeleton };
