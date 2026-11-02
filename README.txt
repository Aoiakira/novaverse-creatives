NOVAVERSE CREATIVES - Registry / project route patch

Copy the three files into the matching locations in your project, replacing the existing files:

- src/lib/exhibits.ts
- src/archive/archive.ts
- src/pages/projects/[slug].astro

Changes:
1. Archive numbering is sequential in archive.ts: Alvora 007, eNodeB 008.
2. [slug].astro now has fallback SEO metadata for archive projects without a dedicated metadata entry.

Important:
- The uploaded exhibits.ts does not include Alvora or the-space-between-notes.
- If Alvora should have a live /projects/alvora-coffee-machine page, its content module must be imported and added to exhibits.ts. The Alvora module itself was not included in the uploaded files, so this patch does not guess its export name.
- the-space-between-notes is absent from all three uploaded files. If it still appears during build after cleaning generated output, search the current project source for that slug. It is likely in another local exhibits file or route list.

After copying:
1. Stop the dev server.
2. Delete the generated dist folder from the project root.
3. Run npm run build again.
4. If it still reports the-space-between-notes, use VS Code Ctrl+Shift+F and search exactly: the-space-between-notes. Check all matches in src/.
