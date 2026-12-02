# A Forever Surprise for Devii Jiii ❤️

A romantic, dreamy pink-and-white interactive surprise website handcrafted for **Devii Jiii**, featuring an animated wax-sealed envelope, a bilingual English + respectful Hindi ("Aap") love letter, a scrapbook photo gallery with her original photographs, 100 interactive bilingual reasons, forever promises, an original Web Audio melody (opt-in, never autoplayed), and a floral final surprise.

## Project Structure

```text
devii-jiii-surprise/
├── .nojekyll                # Ensures clean static serving on GitHub Pages
├── index.html               # Complete romantic single-page experience
├── css/
│   └── styles.css           # Dreamy pink & white editorial design + animations
├── js/
│   ├── reasons.js           # 100 unique bilingual (English + respectful Hindi) reasons
│   ├── audio.js             # Original Web Audio API melody with Play/Mute control
│   ├── particles.js         # Floating rose petals, hearts, and celebration bursts
│   └── main.js              # Envelope, gallery, lightbox, reasons deck, and scroll logic
└── assets/
    └── photos/
        ├── devii1.jpeg
        ├── devii2.jpeg
        ├── devii3.jpeg
        ├── devii4.jpeg
        └── devii5.jpeg
```

## Preview Locally

You can run a quick local static server from inside the `devii-jiii-surprise` folder:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

---

## How to Publish for Free on GitHub Pages

Nothing has been published automatically. Follow these exact steps whenever you are ready:

### Option A: Upload via GitHub Web UI (Easiest)

1. Sign in to [GitHub](https://github.com) and click **New repository** (`+` icon → **New repository**).
2. Name the repository (for example, `forever-devii-jiii`).
3. Choose **Public** (free GitHub Pages requires a public repository on free plans) and click **Create repository**.
4. Click **uploading an existing file**, then drag and drop **all contents inside `devii-jiii-surprise/`** (`index.html`, `.nojekyll`, `css/`, `js/`, and `assets/`).
   - Make sure `index.html` is at the **root** of the repository (not nested inside an extra folder).
5. Click **Commit changes**.
6. Go to your repository's **Settings** → **Pages** (left sidebar).
7. Under **Build and deployment**:
   - **Source**: Select **Deploy from a branch**.
   - **Branch**: Select `main` and `/ (root)`, then click **Save**.
8. Wait 1–2 minutes and refresh the **Pages** settings page — your live surprise link (`https://<your-username>.github.io/<repo-name>/`) will appear at the top!

### Option B: Push via Git CLI

From inside the `devii-jiii-surprise` folder:

```bash
git init
git add .
git commit -m "Add surprise website for Devii Jiii"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

Then open **Settings → Pages** in your GitHub repository, choose **Deploy from a branch → `main` / `(root)`**, and click **Save**.
