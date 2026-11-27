import { useEffect, useState } from 'react';
import { nav, site } from '../../data/content.js';
import styles from './Header.module.css';

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a href="#top" className={styles.brand}>{site.title}</a>

        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className={styles.srOnly}>{open ? 'Close menu' : 'Open menu'}</span>
          <span className={`${styles.bars} ${open ? styles.barsOpen : ''}`} aria-hidden="true" />
        </button>

        <nav id="site-nav" className={`${styles.nav} ${open ? styles.navOpen : ''}`} aria-label="Main">
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => setOpen(false)}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
