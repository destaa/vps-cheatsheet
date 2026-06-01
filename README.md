# VPS IPv6 Cheatsheet

Static cheatsheet built with Next.js SSG.

## Cloudflare Pages Deployment

| Setting | Value |
|---|---|
| Framework preset | Next.js (Static HTML Export) |
| Build command | `npm run build` |
| Build output directory | `out` |
| Node.js version | `18` (set in Environment Variables: `NODE_VERSION = 18`) |

## Local Dev

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
# output: ./out/
```
