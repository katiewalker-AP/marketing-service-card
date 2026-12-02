# Add People Content Studio (Sanity)

This is where the team edits website content. The Service Card page fetches published content live from Sanity, so changes appear on the site within a minute or so of hitting **Publish**. There's no redeploy or developer needed.

If Sanity is ever unreachable, the page falls back to the content built into `index.html`, so it never shows up blank.

## What editors can change

Hero text, stats, the request-form link, service areas and their deliverables (add, remove, reorder), process steps, the business-critical notice and contacts, SLA timings, and the request section.

Colours, card shapes and layout stay in the code. Card shapes follow each service's position in the list.

## One-time setup (about 15 minutes)

You need Node.js 22.12 or newer.

1. **Create the Sanity project.** Sign up free at <https://www.sanity.io/get-started>. In <https://www.sanity.io/manage>, create a project with a `production` dataset, and keep the dataset **public** (the Free plan only offers public datasets). Copy the **Project ID**.

2. **Add the Project ID in two places.**
   - `studio/sanity.project.js` → `projectId`
   - `index.html` → in the `SANITY` block near the bottom, `projectId`

3. **Allow your site to read from Sanity.** In Manage → your project → **API → CORS origins**, add your Netlify URL (e.g. `https://your-site.netlify.app`) and any custom domain. Leave "Allow credentials" **off**.

4. **Install, load today's content, and publish the Studio:**
   ```bash
   cd studio
   npm install
   npx sanity login
   npm run seed      # imports the current page content so editors don't start from blank
   npm run deploy    # publishes the Studio at https://addpeople-content.sanity.studio
   ```
   If `addpeople-content` is taken, change `studioHost` in `sanity.cli.js`.

5. **Invite the team.** In Manage → **Members**, invite people as **Editor**. The Free plan includes 20 seats, and Viewer seats are free.

6. Commit and push the `index.html` change. Netlify deploys it as usual.

## Day to day

Editors open the Studio URL, edit **Marketing Service Card**, and click **Publish**. Drafts aren't shown on the live site until they're published.

## Notes

- Content is read through Sanity's CDN, so a published change can take up to about a minute to show up.
- `npm run seed` **replaces** the document. Only run it once, at setup.
- More sites (the ecom pages) can live in this same Studio and project. Add a schema in `schemaTypes/` and an entry in `singletons`.
