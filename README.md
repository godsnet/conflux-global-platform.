# Conflux Global Platform

A modern web platform with integrated Vercel Web Analytics for real-time insights and performance monitoring.

## Features

- ✅ Vercel Web Analytics integration
- 🚀 Modern build setup with Vite
- 📊 Privacy-friendly analytics tracking
- 🎯 Multiple framework examples (React, Next.js, Vue.js)
- 🔧 ESLint configuration for code quality

## Quick Start

### Installation

Install dependencies using your preferred package manager:

```bash
npm install
# or
pnpm install
# or
yarn install
# or
bun install
```

### Development

Run the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Build

Create a production build:

```bash
npm run build
```

### Lint

Check code quality:

```bash
npm run lint
```

## Vercel Web Analytics

This project includes Vercel Web Analytics for tracking user interactions and performance metrics. The analytics are initialized in `src/main.js` using the `@vercel/analytics` package.

For detailed information about the analytics integration, see [VERCEL_ANALYTICS.md](./VERCEL_ANALYTICS.md).

### Framework Examples

The `examples/` directory contains integration examples for:
- **React** - `examples/react-example.jsx`
- **Next.js** - `examples/nextjs-example.jsx`
- **Vue.js** - `examples/vue-example.js`
- **Plain HTML** - `examples/plain-html-example.html`

## Project Structure

```
.
├── src/
│   └── main.js           # Application entry point with analytics
├── examples/             # Framework-specific examples
│   ├── react-example.jsx
│   ├── nextjs-example.jsx
│   ├── vue-example.js
│   └── plain-html-example.html
├── index.html            # Main HTML file
├── package.json          # Project dependencies
├── vite.config.js        # Vite configuration
├── .eslintrc.json        # ESLint configuration
└── VERCEL_ANALYTICS.md   # Analytics documentation

```

## Deployment

This project is optimized for deployment on Vercel:

1. Push your code to GitHub
2. Import the repository in Vercel
3. Deploy with default settings
4. Analytics will automatically start tracking

## Documentation

- [Vercel Analytics Integration Guide](./VERCEL_ANALYTICS.md) - Detailed analytics documentation
- [Vercel Documentation](https://vercel.com/docs) - Official Vercel docs

## License

MIT

## Author

godsnet
