import React from 'react';
import styles from '../css/Home.module.css';
import {
  FaWhatsapp,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
} from 'react-icons/fa';

function Home() {
  return (
    <section id="home" className={styles.homePage}>
      <div className={styles.homeHeader}>
        <h2>
          ד״ר יצחק סוויד<br />
          <span className={styles.subTitle}>רופא מומחה לעיניים<br /><br /></span>
          <span className={styles.subTitle2}>לקביעת תורים:</span>
        </h2>
      </div>

      <div className={styles.homeContainer}>
        <a
          href="https://wa.me/972585525126"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.contactCard}
        >
          <FaWhatsapp className={styles.contactIcon} />
          <div className={styles.contactText}>וואטסאפ</div>
        </a>

        <a
          href="tel:+972585525126"
          className={styles.contactCard}
        >
          <FaPhone className={styles.contactIcon} />
          <div className={styles.contactText}>התקשר</div>
        </a>

        <a
          href="mailto:dr0585525126@gmail.com"
          className={styles.contactCard}
        >
          <FaEnvelope className={styles.contactIcon} />
          <div className={styles.contactText}>מייל</div>
        </a>

        <a
          href="https://www.google.com/maps?q=בית+וגן+92,+ירושלים"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.contactCard}
        >
          <FaMapMarkerAlt className={styles.contactIcon} />
          <div className={styles.contactText}>בית וגן 92, ירושלים</div>
        </a>
      </div>
      <span className={styles.subTitle3}>לקביעת תורים דרך מאוחדת:</span>
      <div className={styles.homeContainer}>
        <a
          href="tel:*3833"
          className={styles.contactCard}
        >
          <FaPhone className={styles.contactIcon2} />
          <div className={styles.contactText}>התקשר</div>
        </a>
      </div>
    </section>
  );
}

export default Home;
