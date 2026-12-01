# Atlas Trafo web concept

Static one-page site (no build step). Open `index.html` or serve the folder:

    python3 -m http.server 8765

## Quote form
The form posts to FormSubmit (https://formsubmit.co), which e-mails every request to `sales@atlastrafo.com`.
The first submission only triggers an activation e-mail to that mailbox: open it and click the confirm link once.
Change the recipient in the `SALES_EMAIL` constant at the bottom of `index.html`.

## Hosting
GitHub Pages, branch `main`, folder `/`. To use a subdomain, add a DNS CNAME record pointing to
`sonerdnrekhesap.github.io` and put the hostname in a `CNAME` file in the repo root.

## Language (EN / TR)
English text is in `index.html`; Turkish strings are in `lang.js` (table `TR`, keyed by the exact English text).
The switch remembers the choice; `?lang=tr` or `?lang=en` forces a language.

## Certificates, projects, references
`content.js` holds the text of the detail windows. Put certificate PDFs/images in `docs/` and set
`file:'docs/iso-9001.pdf'` on the matching certificate. Add customers to `references` and the
References section appears on the page.
