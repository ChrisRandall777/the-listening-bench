import { about } from '../../data/content.js';
import styles from './About.module.css';

export default function About() {
  return (
    <section id="about" className={styles.about} aria-labelledby="about-title">
      <div className={styles.inner}>
        <h2 id="about-title" className={styles.heading}>{about.heading}</h2>
        {about.paragraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
        <p className={styles.closing}>{about.closing}</p>
      </div>
    </section>
  );
}
