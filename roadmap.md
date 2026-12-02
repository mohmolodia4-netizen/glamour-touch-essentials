# Performance roadmap

- [x] Prefetch public storefront queries into server-rendered HTML.
- [x] Reserve stable space and replace storefront loading text with matched skeletons.
- [x] Apply the saved language and direction before first paint without hydration layout shifts.
- [x] Verify home, product, order form, Meta/TikTok pixels, typecheck, and build.

## Image payload and interactions

- [ ] Add prioritized primary images and lazy, dimensioned secondary images.
- [ ] Optimize new uploads with responsive WebP sources without altering stored images.
- [ ] Resolve HEIC decoding within the dependency constraint (awaiting user choice).
- [ ] Investigate interaction costs and fix safe rendering overhead only.
- [ ] Audit existing images over 200 KB and verify storefront/admin/auth/pixels.
