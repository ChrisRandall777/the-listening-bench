import { education } from '../../data/content.js';
import styles from './Credentials.module.css';

export default function Credentials() {
  return (
    <section id="education" className={styles.section} aria-labelledby="edu-title">
      <div className={styles.card}>
        <h2 id="edu-title" className={styles.heading}>{education.heading}</h2>
        {education.degrees.map((d) => (
          <div key={d.degree} className={styles.degree}>
            <h3>{d.degree}</h3>
            <p>{d.school}<br />{d.place}</p>
          </div>
        ))}
      </div>
      <p className={styles.ordination}>
        {education.ordination.map((line) => <span key={line}>{line}</span>)}
      </p>
    </section>
  );
}
