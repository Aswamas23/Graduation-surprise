# A Little Something For You 🎓

An interactive, personalized graduation gift website built with React, Vite, TypeScript, Tailwind CSS, and Framer Motion.

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Adding Your 40 Photographs

1. Copy your photos into `public/images/`
2. Name them `photo-01.jpg` through `photo-40.jpg`, OR update the filenames in `src/data/photos.ts`
3. Update captions in `src/data/photos.ts` as desired
4. Run `npm run build` to include them

Missing photos display a purple placeholder — the site never crashes.

## Editing Captions

Open `src/data/photos.ts` and update the `caption` field for any photo entry.

## Editing the Poem

Open `src/data/poem.ts` and update the stanza lines as desired.

## GitHub Pages Deployment

### 1. Configure your repository name

Open `vite.config.ts` and change:
```ts
const REPO_NAME = 'graduation-gift'
```
to your actual GitHub repository name.

### 2. Create a GitHub repository

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

### 3. Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Under **Source**, select **GitHub Actions**
4. The workflow in `.github/workflows/deploy.yml` will deploy automatically on every push to `main`

### 4. Find your URL

After deployment: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`

## Updating Photos After Deployment

Add photos to `public/images/`, commit, and push to `main`. GitHub Actions rebuilds and redeploys automatically.

---

Built with 💜 for a very special graduate.
