# Ahmad Faiz · Portfolio

> **Nota ringkas (BM):** Semua isi website ada dalam `data.js`. Nak tambah projek atau tukar teks, edit fail tu sahaja. HTML dan CSS tak perlu disentuh.

A one-page portfolio in plain HTML, CSS and JavaScript. No framework, no build step.

## Run locally

ES modules don't load from `file://`, so serve the folder:

```bash
python -m http.server 5173
```

Open http://localhost:5173.

## Run tests

```bash
npm test
```

There are no dependencies to install; the tests use Node's built-in test runner. One test fails if a phone number, NRIC, matric number or a referee's email appears in any site file.

## Add a project

In `data.js`, find the door (`testing`, `web` or `apps`) and add an object to its `projects` list. Only `title` is required. Leave out any field you don't need and it won't show.

```js
projects: [
  {
    title: "MyHafazan",
    description: "Flutter app for tracking Quran memorisation.",
    tags: ["Flutter", "Firebase"],
    image: "assets/myhafazan.png",
    links: [
      { label: "GitHub", url: "https://github.com/you/myhafazan" },
      { label: "Live demo", url: "https://example.com" },
    ],
    date: "2026",
    role: "Solo developer",
  },
],
```

When a door's `projects` list is empty, its room shows a "Coming soon" card.

## Set your photo

1. Put the image at `assets/photo.png`. A portrait (4:5) works best.
2. In `data.js`, set `photo: "assets/photo.png"`.

## Deploy to GitHub Pages

1. On GitHub, create a public repo named `<your-username>.github.io`.
2. Push this folder:

   ```bash
   git remote add origin https://github.com/<your-username>/<your-username>.github.io.git
   git push -u origin main
   ```

3. On GitHub, open **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, then select `main` and `/ (root)`.
4. Wait a minute. The site will be live at `https://<your-username>.github.io`.

Everything in the repo becomes public, including `docs/` (design notes) and `tests/`. `npm test` fails if a phone number, NRIC, matric number or any email other than yours appears in any file, so run it before every push.
