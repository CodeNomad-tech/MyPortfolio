# Jimmy Sakala — Portfolio

A dark, dashboard-style portfolio site: a landing page with a terminal-style
intro, and a dashboard page with sidebar navigation (About, Skills, Projects,
Education, Contact). Built with a Flask backend and hand-written HTML/CSS/JS.

## Project structure

```
portfolio/
├── app.py                 # Flask app (routes + contact form endpoint)
├── requirements.txt       # Python dependencies
├── messages.json          # created automatically when someone submits the contact form
├── templates/
│   ├── index.html         # landing page
│   └── dashboard.html     # dashboard / main portfolio page
└── static/
    ├── css/style.css      # all styling
    ├── js/script.js       # terminal typing effect, nav, contact form
    └── images/            # put a profile photo / resume PDF here if you want one
```

## Run it locally

```bash
cd portfolio
pip install -r requirements.txt
python app.py
```

Then open **http://127.0.0.1:5000** — the landing page loads first, and the
"Enter Dashboard" button takes you to `/dashboard`.

## Editing your content

Everything is plain HTML, so you don't need to touch Python to update text:

- **Bio, facts, skills table** → `templates/dashboard.html`, `#about` and `#skills` sections
- **Projects** → `templates/dashboard.html`, `#projects` section. Each project is a `<article class="project-card">` block — copy/paste one to add more, or edit the three samples in place. Replace the `Code →` / `Live →` links with your real repo and live-demo URLs.
- **Education** → `#education` section. Add dates/honors where marked `TODO`.
- **Databases you know** → `#skills` section has a `TODO` comment where you should list specific databases (MySQL, PostgreSQL, SQLite, etc.) if you've worked with them.
- **Contact links** → `#contact` section and the landing page's social row.
- **Colors/fonts** → `static/css/style.css`, top of the file under `:root` — change the CSS variables to retheme the whole site at once.

## The contact form

Submissions POST to `/api/contact` and are appended to `messages.json`
(created automatically) — no email is sent yet. To get real email delivery,
add an SMTP call or a service like SendGrid/Mailgun inside the `contact()`
function in `app.py`, and keep any API keys in environment variables, never
hardcoded.

## Deploying

**Important:** this site has a Python/Flask backend, so **GitHub Pages
alone won't run it** — GitHub Pages only serves static files (HTML/CSS/JS),
not Python. You have two options:

1. **Keep it dynamic (recommended, keeps the contact form working):**
   Deploy `app.py` to a host that runs Python, such as
   [Render](https://render.com), [Railway](https://railway.app), or
   [PythonAnywhere](https://www.pythonanywhere.com) — most have free tiers
   and deploy directly from your GitHub repo.

2. **Make it static for GitHub Pages:** if you'd rather keep everything on
   GitHub Pages, the contact form would need to point at an external form
   service (e.g. Formspree) instead of `/api/contact`, and the two pages
   can be exported as plain `.html` files served directly — happy to help
   set that version up if you'd prefer it.

## Adding a downloadable resume

Drop a PDF into `static/` (e.g. `static/resume.pdf`) and link to it from the
landing page or dashboard, e.g.:

```html
<a href="{{ url_for('static', filename='resume.pdf') }}" class="btn">Download Resume</a>
```
