# Premium Developer & Cloud Engineer Portfolio

A premium, high-performance portfolio website built with modern static web standards (HTML, modular CSS, vanilla Javascript). Designed to be clean, professional, and fully responsive with smooth entrance animations and scroll reveal effects.

---

## 📂 Folder Structure

The project directory is structured cleanly to keep codebase components separated and maintainable:

```
porto-wahyuaprian/
├── index.html              # Main HTML markup & SEO metadata
├── README.md               # Quickstart guide & documentation (This file)
├── data/
│   └── portfolio.js        # CONFIGURATION FILE: Edit this file to update all portfolio content
└── assets/
    ├── css/
    │   ├── variables.css   # Color palette (HSL), typography & layouts custom properties
    │   ├── main.css        # Reset rules, structural layout containers, background glow blur layers
    │   ├── components.css  # Cards, buttons, badges, navigation header, and footer styles
    │   └── animations.css  # Keyframes, hover animations, ping indicators, and scroll reveals
    ├── js/
    │   ├── renderer.js     # DOM Renderer mapping JSON data dynamically into the elements
    │   └── interactions.js # Interactive events: mobile navbar toggling, smooth scrolls, observer reveals
    └── images/
        ├── profile-hero.png   # Main profile photo in the Hero section (grayscale on load)
        ├── profile-about.png  # Workstation illustration in the About section (grayscale on load)
        └── projects/          # High-quality mockup screenshots of your work
            ├── worksim.png
            ├── lehanfarma.png
            ├── elevra.png
            ├── cloud-infra.png
            └── cicd-pipeline.png
```

---

## 🛠️ How to Customize Your Portfolio

All your portfolio texts, links, skills, and projects are centralized in `data/portfolio.js`. You do **not** need to touch the HTML files.

Open `data/portfolio.js` in your text editor and change any of the fields:

### 1. Update Profile & Socials
Find the `profile` object at the top of the file:
```javascript
profile: {
  name: "Wahyu Aprian",
  firstName: "Wahyu",
  title: "Web & Cloud Engineer",
  tagline: "I design intuitive digital products that solve real problems...",
  availability: "Open for freelance & full-time work",
  socials: {
    linkedin: "https://linkedin.com/in/yourprofile",
    instagram: "https://instagram.com/yourprofile",
    github: "https://github.com/yourusername",
    email: "mailto:your.email@example.com"
  },
  // ...
}
```

### 2. Update Selected Works (Projects)
Find the `projects.list` array and modify the cards, tags, and links:
```javascript
projects: {
  list: [
    {
      id: 1,
      title: "Your Project Name",
      category: "website", // Must be 'website' or 'cloud'
      tags: ["React", "AWS", "MySQL"],
      image: "assets/images/projects/yourproject.png",
      link: "https://github.com/yourusername/yourproject"
    },
    // ...
  ]
}
```

### 3. Update Skills & Timeline
Update the lists under `skills.list` (adds skills pills automatically) and `about.timeline` (adds work timeline cards).

---

## 🚀 How to Run Locally

Since this website is built with pure static files:
1. **Direct Access**: You can simply double-click `index.html` to open it in any browser. No web server is required.
2. **VS Code Live Server (Recommended)**: If using VS Code, install the "Live Server" extension, right-click `index.html`, and select **Open with Live Server** to load the site under a local server (`http://127.0.0.1:5500`). This ensures all asset paths resolve natively.

---

## 🌐 Deployment

You can host this website for free in minutes:
* **GitHub Pages**: Create a repository, push your files, and enable GitHub Pages in settings pointing to the root branch.
* **Vercel / Netlify**: Import your repository and deploy with default configuration (static website, no build command required).
