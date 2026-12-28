import { useEffect, useState } from "react";
import { loadingRingSvg } from "../assets";
import styles from "./HydrateElement.module.css";

// notifies the user that the website is working while waiting
// for the backend server to wake up in production
const HydrateElement = () => {
  // give a 1.5 second delay so it doesn't show every refresh
  const [isSlow, setIsSlow] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setIsSlow(true), 2000); // 2 second delay
    return () => clearTimeout(timer);
  }, []);

  // return nothing for personal styling reason
  if (!isSlow) return null;

  return (
    <div className={styles.hydrateElementContainer}>
      <p>Waking up the server...</p>
      <p>
        Render's free-tier plan takes around 30 seconds to wake up after a
        period of inactivity.
      </p>
      <img
        src={loadingRingSvg}
        alt="Loading icon"
        width="40"
        className={styles.loadingIcon}
      />
    </div>
  );
};

export { HydrateElement };
