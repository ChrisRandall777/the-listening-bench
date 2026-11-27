import { profile, site } from '../../data/content.js';
import ImageSlot from '../ImageSlot/ImageSlot.jsx';
import styles from './Profile.module.css';

export default function Profile() {
  return (
    <section id="profile" className={styles.profile} aria-labelledby="profile-title">
      <div className={styles.card}>
        {/* <ImageSlot src="/images/portrait.jpg" alt={`Portrait of ${site.name}`} className={styles.photo}>
          <svg viewBox="0 0 120 150" className={styles.silhouette} aria-hidden="true">
            <circle cx="60" cy="52" r="26" fill="#b9c39a" />
            <path d="M10 150c0-42 22-62 50-62s50 20 50 62z" fill="#b9c39a" />
          </svg>
          <span className={styles.hint}>Add public/images/portrait.jpg</span>
        </ImageSlot> */}

        <h2 id="profile-title" className={styles.name}>{site.name}</h2>

        <ul className={styles.facts}>
          {profile.facts.map((f) => <li key={f}>{f}</li>)}
        </ul>

        <h3 className={styles.careersHeading}>{profile.careersHeading}</h3>
        <ul className={styles.facts}>
          {profile.careers.map((c) => <li key={c}>{c}</li>)}
        </ul>
      </div>
    </section>
  );
}
