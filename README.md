# Crafter Radhu

A handmade-crafts portfolio built with Next.js. Browse craft projects, read project guides, learn about Radhu, and get in touch.

## Features

- Home page introducing Crafter Radhu and featuring selected projects
- Craft gallery with categories and individual project pages
- Step-by-step craft guides with materials, tools, and tips
- About and contact pages
- Responsive layouts and locally stored craft images

## Tech stack

- Next.js 16 with the App Router
- React 19 and TypeScript
- CSS modules-by-file (plain CSS imported by route and component)
- Lucide React and Font Awesome icons

## Getting started

### Requirements

- Node.js compatible with the installed Next.js version
- npm

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |

## Project structure

```text
app/
├── about/             About page
├── contact/           Contact page
├── crafts/            Craft gallery and project detail pages
├── components/        Shared UI components
├── data/              Craft listings and project guide content
├── Images/craft/      Craft photography and images
├── layout.tsx         Shared application layout and metadata
└── page.tsx           Home page
```

Craft listings and their guide content are maintained in `app/data/crafts.ts` and `app/data/craft-info.ts`.
"# Crafter_Radhu" 
