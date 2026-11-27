import { site } from '../../data/content.js';
import ImageSlot from '../ImageSlot/ImageSlot.jsx';
import styles from './Hero.module.css';

function BenchPlaceholder() {
  return (
    <svg viewBox="0 0 400 280" className={styles.placeholder} aria-hidden="true">
      <ellipse cx="200" cy="130" rx="170" ry="115" fill="var(--leaf)" opacity="0.55" />
      {Array.from({ length: 34 }).map((_, i) => {
        const a = (i / 34) * Math.PI * 2;
        const r = 70 + ((i * 37) % 60);
        return <circle key={i} cx={200 + Math.cos(a) * r * 1.2} cy={125 + Math.sin(a) * r * 0.8} r={9 + (i % 4) * 2} fill="var(--rose)" opacity="0.75" />;
      })}
      <g fill="#8d8579">
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={130 + i * 28} y="120" width="14" height="70" rx="3" />)}
        <rect x="120" y="190" width="170" height="14" rx="3" />
        <rect x="132" y="204" width="12" height="40" />
        <rect x="268" y="204" width="12" height="40" />
      </g>
      <ellipse cx="200" cy="255" rx="150" ry="14" fill="var(--leaf)" opacity="0.5" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title">
      <img src="/images/flower_border.png" alt="" className={styles.background} aria-hidden="true" />
      <div className={styles.content}>
        <h1 id="hero-title" className={styles.title}>{site.title}</h1>

        <ImageSlot src="/images/bench.png" alt="Watercolor of a wooden garden bench among pink flowers" className={styles.bench}>
          <BenchPlaceholder />
        </ImageSlot>

        <p className={styles.role}>{site.role}</p>
        <p className={styles.name}>{site.name}</p>

        <div className={styles.actions}>
          <a className={styles.primary} href="#contact">Get in touch</a>
          <a className={styles.secondary} href="#about">About the listening bench</a>
        </div>
      </div>
    </section>
  );
}
