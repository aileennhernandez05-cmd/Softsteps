# Storefront

The public files of soffte.com. The Worker, API and live build are not in this repository.

- `soffte.css` is the only storefront stylesheet. `notes.css` styles join, review and unsubscribe, and the admin also uses it.
- `campaigns.js` holds the home page stories, `discovery.js` the product, guide and policy pages, `store.js` the header, shop, panels and bag.
- After changing any of them run `node tools/prerender.js` from the repository root. It rewrites the first paint of every page and the `?v=` hashes.
