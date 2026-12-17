# ZDP4 Website

A responsive, multi-page static website for Zirgham Digi Pra4 Pvt Ltd. Built with HTML, CSS and vanilla JavaScript for GitHub Pages.

## Publish on GitHub Pages

1. Download and extract this ZIP.
2. Upload **the contents** of the `ZDP4-Website` folder to the root of your GitHub repository (so `index.html` is at the repository root).
3. Commit and push.
4. In GitHub, open **Settings → Pages**.
5. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
6. Wait for GitHub Pages to deploy. Add/verify your custom domain `zdp4.in` in Pages settings and configure the DNS records at your domain provider. Enable HTTPS when GitHub makes it available.

## Add a portfolio project

1. Put a project screenshot in `assets/images/portfolio/`, for example `client-site.jpg`.
2. Open `assets/js/portfolio-data.js`.
3. Add a project object inside `window.ZDP4_PROJECTS`:

```js
{
  id: "client-site",
  title: "Client Website",
  category: "Website Development",
  summary: "A short description of the work delivered.",
  services: ["Website design", "Development", "SEO setup"],
  image: "assets/images/portfolio/client-site.jpg",
  liveUrl: "https://client-site.example",
  featured: true
}
```

4. Save and upload the updated file and image to GitHub. The portfolio page creates the card and project detail page automatically.
5. Only publish client names, screenshots and links when you have permission.

## Contact form

The current form opens the visitor's email application and prepares an email to `hello@zdp4.in`. It does not store enquiries or send them automatically. For a production form that works without an email application, connect a form provider or secure backend (for example Formspree, Netlify Forms, HubSpot or Zoho). Do not put private API keys in front-end JavaScript.

## Before launch

- Confirm `hello@zdp4.in` is monitored.
- Check the company name and legal wording.
- Add your approved logo and real portfolio images when available.
- Test every page and contact link on mobile and desktop.
- Configure Google Search Console and analytics only after choosing the tools and updating the privacy policy.
- Confirm your domain DNS and HTTPS in GitHub Pages.

## Structure

- `index.html`, `about.html`, `services.html`, `industries.html`, `portfolio.html`, `process.html`, `contact.html`
- `services/` — seven dedicated service pages
- `project.html` — reusable portfolio detail template
- `legal/` — privacy and terms pages
- `assets/css/` and `assets/js/` — shared styles and portfolio logic
