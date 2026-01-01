# MyStore — Static Frontend Demo

This is a small 3-page static frontend suitable for hosting on GitHub Pages.

Pages included:
- `index.html` — Dashboard
- `products.html` — Products listing
- `feedback.html` — Feedback form (frontend-only, shows a client-side confirmation)

Preview locally:
- Using Python: `python -m http.server 8000` then open http://localhost:8000
- Or use the **Live Server** extension in VS Code

Publish to GitHub Pages (quick):
1. Create a repository on GitHub and push this project.
2. In repository Settings → Pages, set "Branch" to `main` and folder to `/ (root)` (or `gh-pages` if using that branch).
3. Save — GitHub Pages will publish within a minute or two at `https://<username>.github.io/<repo>/`.

Notes:
- This is frontend-only; feedback form does not send data to a server.
- Customize CSS in `assets/css/styles.css` and assets as needed.
