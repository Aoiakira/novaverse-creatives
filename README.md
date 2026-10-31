# NOVAVERSE CREATIVES: layout and analytics consolidation patch

## What this patch changes
- Makes `BaseLayout.astro` the shared owner of global CSS, SEO metadata, GTM, Navbar, and Footer.
- Migrates the six standalone root pages (`index`, `about`, `capabilities`, `contact`, `lab`, `method`) to `BaseLayout`.
- Removes direct GA4 component imports/usages from `work`, service detail, and project detail routes.
- Removes page-level Navbar/Footer instances where the shared layout now owns them.
- Keeps page-specific content, responsive CSS imports, homepage OrganizationSchema, service JSON-LD, and project content in their page files.

## Apply safely
1. Commit your current project or make a complete backup.
2. Copy the files in this patch to the matching paths in your project, preserving the folder structure.
3. Search the entire project for `GoogleAnalytics` and `G-EK6RQ91L11`. The old component should have no page imports/usages. Once confirmed, delete `src/components/common/GoogleAnalytics.astro`.
4. Run `npm run build`. Do not deploy if the build reports errors.
5. Inspect the generated pages and test the homepage, about, capabilities, contact, lab, method, work, services overview, a service detail, and a project detail.
6. Use Google Tag Assistant to confirm `GTM-NSTWC8J5` and GA4 tag `G-EK6RQ91L11` fire once on each route.
7. Check GA4 Realtime after deployment.

## Important validation note
This patch was prepared from the supplied `.7z` source files. The archive did not include the complete repository, package lockfile, Astro configuration, all components, or dependencies, so a production build could not be run here. Review and build locally before deployment.

## Preserve these items
- Keep the GA4 Google tag and its All Pages trigger in GTM.
- Keep both GTM snippets in `BaseLayout.astro`.
- Do not remove page-specific JSON-LD scripts/components.
- Do not change canonical URLs or project/service route generation as part of this patch.
