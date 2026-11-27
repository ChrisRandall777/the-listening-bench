import { useState } from 'react';

/** Renders an image from /public/images; shows `children` as a placeholder if the file is missing. */
export default function ImageSlot({ src, alt, className, children }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={className} role="img" aria-label={alt}>
        {children}
      </div>
    );
  }
  return <img className={className} src={src} alt={alt} onError={(e) => {setFailed(true)}} />;
}
