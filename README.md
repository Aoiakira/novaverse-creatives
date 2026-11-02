# NOVAVERSE CREATIVES — eNodeB project patch

This patch adds the BSNL eNodeB standalone VR training project as a new project route:
`/projects/enodeb`

## Files included

Replace these files in your project with the matching files from this patch:

- `src/pages/projects/[slug].astro`
- `src/lib/exhibits.ts`
- `src/archive/archive.ts`
- `src/components/work/Archive/Archive.tsx`
- `src/components/work/ArchiveNavigator/ArchiveNavigator.tsx`
- `src/components/home/gallery/Gallery.tsx`
- `src/components/home/featuredProjects/FeaturedProjects.tsx`

Add these new files:

- `src/content/projects/enodeb.ts`
- `src/components/projects/enodeb/EnodebExperience.tsx`
- `src/components/projects/enodeb/EnodebExperience.css`

Copy the included `public/` folder into the root of your existing project, merging folders:

- `public/images/exhibits/enodeb/antenna.webp`
- `public/images/exhibits/enodeb/rrh.webp`
- `public/images/exhibits/enodeb/bbu.webp`
- `public/images/exhibits/enodeb/imc-2025-booth.webp`
- `public/images/gallery/enodeb.webp`
- `public/images/gallery/enodeb-thumb.webp`
- `public/images/work/enodeb.webp`

Do not delete or replace unrelated files in your existing `public/` directory.

## Apply safely

1. Make a backup or commit your current project before replacing files.
2. Extract this ZIP.
3. Copy the included `src/` and `public/` folders into your website repository, choosing **merge/overwrite** when asked.
4. Confirm the `src/pages/projects/[slug].astro` path matches your existing route file.
5. Run `npm run build`.
6. If the build succeeds, preview locally and test:
   - `/projects/enodeb`
   - `/work`
   - Homepage selected exhibitions section
7. Commit and push to GitHub to deploy through Cloudflare Pages.

## Notes

- The project page uses your supplied BSNL booth photo and your three supplied hardware renders, converted to WebP.
- The demo is embedded from the YouTube video ID `D3QR7vEJNLY`; it is not copied into the website bundle.
- The project is appended as archive item `007`, leaving existing archive numbers unchanged.
- Project year is 2025, based on the IMC 2025 presentation.
- Metadata uses Blender, Unity and Standalone VR. If you prefer to list a specific headset model or exact duration, update the project data only when confirmed.
- This patch is assembled from the project source snapshot supplied in this conversation. Run the build in your actual repository before deployment; the patch has not been built in your local environment.
