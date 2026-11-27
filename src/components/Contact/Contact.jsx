import { useState } from 'react';
import { site } from '../../data/content.js';
import styles from './Contact.module.css';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-title">
      <div className={styles.inner}>
        <h2 id="contact-title" className={styles.heading}>The Listening Bench</h2>
        <p className={styles.name}>{site.name}</p>
        <p className={styles.details}>
          <a href={site.phoneHref}>{site.phone}</a><br />
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
        <div className={styles.actions}>
          <a className={styles.primary} href={site.phoneHref}>Call Marge</a>
          <a className={styles.secondary} href={`mailto:${site.email}`}>Send an email</a>
          <button type="button" className={styles.secondary} onClick={copyEmail} aria-live="polite">
            {copied ? 'Email copied' : 'Copy email'}
          </button>
        </div>
      </div>
    </section>
  );
}
