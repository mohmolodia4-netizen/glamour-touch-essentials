# Performance roadmap

- [x] Prefetch public storefront queries into server-rendered HTML.
- [x] Reserve stable space and replace storefront loading text with matched skeletons.
- [x] Apply the saved language and direction before first paint without hydration layout shifts.
- [x] Verify home, product, order form, Meta/TikTok pixels, typecheck, and build.

## Image payload and interactions

- [x] Add prioritized primary images and lazy, dimensioned secondary images.
- [x] Optimize new uploads with responsive WebP sources without altering stored images.
- [x] Keep HEIC originals when unsupported, without a new decoder.
- [x] Investigate interaction costs and fix safe rendering overhead only.
- [x] Audit existing images over 200 KB and verify storefront/admin/auth/pixels.

## Fonts, JavaScript, and caching

- [x] Load only used font weights, preload active-language fonts, and defer Cairo until Arabic.
- [x] Keep admin libraries off the home page and defer non-critical PWA/cart code.
- [x] Confirm cache headers: hashed assets already immutable for 1 year, sw.js no-cache (set by hosting).
- [x] Verify home, Arabic, cart, product order form, pixels, and build output.

## Cart pixel tracking

- [x] Fire one Meta and TikTok AddToCart event per product-page add click.
- [x] Fire InitiateCheckout once per non-empty cart checkout visit.
- [x] Fire deduplicated cart Purchase, CompletePayment, and PlaceAnOrder events with the order total.
- [x] Verify event payloads and confirm the existing direct-order and product-page events remain unchanged.

## Algerian phone validation

- [x] Add shared mobile normalization and inline errors to direct and cart order forms.
- [x] Add the default-on feature flag and transactional database trigger without changing existing orders.
- [x] Verify normalization and rejection rules in 14 passing tests and database queries; browser-check both forms, client feature-off behavior, and server errors without saving orders. Pixel and notification code remains unchanged; the database off switch was not exercised against live settings.
