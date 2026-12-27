# My Portfolio

A developer portfolio built with **Next.js, React, TypeScript, and Strapi**.

**[Visit the live portfolio](https://andrearc.com)** · **[Source code](https://github.com/azeriand/my-portfolio)**

This repository contains a content-managed portfolio with a Next.js frontend and a Strapi CMS backend. The frontend retrieves content from Strapi and is configured to generate a static site for deployment.

## Architecture

The project is split into two applications:

| Application | Location | Purpose |
|---|---|---|
| Frontend | `frontend/` | Next.js website, content rendering, static site generation |
| CMS backend | `backend/` | Strapi 5 content management API |

### Frontend
- Next.js App Router and React Server Components.
- TypeScript and Tailwind CSS.
- Strapi client integration for content retrieval.
- Static export (`output: "export"`) for static hosting.
- Build-time image download: article cover images are retrieved from Strapi and saved to `frontend/public/uploads` before the Next.js build.
- React Compiler enabled in the Next.js configuration.

### CMS
- Strapi 5.
- SQLite through `better-sqlite3` in the checked-in backend dependencies.
- Strapi Users & Permissions plugin.
- Content types and media managed through the Strapi admin interface.

## Tech stack

| Area | Technologies |
|---|---|
| Frontend | Next.js 16, React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| CMS / API | Strapi 5, `@strapi/client` |
| Database | SQLite (`better-sqlite3`) |
| Build | Next.js static export |
| Deployment | GitHub Actions / GitHub Pages |

## Local development

### Requirements
- Node.js `20.19.5` (see `.nvmrc`).
- npm.

### 1. Install dependencies

Install the root dependency used to run both applications:

```bash
npm install
```

Install the backend and frontend dependencies:

```bash
npm install --prefix backend
npm install --prefix frontend
```

### 2. Start the applications

From the repository root:

```bash
npm run dev
```

The root development script starts the Strapi backend and Next.js frontend concurrently.

- Strapi: [http://localhost:1337](http://localhost:1337)
- Next.js: [http://localhost:3000](http://localhost:3000)

Open the Strapi admin interface to complete the initial CMS setup and create or populate the content used by the frontend.

### 3. Configure the frontend CMS URL

The frontend image-download script reads `NEXT_PUBLIC_STRAPI_URL`. It defaults to `http://localhost:1337` when the variable is not set.

For a different CMS instance, configure the variable in the frontend environment:

```dotenv
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
```

The CMS must be running and contain the expected article content before building the frontend, because the build script downloads article cover images from the Strapi API.

## Build

From the repository root:

```bash
npm run build
```

This runs the Strapi build followed by the frontend build. The frontend build first runs `scripts/download-strapi-images.js`, then executes `next build`.

The frontend Next.js configuration uses static export. The generated static output is intended for static hosting; the repository's deployment workflow handles publishing.

To build an individual application:

```bash
npm run build:backend
npm run build:frontend
```

## Useful scripts

Run these commands from the repository root:

| Command | Description |
|---|---|
| `npm run dev` | Start Strapi and Next.js concurrently |
| `npm run build` | Build backend and frontend |
| `npm run build:backend` | Build the Strapi application |
| `npm run build:frontend` | Download CMS images and build the static frontend |
| `npm run start:backend` | Start the Strapi backend |
| `npm run export` | Run the frontend build script |

## Deployment notes

The frontend is configured for static export (`output: "export"`) and has image optimization disabled for static hosting compatibility. The repository includes GitHub Pages deployment-related files and workflows.

The CMS is separate from the exported frontend. Content changes in Strapi need to be reflected in a new frontend build so that the generated static site contains the updated content and downloaded images.

## Project status

A personal portfolio project demonstrating a content-managed website, a separate CMS backend, static generation, build-time asset handling, and automated deployment.
