# UK Heat Pump Map
- The website is static HTML/CSS/JavaScript; Vercel serves the repository root. No framework build is required.
- data.js is the single active project register used by the map and Industry Intelligence. Record primary references, provisional flags and missing values. Never invent technical attributes.
- The legacy CSV is retained as a source snapshot and is not read by the v2 UI. Update the static projects.html directory whenever the active register changes.
- Use existing local images when permitted, preserve attribution and use a graceful fallback.
- For changes, create a separate branch, test the Vercel preview and open a pull request. Do not merge or deploy to production without Adam's explicit approval.
- The release candidate pages use noindex pending launch approval. Remove these tags as part of the separately approved production release. Production canonicals and sitemap are already prepared.
