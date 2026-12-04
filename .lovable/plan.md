# Storefront loading performance

- Replace the multi-weight blocking Google Fonts request with only the weights used by the storefront. Preload the active language's key WOFF2 files, load French fonts without Cairo, and load Cairo only for Arabic.
- Split PWA initialization into a deferred root chunk and load the cart drawer on first use while preserving its badge and open behavior.
- Keep admin, charts, calendar, checkout, order logic, and pixel code out of the storefront changes; verify the generated home-page chunks do not include admin-only libraries.
- Add deployment cache headers for fingerprinted static assets and explicit no-cache handling for the service worker.
- Verify French and Arabic home pages, cart interaction, product order form, pixel initialization/events, and the automatic build. Report remaining heavy code and any cache headers controlled by hosting providers.
