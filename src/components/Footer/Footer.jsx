import { site } from '../../data/content.js';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>&copy; {new Date().getFullYear()} {site.title} &middot; {site.name}</p>
      <a href="#top" className={styles.top}>Back to top</a>
    </footer>
  );
}
