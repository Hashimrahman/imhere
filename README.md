# I'm Here

A quiet, single-page place to breathe — steady and warm, not cheerful.
React + Tailwind CSS, one component, built to open on a phone.

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL it prints (usually http://localhost:5173).

## Change the words

All the wording lives in one block at the top of
[`src/App.jsx`](src/App.jsx) — the opening line, the quiet line, the
breathing labels, the button, and the messages the button steps through.
You don't need to touch anything else.

## Make it slower / calmer

The animations live in [`src/index.css`](src/index.css). Each one has a
duration in seconds you can raise to slow things down (the breathing orb
is `8s` — about 4s in, 4s out).

## Deploy to Netlify

- **Drag & drop:** run `npm run build`, then drop the `dist/` folder onto
  the Netlify dashboard.
- **From Git:** connect the repo. `netlify.toml` already sets the build
  command (`npm run build`) and publish folder (`dist`), so there's
  nothing to configure.
