import { site, hero } from '../../data/content.js';
import styles from './Hero.module.css';
import flowerBorder from '/images/flower_border.png';
import bench from '/images/bench.png';

export default function Hero() {
  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title">
      <img src={flowerBorder} type="image/png" alt="" className={styles.background} aria-hidden="true" />
      <div className={styles.content}>
        <h1 id="hero-title" className={styles.title}>{site.title}</h1>

        <img src={bench} type="image/png" alt="Watercolor of a wooden garden bench among pink flowers" className={styles.bench} />

        <p className={styles.role}>{site.role}</p>
        <p className={styles.name}>{site.name}</p>
        <p>{hero.heroText}</p>

        <div className={styles.actions}>
          <a className={styles.primary} href="#contact">Get in touch</a>
          <a className={styles.secondary} href="#about">About the listening bench</a>
        </div>
      </div>
    </section>
  );
}
