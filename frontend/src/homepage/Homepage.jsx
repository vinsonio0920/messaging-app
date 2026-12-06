import { homepageEvent } from "../assets";
import styles from "./Homepage.module.css";

const Homepage = () => {
  return (
    <>
      <h1>Home. Testing timing is the key</h1>
      <section className={styles.usersSection}></section>
      <section className={styles.eventSection}>
        <img
          width="400"
          src={homepageEvent}
          alt="Three people in business smart outfits talking to each other."
        />
        <p>MessageCon 2026</p>
        <p>
          MessageCon pioneers and synergizes next-gen messaging technology and
          ecosystems to empower global connection. Let's connect the world
          together™!
        </p>
      </section>
      <section className={styles.chatsSection}>
        {/* get the two most recent chats, also account for none or just one chat */}
      </section>
      <ul className={styles.friendsOnline}>
        <li>Friends currently online5</li>
      </ul>
    </>
  );
};

export { Homepage };
