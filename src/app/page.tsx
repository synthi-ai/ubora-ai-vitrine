'use client';

import { useEffect } from 'react';

// Static-export friendly root redirect to the default locale.
export default function RootRedirect() {
  useEffect(() => {
    const stored = typeof navigator !== 'undefined' && navigator.language?.startsWith('en') ? 'en' : 'fr';
    window.location.replace(`/${stored}/`);
  }, []);
  return (
    <main style={{ display: 'grid', placeItems: 'center', minHeight: '100vh' }}>
      <a href="/fr/">Ubora-AI →</a>
    </main>
  );
}
