# Static URL shortener

A GitHub Pages shortener with a static searchable directory and one static redirect page per short code. New links are entered through the repository's **Actions → Add short link → Run workflow** form; the workflow validates the URL/code, appends `links/links.json`, and deploys the site. No server or URL-shortener vendor is required.

## Setup
1. Push this directory's contents to a dedicated GitHub repository (or move them to the root of the chosen repository).
2. In **Settings → Pages**, set **Build and deployment → Source** to **GitHub Actions**.
3. Ensure Actions can write repository contents and deploy Pages (workflow permissions are declared in the workflow).
4. Run **Actions → Add short link → Run workflow**. Give `url` an `https://` destination. Optionally provide a unique short code; otherwise one is generated.

Pages must be deployed before the first redirect works. The workflow creates `/CODE/index.html` with an immediate meta refresh plus a clickable fallback, and adds the mapping to the searchable directory. Links are committed to the repository and are public. Do not use it for private destinations or secrets.
