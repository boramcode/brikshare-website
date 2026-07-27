# BrikShare Website

A from-scratch redesign of brikshare.org, replacing the Wix site with a plain
HTML/CSS/JS site — no build step, no framework, no monthly hosting cost.

## What's here

```
index.html       Home
about.html       Story, founder, stats
locations.html   Library site(s) + "nominate a library"
donate.html      Donation tiers (placeholder — see below)
contact.html     Contact form (Netlify Forms — see below)
css/styles.css   Design system (colors, type, components)
js/main.js       Mobile nav toggle + donate form UI logic
assets/svg/      Favicon
```

All illustrations are hand-built inline SVG (vector), so they stay crisp at
any size and add zero image weight.

## Preview locally

Any static file server works, e.g.:

```bash
npx serve .
```

or

```bash
python3 -m http.server 5050
```

Then open the printed localhost URL.

## Deploying (free)

**Recommended: Netlify**
1. Push this folder to a GitHub repo (or drag-and-drop the folder into
   [app.netlify.com/drop](https://app.netlify.com/drop) for an instant deploy
   with no git needed).
2. If using GitHub: in Netlify, "Add new site" → "Import an existing
   project" → pick the repo. Build command: none. Publish directory: `/`.
3. Netlify's free tier includes HTTPS, a `*.netlify.app` subdomain, and
   **Netlify Forms**, which is why `contact.html`'s form already has
   `data-netlify="true"` on it — submissions just show up in your Netlify
   dashboard, no backend code required.

**Alternatives:** Cloudflare Pages or GitHub Pages work the same way for
static hosting and are also free. Only caveat: GitHub Pages can't run
Netlify Forms, so the contact form would need a third-party endpoint like
Formspree instead (swap the `<form>` action to their endpoint).

Any of these plans costs **$0/month**, versus Wix's ~$16–$32/month premium
tiers for a custom domain and no ads.

## Pointing your existing domain at the new host

You mentioned you already own the domain and just need to renew the
registration — do that first at your registrar (the renewal/payment step has
to happen on your end, since it needs your account and card).

Once renewed, in your registrar's DNS settings:
- If hosting on Netlify: add the domain in Netlify's "Domain settings," then
  either let Netlify manage DNS (point your registrar's nameservers at
  Netlify) or add the A/CNAME records Netlify shows you.
- Same idea for Cloudflare Pages or GitHub Pages — each gives you exact
  records to add once you add the custom domain in their dashboard.

DNS changes can take a few hours to propagate; keep the Wix site live until
the new domain is confirmed working.

## Connecting real donations

The donate page currently shows a placeholder — the amount/frequency picker
works, but submitting just scrolls to a note asking people to email or DM
instead, since there's no payment processor wired up yet.

To go live with real donations, decide on a processor (PayPal.me, Venmo,
or Donorbox are the simplest for a small nonprofit — Donorbox supports
recurring monthly/yearly giving, which PayPal.me does not), then:

1. In `donate.html`, change the `<form id="donate-form">` to point at your
   processor — for Donorbox/PayPal, this is usually just linking the submit
   button to your checkout URL (optionally with the amount in the query
   string) instead of intercepting the submit event.
2. In `js/main.js`, remove the `event.preventDefault()` placeholder handler
   at the bottom (marked with a comment) once the button links somewhere
   real.

## Editing content

There's no CMS — text lives directly in each page's HTML. Open the relevant
`.html` file, edit the text between the tags, save, and redeploy (Netlify
auto-redeploys on every git push if connected to a repo).
