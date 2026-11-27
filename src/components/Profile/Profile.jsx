import { profile, site } from '../../data/content.js';
import styles from './Profile.module.css';

export default function Profile() {
  return (
    <section id="profile" className={styles.profile} aria-labelledby="profile-title">
      <div className={styles.card}>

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
