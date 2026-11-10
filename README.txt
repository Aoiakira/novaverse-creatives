NOVAVERSE CREATIVES — AGENTIC BROWSING FIX

Add the two files in this patch to the existing Astro project:

1. public/llms.txt
2. public/.well-known/ard.json

Extract this ZIP into the root of the website repository and merge the public folder.
Do not replace or delete the existing public/robots.txt.

Astro copies files in public/ to the deployed site root, so after a successful deployment these should be reachable at:
- https://www.novaversecreatives.com/llms.txt
- https://www.novaversecreatives.com/.well-known/ard.json

The ARD manifest intentionally contains an empty entries array. The website currently has no declared MCP server, A2A agent, or other callable agentic service to list. Do not invent an endpoint just to populate the catalog. If Novaverse later publishes an actual agent/tool service, add a conforming entry to this array.

After deployment, verify both URLs directly. The first should display Markdown beginning with '# NOVAVERSE CREATIVES'. The second should return raw JSON (not an HTML page), with Content-Type application/json or another JSON media type.

Then rerun PageSpeed Insights > Agentic Browsing. The score may take a fresh audit to update.
