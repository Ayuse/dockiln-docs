# DocKiln documentation

Public documentation source for DocKiln, hosted on Mintlify. The application source and deployment secrets are maintained separately.

## Edit and validate

Edit the Markdown/MDX articles and `docs.json`. The API reference uses one MDX pointer per OpenAPI operation. Keep each existing page path stable when its title changes. When adding an operation, add its pointer to the matching subgroup in `docs.json` and link it from `api.mdx`. The schema supplies the request details and interactive playground. Use Node.js 24 and the Mintlify CLI:

```sh
node scripts/check-reference.mjs
npx mint@latest validate
npx mint@latest broken-links
npx mint@latest dev
```

Connect this repository in Mintlify and select its publication branch. `docs.json` is at the repository root; no subdirectory is required. Pushes to the publication branch update the site.

The API specification is derived from the DocKiln application schema, with the hosted API origin configured for the playground. Refresh it when API behavior changes. Examples must match the live implementation; AI requires configuration and billing is currently test-only.
