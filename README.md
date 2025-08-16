# East End — Static Ecommerce Site

This is a static, Snipcart-enabled ecommerce site for **East End**.

## One‑Click: Deploy to Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start)

> Tip: If you prefer Git‑based deploys, push this folder to **GitHub**, then click the button and choose **"Import from Git"**. Select your repo and complete setup. No build command needed.

### Manual Drag‑and‑Drop
1. Go to **https://app.netlify.com/**
2. Click **"Add new site" → "Deploy manually"**
3. **Drag the entire folder** into Netlify.

### Netlify CLI (advanced / repeatable)
1. Install: `npm i -g netlify-cli`
2. Authenticate: `netlify login`
3. From the project folder:
   ```bash
   netlify init   # create & link a new site (once)
   netlify deploy --prod  # deploy to production
   ```

## Go‑Live Checklist
- In the HTML footer, replace: `REPLACE_WITH_YOUR_SNIPCART_PUBLIC_KEY` with your **Snipcart public API key**.
- In `contact.html` and `restore.html`, replace the `YOUR_FORMSPREE_ID` with your **Formspree** endpoint.
- Add your **GA4** and **Meta Pixel** IDs (footer placeholders).
- Connect your domain in Netlify (**Domain settings → Add custom domain**) and enable HTTPS.

## Developer Notes
- Publish dir is the repo root (`/`). No build step required.
- Caching and security headers are handled via `netlify.toml`.
- Sitemap is at `/sitemap.xml`; robots.txt allows crawling.
