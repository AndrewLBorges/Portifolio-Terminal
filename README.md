# Terminal Portfolio

Andrew Borges' portfolio, built as an interactive terminal with React, TypeScript and Vite.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm test` | Run the tests once (`npm run test:watch` to watch) |
| `npm run lint` | Run ESLint |

## Where things live

- `src/data/content.ts`: the text of each page, in English and Portuguese (search for `[PLACEHOLDER]` to find what is missing)
- `src/data/projects.ts`: the projects, shown as cards and as files
- `src/data/dirTree.ts`: the folders and files visitors can explore
- `src/core/commands/`: one file per command, registered in `index.ts` and `src/core/commandNames.ts`
- `src/components/Room/`: the 3D view (three.js), loaded only when it is opened. Each project gets a floppy disk
- `src/i18n/messages.ts`: every message, in English and Portuguese
- `src/core/filesystem.ts`: path resolution shared by every command
- `src/core/autocomplete.ts`: Tab completion
- `src/components/Terminal/`: the terminal UI and its state
