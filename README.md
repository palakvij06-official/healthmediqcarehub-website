# HealthMediQ — Corporate Nurse Portal Website

A premium, fully interactive marketing + product-preview site built directly from the
`HealthMediQ_Complete_Designer_Blueprint` — live dashboard mock, a working 4-step booking
wizard, all 10 modules, the full design system, security/compliance overview, roadmap and
an indexed reference of the complete blueprint.

Static site — no build step, no dependencies. Just HTML, CSS and vanilla JS.

## Files
- `index.html` — all page markup and sections
- `style.css` — full design system (colours, type, components, responsive rules)
- `script.js` — every interactive piece (wizard, dashboard, accordion, toasts, counters)
- `assets/logo.jpg` — company logo

## Run locally
Just open `index.html` in a browser, or serve it:
```
python3 -m http.server 8000
```
then visit `http://localhost:8000`.

## Deploy on GitHub Pages
```bash
git init
git add .
git commit -m "HealthMediQ portal — v1"
git branch -M main
git remote add origin https://github.com/<username>/healthmediq-portal.git
git push -u origin main
```
Then in the repo: **Settings → Pages → Source: Deploy from a branch → Branch: main / root → Save.**
Your site goes live at `https://<username>.github.io/healthmediq-portal/` within about a minute.

### Optional custom domain
Add a `CNAME` file at the project root containing your domain (e.g. `portal.healthmediq.in`),
then create a DNS `CNAME` record pointing that domain to `<username>.github.io`.

## Company
HealthMediQ · Founder — Sumit Raut · +91 8657386128 / +91 9930372225
Plot No. 320, Ward No. 31, Suraj Chowk, Gondia, Maharashtra 441601
Reg. No. NG000011200 · PAN AASFH2953B
