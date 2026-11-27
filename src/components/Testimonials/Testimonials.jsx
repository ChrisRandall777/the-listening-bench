import { comments, commentAuthor, quotes } from '../../data/content.js';
import styles from './Testimonials.module.css';

export default function Testimonials() {
  return (
    <section id="comments" className={styles.section} aria-labelledby="comments-title">
      <div className={styles.inner}>
        <div className={styles.comments}>
          <h2 id="comments-title" className={styles.heading}>Comments</h2>
          {comments.map((text) => (
            <figure key={text.slice(0, 24)} className={styles.figure}>
              <blockquote>&ldquo;{text}&rdquo;</blockquote>
              <figcaption>&ndash; {commentAuthor}</figcaption>
            </figure>
          ))}
        </div>

        <div className={styles.quotes}>
          <h2 className={styles.heading}>Quotes</h2>
          {quotes.map((q) => (
            <figure key={q.text.slice(0, 24)} className={styles.figure}>
              <blockquote>&ldquo;{q.text}&rdquo;</blockquote>
              {q.author && <figcaption>&ndash; {q.author}</figcaption>}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
