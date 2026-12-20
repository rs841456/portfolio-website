# 👨‍💻 Rajan Kumar - Data Analyst Portfolio

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![Font Awesome](https://img.shields.io/badge/Font_Awesome-528DD7?style=for-the-badge&logo=fontawesome&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=for-the-badge&logo=githubpages&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

A modern, responsive and multi-page portfolio website for **Rajan Kumar**, an aspiring **Data Analyst, MIS Executive, Research Analyst, and Business Analyst**.

The portfolio highlights Rajan's education, data analytics skills, dashboard projects, certificates, resume and contact details. It is built using plain HTML, CSS and JavaScript, so it does not require Node.js or a frontend framework to run.

**Live Website:** [https://rs841456.github.io/portfolio-website/](https://rs841456.github.io/portfolio-website/)

---

## 📌 Table of Contents

- [Website Pages](#-website-pages)
- [Key Features](#-key-features)
- [Skills Displayed](#-skills-displayed)
- [Portfolio Projects](#-portfolio-projects)
- [Certificates](#-certificates)
- [Technology Stack](#-technology-stack)
- [Project Structure](#-project-structure)
- [How the Website Works](#-how-the-website-works)
- [Run Locally](#-run-locally)
- [Deploy on GitHub Pages](#-deploy-on-github-pages)
- [Customize the Portfolio](#-customize-the-portfolio)
- [Contact](#-contact)
- [License](#-license)

---

## 🌐 Website Pages

| Page | File | Description |
|---|---|---|
| 🏠 Home | `index.html` | Hero introduction, role typing animation, profile photo, core tools, project and resume buttons |
| 🙋 About | `about.html` | Education, location, work status, career journey, career objective and resume actions |
| 💡 Skills | `skills.html` | Technical, analytics and soft skills presented with icons and interactive cards |
| 📊 Projects | `projects.html` | Four data projects, tool badges and category filters |
| 🏅 Certificates | `certificates.html` | Basic English, Power BI and Data Analytics certifications |
| ✉️ Contact | `contact.html` | Email, LinkedIn, GitHub, location and an interactive client-side contact form |

Each page has:

- A responsive navigation bar
- An active-page highlight
- A fixed mobile bottom navigation
- Light and dark theme support
- Scroll progress indicator
- Back-to-top button
- AOS scroll animations
- A shared footer

---

## ✨ Key Features

### 🎨 Responsive Design

- Works on desktop, tablet and mobile screens
- Uses Bootstrap 5 responsive grid classes
- Includes a dedicated mobile bottom navigation bar
- Uses fluid typography and flexible card layouts

### 🌓 Persistent Light / Dark Theme

- A sun/moon theme button is available on every page
- The selected theme is saved in `localStorage`
- The theme remains selected while moving between pages
- Dark theme styles cover navigation, cards, forms, footers and resume sections

### 🔎 Project Filtering

The Projects page includes filters for:

- `All`
- `Power BI`
- `Excel`
- `SQL`

Projects are filtered dynamically using the `data-category` attribute and JavaScript, without reloading the page.

### ⌨️ Typing and Scroll Effects

- Home-page role text types and deletes automatically
- A progress bar is fixed at the top of the browser
- A circular progress ring appears on the back-to-top button
- Cards animate into view using AOS
- The portfolio supports page-view transitions in compatible browsers

### ♿ Accessibility and Usability

- Proper page titles and meta descriptions
- Form labels and required fields
- Navigation and icon buttons include accessible labels
- External links use `rel="noopener"` where a new tab is opened
- Reduced-motion support is included through CSS/AOS behavior

### 🧾 Resume Actions

The About page provides two actions for `Rajan_Kumar_Resume.pdf`:

- **Preview Resume**
- **Download Resume**

---

## 🧠 Skills Displayed

### Technical Skills

- ![Excel](https://img.shields.io/badge/Excel-217346?style=flat-square&logo=microsoftexcel&logoColor=white) Advanced Excel
- ![SQL Server](https://img.shields.io/badge/MS_SQL_Server-CC2927?style=flat-square&logo=microsoftsqlserver&logoColor=white) MS SQL Server
- ![SQL](https://img.shields.io/badge/SQL-4479A1?style=flat-square&logo=mysql&logoColor=white) SQL
- ![Power BI](https://img.shields.io/badge/Power_BI-F2C811?style=flat-square&logo=powerbi&logoColor=black) Power BI
- ![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white) Python
- ![Pandas](https://img.shields.io/badge/Pandas-150458?style=flat-square&logo=pandas&logoColor=white) Pandas
- ![NumPy](https://img.shields.io/badge/NumPy-013243?style=flat-square&logo=numpy&logoColor=white) NumPy
- ![Git](https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white) Git
- ![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white) GitHub

### Analytics Skills

`Data Cleaning` • `Data Preparation` • `Data Analysis` • `Data Transformation`

`Exploratory Data Analysis (EDA)` • `Data Visualization` • `Dashboard Development`

`KPI Reporting` • `Report Automation` • `Business Intelligence` • `Trend Analysis`

`Business Insights`

### Soft Skills

- 💡 Problem Solving
- 🧠 Analytical Thinking
- 💬 Communication
- 🤝 Teamwork
- ⏱️ Time Management

---

## 📊 Portfolio Projects

### 1️⃣ IPL Data Analysis (2008–2026)

**Tools:** Excel, SQL, Power BI, DAX

- Combined IPL data for 19 seasons
- Covered 1,243 matches, 19 teams and 60 venues
- Cleaned duplicate records, standardized team names and corrected date formats
- Used SQL `GROUP BY`, `JOINS`, `RANK`, `DENSE_RANK`, CTEs, views and stored procedures
- Created a four-page Power BI dashboard:
  - Executive Summary
  - Team Analysis
  - Venue and City
  - Player Analysis
- **Key insight:** Mumbai Indians leads with 155 wins
- **Player insight:** AB de Villiers has 25 Player of the Match awards
- **Venue insight:** Mumbai hosted 187 matches

🔗 [GitHub Repository](https://github.com/rs841456/IPL-Data-Analysis-2008-2026)

---

### 2️⃣ Hospital Emergency Dashboard

**Tools:** Advanced Excel, Power Query, Pivot Tables, Pivot Charts

- Built an interactive monthly hospital MIS dashboard
- Tracks total patients, average wait time and patient satisfaction score
- Cleans raw data using Power Query
- Uses Pivot Tables and Pivot Charts for analysis
- Provides month/year filters and department-level analysis
- Summarizes admissions and department referrals

🔗 [GitHub Repository](https://github.com/rs841456/Hospital-Emergency-Room-Dashboard)

---

### 3️⃣ Pizza Sales Analysis

**Tools:** Excel, SQL, Power BI

- Analyzes revenue and customer order patterns
- Calculates total revenue, average order value and total orders
- Studies sales by day, month, pizza category and pizza size
- Identifies top 5 and bottom 5 pizzas by revenue, quantity and orders
- Includes an interactive Power BI dashboard
- **Key insight:** Classic and Supreme pizzas generate the highest revenue
- **Customer insight:** Medium and Large pizzas are the most popular sizes

🔗 [GitHub Repository](https://github.com/rs841456/pizza-sales-analytics-project)

---

### 4️⃣ Employee Project Management Analytics

**Tools:** SQL, Power BI

- Tracks employee performance, departmental budgets and project status
- Covers 5 business units, 10 employees and 10 projects
- Uses a six-table SQL relational database
- Uses CTEs, `UNION ALL` and multi-table joins
- Includes employee filters, department slicers and project-status controls
- Calculates capital automatically for each department
- **Key insight:** HR is the only department with negative capital
- **Key insight:** Engineering has the highest available capital of $770,000

🔗 [GitHub Repository](https://github.com/rs841456/Employee-Project-Management-Analytics)

---

## 🏅 Certificates

- 🇬🇧 **Basic English** - Language Skills Certification
- 📊 **Power BI** - Data Visualization Certification
- 📈 **Data Analytics Certifications** - Multiple Analytics Courses

---

## 🛠 Technology Stack

| Technology | Purpose |
|---|---|
| ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) | Website structure and page content |
| ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white) | Layout, themes, animations and responsiveness |
| ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black) | Filtering, themes, typing, forms and scroll interactions |
| ![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=flat-square&logo=bootstrap&logoColor=white) | Grid system and responsive components |
| ![Font Awesome](https://img.shields.io/badge/Font_Awesome-528DD7?style=flat-square&logo=fontawesome&logoColor=white) | Icons throughout the website |
| AOS | Animate-on-scroll effects |
| Google Fonts | Inter and Poppins typography |
| GitHub Pages | Static website hosting |

No build step or package installation is required.

---

## 📁 Project Structure

```text
portfolio-website/
├── index.html                 # Home page
├── about.html                 # About and resume page
├── skills.html                # Skills page
├── projects.html              # Projects and project filters
├── certificates.html          # Certifications
├── contact.html               # Contact details and form
├── style.css                  # Shared styles, themes and responsive CSS
├── script.js                  # Shared JavaScript interactions
├── rajan-about.png            # Profile photo
├── Rajan_Kumar_Resume.pdf     # Resume document
├── robots.txt                 # Search engine crawling rules
├── sitemap.xml                # Website sitemap
├── LICENSE                    # MIT license
├── gitignore                  # Ignored files
├── .vscode/launch.json        # VS Code local launch configuration
└── README.md                  # Project documentation
```

---

## ⚙️ How the Website Works

### Shared CSS

Every HTML page connects to `style.css`, which contains:

- CSS variables and color themes
- Responsive navigation
- Hero and profile styles
- Section layouts
- Skill, project and certificate cards
- Resume and contact styles
- Mobile navigation
- Light/dark theme rules
- Animation and reduced-motion behavior

### Shared JavaScript

Every HTML page loads `script.js`, which handles:

- Light/dark theme selection
- Saving the theme in `localStorage`
- Project category filtering
- Scroll progress updates
- Circular scroll-progress ring
- Navbar scroll state
- Active page and mobile navigation states
- Back-to-top behavior
- Mobile menu closing
- Card entrance animations
- Hero role typing animation
- Contact form confirmation feedback
- Subtle hero-photo mouse parallax

### Contact Form Behavior

> ⚠️ The contact form currently provides a successful on-page confirmation but does not send an email or store the submitted data.

The form validates required fields in the browser. To receive real submissions, connect it to a service such as Formspree, EmailJS, or a backend API.

---

## 🚀 Run Locally

### Option 1: Open Directly

1. Download or clone the repository.
2. Open `index.html` in your browser.

### Option 2: Clone with Git

```bash
git clone https://github.com/rs841456/portfolio-website.git
cd portfolio-website
```

### Option 3: Start a Local Server

Using Python:

```bash
python -m http.server 8000
```

Open:

```text
http://localhost:8000
```

Using VS Code:

- Install the **Live Server** extension
- Right-click `index.html`
- Select **Open with Live Server**

---

## 🌍 Deploy on GitHub Pages

1. Push all project files to the `main` branch.
2. Open the repository on GitHub.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose the `main` branch and `/ (root)` folder.
6. Click **Save**.
7. Wait for GitHub to publish the website.
8. Open the generated Pages URL.

Current live URL:

```text
https://rs841456.github.io/portfolio-website/
```

---

## ✏️ Customize the Portfolio

| Update | File |
|---|---|
| Name, headline and introduction | `index.html` |
| Education and career journey | `about.html` |
| Technical and soft skills | `skills.html` |
| Project information and links | `projects.html` |
| Certificates | `certificates.html` |
| Email and social links | `contact.html` |
| Colors, fonts and layouts | `style.css` |
| Theme, filters and interactions | `script.js` |
| Profile image | Replace `rajan-about.png` |
| Resume | Replace `Rajan_Kumar_Resume.pdf` |
| Social preview, sitemap or SEO | Update HTML meta tags, `robots.txt` and `sitemap.xml` |

---

## 🤝 Connect with Rajan

- 📧 **Email:** [rs8595984@gmail.com](mailto:rs8595984@gmail.com)
- 💼 **LinkedIn:** [Rajan Kumar](https://www.linkedin.com/in/rajan-kumar-15519a2b8)
- 🐙 **GitHub:** [@rs841456](https://github.com/rs841456)
- 📍 **Location:** South West Delhi, New Delhi, India

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

Copyright © 2026 Rajan Kumar
