<div align="center">

<img src="public/bee.png" alt="Flexbox Bee logo" width="96" />

# Flexbox Bee

A quick, playful way to refresh your Tailwind CSS flexbox skills: type real classes, move the bees, land them on their targets.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1-38BDF8?logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)

</div>

---

## Why Flexbox Bee?

These days most of us let AI write our markup. You describe a layout, Copilot or Claude spits out a wall of `flex items-center justify-between gap-4`, and it just works... until it doesn't. Then you're staring at classes you didn't write and can't quite remember what `self-end` does versus `items-end`.

Flexbox Bee is a 10-minute workout to keep those fundamentals sharp:

- 🧠 **No autocomplete, no AI.** Just you and an empty `class=""`.
- ⚡ **Instant feedback.** The layout updates as you type, so you *see* what each class does.
- 🎯 **Real Tailwind classes.** Exactly what you'd write in a real project, so it carries straight over to your code.


## How it works

Each level shows three bees and a set of dashed "ghost" targets. Write the right Tailwind classes into the code editor and the bees move live. When every bee sits on its target, the level is solved.

## Features

- **21 levels** across five flexbox topics, from simple centering to combined layouts
- **Live preview**: the playground re-renders as you type
- **Three difficulty modes**

  | Mode   | Level description | Hints | Docs link |
  | ------ | :---------------: | :---: | :-------: |
  | 🐝 Easy     | ✅ | ✅ | –  |
  | 🐝🐝 Medium | ✅ | –  | ✅ |
  | 🐝🐝🐝 Hard | –  | –  | –  |

- **Progress bar** that tracks how far you are through the levels
- **Confetti** when you finish the last level 🎉
- **Responsive layout** that works on desktop and mobile

## Topics covered

| Topic             | Levels | Example classes |
| ----------------- | :----: | --------------- |
| `justify-content` | 5 | `justify-center`, `justify-between`, `justify-evenly` |
| `align-items`     | 5 | `items-center`, `items-end` |
| `align-self`      | 5 | `self-start`, `self-center`, `self-end` |
| `flex-direction`  | 3 | `flex-row-reverse`, `flex-col`, `flex-col-reverse` |
| `flex`            | 3 | `flex-1`, `flex-auto` |

## How to play

1. Read the level goal (shown on Easy and Medium).
2. Type Tailwind classes into the parent `<div class="...">` input. Some levels also ask for classes on individual bees.
3. Watch the bees move in the playground on the right.
4. When the playground border turns **green**, the level is solved. Click **Next** to continue.

Stuck? On **Easy**, click **Hint** to see the classes you need and what they do. On **Medium**, follow the link to the matching Tailwind docs page.

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 20 or later
- [pnpm](https://pnpm.io/) (npm or yarn also work)

### Install and run

```bash
git clone https://github.com/Achiraisuru/tailwind-flexbox--bee.git
cd tailwind-flexbox--bee
pnpm install
pnpm dev
```

Then open the URL Vite prints, usually http://localhost:5173.

### Scripts

| Command        | What it does |
| -------------- | ------------ |
| `pnpm dev`     | Start the development server with hot reload |
| `pnpm build`   | Type-check and build for production into `dist/` |
| `pnpm preview` | Serve the production build locally |
| `pnpm lint`    | Run ESLint |

## Tech stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) for the dev server and build
- [Tailwind CSS v4](https://tailwindcss.com/) via `@tailwindcss/vite`
- [shadcn/ui](https://ui.shadcn.com/) components built on [Radix UI](https://www.radix-ui.com/)
- [lucide-react](https://lucide.dev/) icons
- [canvas-confetti](https://github.com/catdad/canvas-confetti) for the finish celebration
- [Vercel Analytics](https://vercel.com/analytics)

---

<div align="center">
Made with 💛 and Tailwind CSS, typed by hand.<br/>
<sub>Let the AI write the code. Make sure you still understand it.</sub>
</div>
