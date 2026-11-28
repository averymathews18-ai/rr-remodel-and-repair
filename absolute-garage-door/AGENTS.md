# This is NOT the Next.js you know

This version has breaking changes. APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

# This folder is its own site

`absolute-garage-door/` is a separate client build that lives inside the R&R Remodel repo only until it gets a repo of its own. Run every command from this folder. Nothing here imports from the parent, and the parent's `tsconfig.json` and `eslint.config.mjs` exclude it.
