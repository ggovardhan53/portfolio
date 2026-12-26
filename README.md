# Obsidian & Gold Portfolio

An interactive portfolio site for Govardhan Naidu S R, built with React, Vite, and Three.js. It presents projects in AI and machine learning, computer vision, embedded IoT, and visual design.

## Features

- Interactive 3D scene built with React Three Fiber and Three.js.
- Project case studies with technical summaries, specifications, and image galleries.
- Responsive layout with keyboard controls for project case studies.
- Project content maintained in `src/data/portfolio.js`.

## Tech stack

- React 18
- Vite 6
- Three.js, React Three Fiber, and Drei
- Lucide React icons

## Run locally

Requires Node.js and npm.

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Build

```bash
npm run build
npm run preview
```

## Update the portfolio

- Edit project descriptions, skills, visuals, and social links in `src/data/portfolio.js`.
- Add portfolio images under `public/assets/portfolio/` and reference them with `/assets/portfolio/<filename>`.

