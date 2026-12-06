# Sayem Sarwar — Portfolio

React + Vite website. No backend needed.

## Run it

```bash
cd ~/portfolio
npm install      # only the first time
npm run dev      # open http://localhost:5173
```

Save any file and the page updates by itself. Stop with **Ctrl + C**.

---

## Folder map — where is everything?

```
portfolio/
├── index.html              ← browser tab title + Google preview text
├── public/                 ← put your photo, CV PDF, favicon here
│   └── favicon.svg
└── src/
    ├── App.jsx             ← the ORDER of sections on the page
    ├── main.jsx            ← starts the app (never need to touch)
    │
    ├── data/               ← ✏️  ALL YOUR TEXT (edit these most)
    │   ├── profile.js        name, title, email, links, "At a glance" card, interests, numbers
    │   ├── publications.js   your papers
    │   ├── projects.js       your project cards
    │   ├── experience.js     your jobs
    │   ├── education.js      degrees + certificates
    │   ├── skills.js         skill groups
    │   └── navigation.js     top menu links + paper status labels
    │
    ├── components/         ← 🧱 the HTML part of each section (React)
    │   ├── Navbar.jsx        top menu bar
    │   ├── Hero.jsx          top of the page (your name, buttons)
    │   ├── GlanceCard.jsx    "At a glance" card on the right
    │   ├── About.jsx         01 About
    │   ├── Research.jsx      02 Papers
    │   ├── Projects.jsx      03 Projects
    │   ├── Experience.jsx    04 Experience
    │   ├── Education.jsx     05 Education, certificates, skills
    │   ├── Contact.jsx       06 Contact box
    │   ├── Footer.jsx        bottom line
    │   ├── SectionHead.jsx   the label + big title used by every section
    │   └── Icons.jsx         GitHub, ORCID, YouTube, LinkedIn... icons
    │
    ├── styles/             ← 🎨 the CSS part, one file per section
    │   ├── colors.css        ⭐ ALL COLORS + FONTS (light and dark mode)
    │   ├── base.css          page basics, buttons, chips, animations
    │   ├── navbar.css
    │   ├── hero.css
    │   ├── about.css
    │   ├── research.css
    │   ├── projects.css
    │   ├── filters.css       the round filter buttons
    │   ├── experience.css
    │   ├── education.css
    │   ├── contact.css
    │   ├── footer.css
    │   └── index.css         loads fonts + colors + base (never need to touch)
    │
    └── hooks/              ← small helpers (never need to touch)
        ├── useReveal.js      fade-in on scroll
        ├── useActiveSection.js  highlights the menu item you're on
        └── useTheme.js       light / dark mode
```

**Simple rule:**
- Want to change **words**? → `src/data/`
- Want to change **colors**? → `src/styles/colors.css`
- Want to change how **one section looks**? → `src/styles/<section>.css`
- Want to change the **layout/HTML of one section**? → `src/components/<Section>.jsx`
- Want to **move or hide a section**? → `src/App.jsx` (move or delete its line)

Each section's `.jsx` file loads its own `.css` file at the top, so they always go together:
`Projects.jsx` ↔ `projects.css`, `Hero.jsx` ↔ `hero.css`, and so on.

---

## Common tasks

**Add a paper** — open `src/data/publications.js`, copy one `{ ... },` block, paste it, change the text.
Status can be: `"published"`, `"accepted"`, `"submitted"` (shows *Under review*), `"in-prep"`.

**Add a project** — same thing in `src/data/projects.js`.
`type` decides which filter button it shows under (`"AI"`, `"Research"`, `"Full-stack"` — or make a new one).
Put a link in `github` / `demo` to show the *Code* / *Live* buttons; leave `""` to hide them.

**Add your photo** — put `sayem.jpg` in `public/`, then in `src/data/profile.js` set `photo: "/sayem.jpg"`.

**Add your CV button** — put the PDF in `public/`, then set `cv: "/Sayem_Sarwar_CV.pdf"` in `profile.js`.

**Change the main color** — in `src/styles/colors.css`, change `--accent` (blue) or `--accent-2` (orange).

---

## Put it online (DigitalOcean)

```bash
npm run build       # makes the /dist folder = your whole website
```

On the server (one time):
```bash
sudo apt update && sudo apt install -y nginx
sudo mkdir -p /var/www/portfolio
```

From your Mac (every time you update):
```bash
npm run build
scp -r dist/* root@YOUR_SERVER_IP:/var/www/portfolio/
```

Nginx config `/etc/nginx/sites-available/portfolio`:
```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;
    root /var/www/portfolio;
    index index.html;
    location / { try_files $uri $uri/ /index.html; }
    location /assets/ { expires 1y; add_header Cache-Control "public, immutable"; }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/portfolio /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com   # free HTTPS
```
