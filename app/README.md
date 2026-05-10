# Boneyard Tutorial — Pixel-Perfect Skeletons in React

A complete, runnable demo of [boneyard-js](https://boneyard.vercel.app/overview):
a CLI + React library that **captures your real UI** and turns it into
pixel-perfect skeleton loading screens — no manual placeholders, no layout
shift, ~7.5KB runtime.

The project is wired up to show **what Boneyard does, how it works, and the
benefit of using it** versus the alternatives.

---

## What you'll see

The app has three pages, each demonstrating a piece of the workflow:

| Page         | What it teaches                                                                 |
|--------------|---------------------------------------------------------------------------------|
| `/`          | Overview, benefits, the 3-step workflow, and the whole API in one snippet.      |
| `/blog`      | A grid of blog cards — each wrapped in `<Skeleton>` with a unique `name`.       |
| `/dashboard` | Stats, chart, and a table — each loading at its own pace, no layout jumps.      |

A toggle at the top lets you flip every loading state between three modes
side-by-side, so you can **feel** the difference:

- **Blank** — nothing while loading. The page pops in.
- **Spinner** — the classic spinner-in-a-box.
- **Skeleton** — Boneyard bones, animated, captured from the real DOM.

Click **Reload** to re-trigger the loading state without a real backend.

---

## Quick start

```bash
# 1. install deps
npm install

# 2. install the headless browser Boneyard uses to snapshot your UI
npx playwright install

# 3. run the dev server — the Vite plugin auto-captures bones on start
npm run dev
```

Open <http://localhost:5173>. On first start the Vite plugin will spin up a
headless browser, visit your app, and write JSON bone files into
`src/bones/`. Subsequent edits trigger incremental re-captures.

> **No Playwright browser installed yet?** The dev server still works, but
> skeletons will fall back to no-op until the CLI can capture. Run
> `npx playwright install` once and reload.

---

## How Boneyard fits into this project

There are exactly **four** Boneyard-specific touch points. That's the whole
integration:

### 1. `boneyard.config.json` — defaults for capture and runtime

```json
{
  "breakpoints": [375, 768, 1280],
  "out": "./src/bones",
  "wait": 600,
  "animate": "shimmer",
  "stagger": 40,
  "transition": 250
}
```

Sets responsive breakpoints, output dir, animation style, and per-bone
animation delay. Per-component props override these.

### 2. `vite.config.ts` — auto-capture on dev & HMR

```ts
import { boneyardPlugin } from 'boneyard-js/vite'

export default defineConfig({
  plugins: [react(), boneyardPlugin()],
})
```

The plugin captures on dev-server start and re-captures only changed
components on HMR. You can also run the CLI manually:

```bash
npm run bones         # one-off capture
npm run bones:watch   # watch mode
npm run bones:force   # bypass cache, re-capture everything
```

### 3. Wrap any component in `<Skeleton>`

See `src/pages/BlogPage.tsx`:

```tsx
<Skeleton
  name={`blog-card-${i}`}
  loading={isLoading}
  fixture={<BlogCard post={mock} />}
>
  <BlogCard post={post} />
</Skeleton>
```

Three things to notice:

- `name` is a **unique identifier**. The CLI writes
  `src/bones/blog-card-0.bones.json` (etc.) keyed by this name.
- `loading` toggles between bones and real content.
- `fixture` is what the CLI captures when the real component can't render
  without data or auth. Useful for the loading state itself, which would
  otherwise be empty during capture.

### 4. Import the generated registry

In `src/App.tsx`:

```ts
import './bones/registry'
```

This is the index of all captured bones. The CLI regenerates it after every
capture. Skeletons resolve their bone data from this registry at runtime by
`name`.

---

## The benefits, made concrete

Why bother with Boneyard over rolling your own skeleton components?

1. **Zero layout shift.** Bones are positioned and sized from the *real*
   rendered DOM. Real component → real placeholder. No CLS, no jank.
2. **No drift.** You don't maintain two parallel component trees (the real
   one, and the skeleton-shaped twin). Edit the real component and the
   skeleton follows automatically on the next build.
3. **Tiny runtime.** ~7.5KB. The skeleton is just a pre-computed JSON list
   of positioned rectangles. There's no measuring engine in the browser.
4. **Responsive for free.** Snapshots are captured at every breakpoint you
   list, so the skeleton matches the design at every width.
5. **Incremental builds.** Components are hashed; unchanged ones are
   skipped. Only what changed gets re-captured.
6. **Framework agnostic.** This tutorial uses React, but the same CLI feeds
   Preact, Svelte, Vue, Angular, and React Native.

---

## Project layout

```
app/
├── boneyard.config.json        # capture + runtime defaults
├── vite.config.ts              # Vite plugin
├── src/
│   ├── App.tsx                 # imports ./bones/registry
│   ├── bones/                  # generated JSON + registry (gitignore in real apps)
│   │   └── registry.js
│   ├── components/
│   │   ├── Layout.tsx
│   │   ├── ModeToggle.tsx      # Blank / Spinner / Skeleton toggle
│   │   ├── LoadingMode.tsx
│   │   ├── Loadable.tsx        # wraps <Skeleton> for the A/B toggle
│   │   ├── BlogCard.tsx
│   │   ├── StatCard.tsx
│   │   ├── ChartCard.tsx
│   │   └── DataTable.tsx
│   ├── data/mock.ts            # fake API data
│   ├── hooks/useDelayedFetch.ts# simulated fetch with delay
│   └── pages/
│       ├── HomePage.tsx
│       ├── BlogPage.tsx
│       └── DashboardPage.tsx
```

---

## CLI cheat sheet

```bash
# Auto-detect dev server, capture at default breakpoints
npx boneyard-js build

# Custom URL, custom breakpoints
npx boneyard-js build http://localhost:5173/dashboard --breakpoints 390,820,1440

# Watch mode (also enabled automatically by the Vite plugin)
npx boneyard-js build --watch

# Bypass the hash cache and re-capture everything
npx boneyard-js build --force
```

Common flags:

| Flag                | Default              | Purpose                                       |
|---------------------|----------------------|-----------------------------------------------|
| `[url]`             | auto-detect          | Target URL                                    |
| `--out`             | `./src/bones`        | Output directory                              |
| `--breakpoints`     | `375,768,1280`       | Comma-separated viewport widths               |
| `--wait`            | `800`                | ms to wait after page load                    |
| `--force`           | —                    | Skip cache                                    |
| `--watch`           | —                    | Re-capture on changes                         |

---

## Tutorial talking points

If you're using this project to teach Boneyard, here's a suggested order:

1. **Open `/` with the mode toggle set to "Blank".** Reload. Note the pop-in.
2. **Switch to "Spinner".** Reload. Better, but the user sees nothing of the
   coming layout.
3. **Switch to "Skeleton".** Reload. The page is already there in outline;
   content fades in without shifting anything.
4. **Open `/dashboard`.** Stats, chart, and table load at *different* speeds.
   Without skeletons the page jumps three times.
5. **Show the code.** Each component is wrapped in **two extra lines**:

   ```tsx
   <Skeleton name="stat-card-0" loading={isLoading} fixture={<StatCard …/>}>
     <StatCard stat={data} />
   </Skeleton>
   ```

6. **Edit a component** (change padding on `BlogCard`, say). The Vite plugin
   re-captures on HMR — point out that only the changed skeleton is rebuilt.

That's the whole story. Two lines per component, one CLI command, pixel-perfect
loading states.
