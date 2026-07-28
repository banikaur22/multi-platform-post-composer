# Multi-Platform Post Composer

A university lab project built with React + Vite.

Write a post once and preview it for Twitter, Instagram, and LinkedIn — with real-time character counting and platform-specific validation.

## Features

- Select one or more platforms (Twitter 280, Instagram 2200, LinkedIn 3000 chars)
- Real-time character counter with progress bar per platform
- Warning when approaching the limit, error when exceeded
- Image attachment (filename display, no backend)
- Live preview panel showing platforms, content, and media
- Publish button disabled until all validation passes
- Fully responsive — works on desktop and mobile

## Tech Stack

- React 18 (functional components + useState)
- Vite 5
- Plain CSS (no Tailwind, no UI libraries)

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)
