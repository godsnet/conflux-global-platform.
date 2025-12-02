# Vercel Web Analytics Integration Guide

This document explains how Vercel Web Analytics has been integrated into the Conflux Global Platform.

## Overview

Vercel Web Analytics provides privacy-friendly, real-time analytics for your web applications. This integration uses the `@vercel/analytics` package.

## Installation

The package has been added as a dependency in `package.json`:

```bash
npm install @vercel/analytics
# or
pnpm add @vercel/analytics
# or
yarn add @vercel/analytics
# or
bun add @vercel/analytics
```

## Integration Methods

### 1. Plain JavaScript/HTML (Current Implementation)

For the main application, analytics is initialized in `src/main.js`:

```javascript
import { inject } from '@vercel/analytics';

// Initialize Vercel Web Analytics
inject();
```

This is called at the application entry point and runs on the client side.

### 2. React Applications

See `examples/react-example.jsx` for a complete example. In your main component:

```javascript
import { inject } from '@vercel/analytics';
import { useEffect } from 'react';

function App() {
  useEffect(() => {
    inject();
  }, []);
  
  return <div>Your app</div>;
}
```

### 3. Next.js Applications

See `examples/nextjs-example.jsx` for implementation details. Add to `_app.js`:

```javascript
import { inject } from '@vercel/analytics';
import { useEffect } from 'react';

function MyApp({ Component, pageProps }) {
  useEffect(() => {
    inject();
  }, []);
  
  return <Component {...pageProps} />;
}
```

### 4. Vue.js Applications

See `examples/vue-example.js`. In your `main.js`:

```javascript
import { inject } from '@vercel/analytics';
import { createApp } from 'vue';

inject();
const app = createApp(App);
app.mount('#app');
```

### 5. Plain HTML Sites

See `examples/plain-html-example.html`. For static HTML sites, you can:

- Use the CDN script tag (no package needed)
- Use ES modules with a CDN
- Build and reference the package locally

## Important Notes

- **Client-Side Only**: The `inject()` function must run on the client side
- **No Route Support**: The basic `inject()` does not include route change tracking
- **Framework Integration**: Follow framework-specific patterns for optimal integration
- **Privacy-Friendly**: Vercel Analytics respects user privacy and doesn't use cookies

## Configuration

The analytics will automatically start tracking:
- Page views
- User interactions
- Performance metrics

No additional configuration is required for basic functionality.

## Verification

After deployment to Vercel:
1. Go to your project dashboard on Vercel
2. Navigate to the Analytics tab
3. Data should start appearing within a few minutes of deployment

## Development

To run the development server:

```bash
npm run dev
```

To build for production:

```bash
npm run build
```

## References

- [Vercel Analytics Documentation](https://vercel.com/docs/analytics)
- [@vercel/analytics on npm](https://www.npmjs.com/package/@vercel/analytics)
- [Vercel Analytics GitHub](https://github.com/vercel/analytics)

## Troubleshooting

### Analytics Not Showing Data

- Ensure the app is deployed to Vercel
- Check that `inject()` is being called on the client side
- Verify the project has analytics enabled in Vercel dashboard
- Allow a few minutes for data to appear

### Build Errors

- Ensure `@vercel/analytics` is installed
- Check that the import path is correct
- Verify your package manager's lock file is up to date

### TypeScript Issues

If using TypeScript, the package includes type definitions. No additional @types package is needed.
