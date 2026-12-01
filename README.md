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
