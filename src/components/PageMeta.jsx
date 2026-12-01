import { useEffect } from 'react';

/**
 * Updates document title, meta description, and Open Graph tags per page.
 * Shows "সুতো ঘর · Suto Ghor" in every page title.
 */
export function PageMeta({ title, description }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | সুতো ঘর · Suto Ghor`
      : 'সুতো ঘর · Suto Ghor — হাতে বোনা, গল্পে গাঁথা';
    document.title = fullTitle;

    if (description) {
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', description);
      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute('content', description);
      const twDesc = document.querySelector('meta[name="twitter:description"]');
      if (twDesc) twDesc.setAttribute('content', description);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', fullTitle);
    const twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute('content', fullTitle);
  }, [title, description]);

  return null;
}
