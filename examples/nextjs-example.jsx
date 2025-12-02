/**
 * Next.js Example - Vercel Web Analytics Integration
 * 
 * For Next.js applications, add this to your _app.js or _app.tsx file
 */

import { inject } from '@vercel/analytics';
import { useEffect } from 'react';

function MyApp({ Component, pageProps }) {
  useEffect(() => {
    // Initialize Vercel Web Analytics on the client side
    inject();
  }, []);

  return <Component {...pageProps} />;
}

export default MyApp;

/**
 * Alternative: Using Next.js App Router (app directory)
 * Add this to your root layout.js or layout.tsx:
 * 
 * import { inject } from '@vercel/analytics';
 * 
 * export default function RootLayout({ children }) {
 *   useEffect(() => {
 *     inject();
 *   }, []);
 * 
 *   return (
 *     <html lang="en">
 *       <body>{children}</body>
 *     </html>
 *   );
 * }
 */
