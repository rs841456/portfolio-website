# Rajan Kumar — Portfolio Website

A responsive, multi-page portfolio showcasing Rajan Kumar's background, data analytics skills, projects, certificates, and contact information.

## Pages

- **Home** — Introduction, profile photo, key skills, and resume download
- **About** — Education, professional journey, career objective, and resume preview
- **Skills** — Technical, analytics, and soft skills
- **Projects** — Project summaries with category filters and links to dashboards and repositories
- **Certificates** — Certificates and credentials
- **Contact** — Contact details and an interactive message form

Every page shares the same navigation, footer, and light/dark theme toggle. The selected theme is saved in the browser and stays consistent while navigating between pages.

## Features

- Responsive layout for desktop, tablet, and mobile
- Persistent mobile page navigation for one-tap switching between sections
- Persistent light and dark themes
- Separate HTML page for each main portfolio section
- Project filters for Power BI, Excel, and SQL
- Typing effect, scroll progress indicator, and back-to-top button
- Scroll-triggered card animations and page transitions in supported browsers
- Reduced-motion support for visitors who prefer fewer animations
- Resume preview and PDF download
- Contact form with client-side submission feedback

> The contact form currently provides an on-page confirmation; it does not send messages to an email service.

## Built With

- HTML5 and CSS3
- Vanilla JavaScript
- Bootstrap 5
- Font Awesome
- AOS (Animate On Scroll)

## Project Structure

```text
portfolio-website/
├── index.html                 # Home
├── about.html                 # About and resume
├── skills.html                # Skills
├── projects.html              # Projects and filters
├── certificates.html          # Certificates
├── contact.html               # Contact form and details
├── style.css                  # Shared styling, themes, and animations
├── script.js                  # Shared interactions
├── rajan-about.png            # Profile photo
├── Rajan_Kumar_Resume.pdf     # Resume
└── README.md
```

## Run Locally

Clone the repository:

```bash
git clone https://github.com/rs841456/portfolio-website.git
cd portfolio-website
```

Open `index.html` in a browser, or start a local static server from the project folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy with GitHub Pages

1. Push the project to GitHub.
2. Open the repository's **Settings → Pages**.
3. Choose the `main` branch and the root (`/`) folder as the publishing source.
4. Save the settings and open the Pages URL shown by GitHub.

## Contact

- Email: [rs8595984@gmail.com](mailto:rs8595984@gmail.com)
- [LinkedIn](https://www.linkedin.com/in/rajan-kumar-15519a2b8)
- [GitHub](https://github.com/rs841456)
