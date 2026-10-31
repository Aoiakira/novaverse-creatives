NOVAVERSE CREATIVES - NATIVE RESPONSIVE IMAGE OPTIMIZATION PATCH

This patch is designed for the uploaded Astro + React project.

CONTENTS
- src/components/common/ResponsiveImage.tsx
- Updated React image components
- Updated src/styles/typography.css (font-display: swap)
- Updated src/layouts/BaseLayout.astro (three local font preloads)
- public/images/... responsive WebP variants for seven optimized assets, including the 373 KB object.webp

IMPORTANT
1. Back up your current project before applying this patch.
2. Merge the contents of this ZIP into the project root, preserving folder structure.
3. Do not delete or overwrite the original full-size images in public/.
4. The generated variants use suffixes such as:
   material-study-480.webp
   material-study-768.webp
   material-study-1100.webp
   material-study-1536.webp
   object-480.webp, object-768.webp, object-1100.webp, object-1536.webp
5. ResponsiveImage only emits srcset for the six explicitly mapped assets.
   Other images continue to use their original src and remain visually unchanged.
6. The existing image classes and CSS layout rules are preserved.
7. The homepage typewriter LCP image remains eager and fetchPriority="high".
   Below-the-fold images remain lazy-loaded.

FONT NOTE
The supplied src tree contains local @font-face declarations but no
fonts.googleapis.com or fonts.gstatic.com reference. This patch applies
font-display: swap and preloads Canela Regular, Neue Montreal Regular,
and IBM Plex Mono Regular. It does not remove any Google Fonts request.
If Lighthouse still reports fonts.googleapis.com, inspect the Network
request's Initiator in Chrome DevTools. It may be injected by a tag,
external script, or another deployment-level source.

VALIDATION
1. Merge patch into the repo.
2. Run: npm run build
3. Run locally: npm run preview
4. Check homepage, gallery, laboratory, project pages and exhibition pages.
5. In DevTools Network, verify the selected srcset candidates load and
   no 404s occur.
6. Deploy to Cloudflare Pages.
7. Rerun Lighthouse in Incognito with extensions disabled.

VISUAL QUALITY
WebP variants are generated from the original assets using Lanczos resizing,
quality=82, method=6. Original files are retained. Review the images at
100% zoom before replacing any original with a smaller file.
