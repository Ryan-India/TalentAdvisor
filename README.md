# Policy Assistant Portal (GitHub Pages Ready)

This repository contains a static website that can be hosted directly from GitHub Pages.

## What this site includes

- Home screen with full-page background image (`assets/background.svg` by default).
- Searchable policy library.
- Interactive policy preview panel.
- Built-in chatbot that answers questions using loaded policy text.

## Add your attached assets/documents

1. **Background image**
   - Replace `assets/background.svg` with your own file (for example `assets/background.jpg`).
   - If you change the filename, update this line in `styles.css`:
     ```css
     background: center / cover no-repeat fixed url("assets/background.svg"), #0f172a;
     ```

2. **Policy documents**
   - Open `policy-data.js`.
   - Replace the sample objects in `window.policyDocuments` with your real policy text.
   - Each document uses:
     - `id` (unique slug)
     - `title`
     - `category`
     - `content` (full text used by search + chatbot)

## Publish on GitHub

1. Push this repo to GitHub.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose:
   - Source: **Deploy from a branch**
   - Branch: **main** (or your default branch)
   - Folder: **/** (root)
4. Save and wait for deployment.
5. Open the generated GitHub Pages URL.

