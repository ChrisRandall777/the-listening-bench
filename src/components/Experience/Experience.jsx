import { experience } from '../../data/content.js';
import styles from './Experience.module.css';

export default function Experience() {
  return (
    <section id="experience" className={styles.experience} aria-labelledby="exp-title">
      <div className={styles.inner}>
        <h2 id="exp-title" className={styles.heading}>Experience</h2>
        <div className={styles.grid}>
          {experience.map((group) => (
            <article key={group.title} className={styles.group}>
              <h3 className={styles.title}>
                {group.title}
                {group.place && <em className={styles.place}>, {group.place}</em>}
              </h3>
              <ul className={styles.list}>
                {group.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
