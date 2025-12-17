# Pure React Server-Side Rendering Example

This is a minimal example of server-side rendering (SSR) using pure React without any framework like Next.js or Remix.

## How It Works

1. **Server-Side Rendering**: The Express server uses `renderToString()` from `react-dom/server` to convert React components into HTML strings
2. **HTML Delivery**: The server sends the pre-rendered HTML to the browser
3. **Client-Side Hydration**: React's `hydrateRoot()` attaches event listeners and makes the page interactive

## Project Structure

```
react-ssr-example/
├── App.jsx           # React component
├── server.jsx        # Express server with SSR (source)
├── server.bundle.js  # Bundled server (generated)
├── src/
│   └── client.jsx    # Client-side hydration script (source)
├── public/
│   └── client.js     # Bundled client script (generated)
└── package.json
```

## Setup & Run

1. Install dependencies:
```bash
npm install
```

2. Build and start the server:
```bash
npm run dev    # Auto-rebuilds on changes
# or
npm start      # One-time build and start
```

Note: The `build` script bundles the client code using esbuild (a fast bundler). This is necessary because browsers need bundled code to import React modules.

3. Open http://localhost:3000 in your browser

## Key Concepts

### Server-Side Rendering (`renderToString`)
- Converts React components to static HTML
- Happens on the server before sending to client
- Improves initial page load and SEO

### Client-Side Hydration (`hydrateRoot`)
- React attaches to existing HTML instead of replacing it
- Preserves server-rendered content
- Enables interactivity (event handlers, state updates)

## Notes

- This is a minimal example. Production apps would need:
  - Build tools (Webpack/Vite) for bundling
  - Routing (React Router)
  - Data fetching strategies
  - Code splitting
  - Error boundaries
  - TypeScript support (optional)

## Why SSR?

- **SEO**: Search engines can crawl the HTML content
- **Performance**: Faster initial page load (no blank screen)
- **Social Sharing**: Proper meta tags for social media previews
- **Accessibility**: Content available even with JavaScript disabled
