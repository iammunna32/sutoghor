import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { resolveAndTrackShortLink } from '../admin/lib/operationsService';

/**
 * Public vanity link redirector (/go/:slug).
 * Increments click count, preserves UTM params in sessionStorage for order attribution,
 * and navigates to the destination URL.
 */
export function ShortLinkRedirectPage() {
  const { slug } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (!slug) {
      navigate('/shop', { replace: true });
      return;
    }
    const target = resolveAndTrackShortLink(slug);
    if (target) {
      const qs = target.split('?')[1];
      if (qs) {
        try {
          sessionStorage.setItem('sutoghor_landing_utm', qs);
        } catch {
          // ignore
        }
      }
      navigate(target, { replace: true });
    } else {
      navigate('/shop', { replace: true });
    }
  }, [slug, navigate]);

  return (
    <div className="min-h-[50vh] flex items-center justify-center text-sm text-muted">
      Redirecting to Suto Ghor...
    </div>
  );
}
