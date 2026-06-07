# Ghaith Wael — Personal Website
### Built by Claude for Ghaith Wael / Sera Nova Arts

---

## 📁 File Structure

```
ghaith-wael/
├── index.html              ← Home page (Hero, Work Preview, About Strip, Services, Agency Callout)
├── css/
│   ├── main.css            ← Global styles (dark cinematic theme, nav, hero, footer)
│   ├── about.css           ← About page styles
│   ├── portfolio.css       ← Portfolio + filter styles
│   ├── services.css        ← Services page styles
│   ├── blog.css            ← Blog page styles
│   ├── resume.css          ← Resume page styles
│   └── contact.css         ← Contact form styles
├── js/
│   ├── main.js             ← Global JS (cursor, nav, count-up, transitions, parallax)
│   ├── about.js            ← Skill bar animations
│   ├── portfolio.js        ← Portfolio filter tabs
│   └── contact.js          ← Form handling
├── pages/
│   ├── about.html
│   ├── portfolio.html
│   ├── services.html
│   ├── blog.html
│   ├── resume.html
│   └── contact.html
└── assets/
    └── images/             ← Put your photos and logos here
```

---

## 🖼️ How to Add Your Photos & Logo

### Your Portrait Photo
1. Save your photo as: `assets/images/ghaith-portrait.jpg`
2. In `index.html`, find `<!-- Replace this div with:` and replace the whole `<div class="portrait-placeholder">` block with:
   ```html
   <img src="assets/images/ghaith-portrait.jpg" alt="Ghaith Wael">
   ```
3. Do the same in `pages/about.html` for the about photo

### Your Logo (Sera Nova Arts)
1. Save your logo as: `assets/images/logo.png` (or .svg)
2. In every HTML file, find `<!-- Replace with your actual logo image:` and replace the `<div class="logo-placeholder">` with:
   ```html
   <img src="../assets/images/logo.png" alt="Sera Nova Arts">
   ```
   (Use `assets/images/logo.png` without `../` in `index.html`)

---

## 📝 Content to Update

### In ALL files:
- `mailto:ghaith@seranovaarts.com` → your real email
- `ghaith-wael.com` → your real domain
- Social links (`href="#"`) → your real URLs (Instagram, LinkedIn, GitHub, Behance)
- Footer `@ghaith_wael` → your real handles

### Portfolio (`pages/portfolio.html`):
- Replace the 6 placeholder cards with your real projects
- Add real screenshots to `assets/images/`
- Update titles, descriptions, and categories

### Resume (`pages/resume.html`):
- Fill in your real education details
- Add your CV PDF: `assets/ghaith-wael-cv.pdf`, then update the Download CV link

### Blog (`pages/blog.html`):
- Replace article titles/descriptions with your real posts
- Create individual blog post pages as you write

### Stats (`index.html`):
- Update the count numbers (50+ projects, 3+ years, 10+ team members) to your real numbers

---

## 📬 Making the Contact Form Work

The form currently simulates a success state. To make it real:

### Option 1: Formspree (easiest, free)
1. Go to [formspree.io](https://formspree.io)
2. Create an account and a new form
3. Get your form endpoint (e.g., `https://formspree.io/f/xabc1234`)
4. In `pages/contact.html`, change the form tag to:
   ```html
   <form class="contact-form" action="https://formspree.io/f/YOUR_ID" method="POST">
   ```
5. Remove the submit handler from `js/contact.js` (or keep the JS and use Formspree's AJAX API)

### Option 2: EmailJS (no backend needed)
1. Go to [emailjs.com](https://emailjs.com)
2. Connect your email service
3. Add their SDK and use `emailjs.sendForm()`

---

## 🚀 Publishing on GitHub Pages

1. Create a new GitHub repository (e.g., `ghaith-wael` or `your-username.github.io`)
2. Upload all files maintaining the same folder structure
3. Go to Settings → Pages → Set source to `main` branch, `/ (root)` folder
4. Your site will be live at `https://your-username.github.io/ghaith-wael/`

For a custom domain:
1. Go to Settings → Pages → Custom domain
2. Enter your domain (e.g., `ghaith-wael.com`)
3. At your domain registrar, add a CNAME record pointing to `your-username.github.io`

---

## 🎨 Customization

### Colors (in `css/main.css` `:root`):
- `--gold: #d4a853` → Change this to your accent color
- `--bg: #080808` → Main background (keep dark for cinematic look)
- `--white: #f4f0eb` → Text color

### Fonts:
- Display font: `Cormorant Garamond` (the elegant serif)
- Sans font: `Syne` (the bold headings/nav)
- Mono font: `JetBrains Mono` (labels, code, metadata)
- Change in `css/main.css` `:root` variables + update Google Fonts link

---

## ✦ Features Included
- Custom animated cursor
- Page fade transitions
- Scroll-triggered count-up numbers
- Portfolio filter tabs
- Parallax hero portrait
- Sticky nav with scroll effect
- Animated skill bars
- Marquee ticker band
- Fully responsive (mobile, tablet, desktop)
- Dark cinematic theme with film grain texture
- SEO meta tags

---

*Built with HTML, CSS, and JavaScript. No frameworks — loads instantly everywhere.*
