# Add People Content Studio (Sanity)

This is where the team edits content for three sites, all from one Sanity project:

| Content in the Studio | Site | Repo | Hosted on |
|---|---|---|---|
| Marketing Service Card | Marketing team service card | `marketing-service-card` | Netlify |
| Access guide (UK) | add-people-ecom-access.vercel.app | `add-people-ecom-access` | Vercel |
| Access guide (US) | add-people-ecom-us-access.vercel.app | `add-people-ecom-us-access` | Vercel |

Each page fetches its published content live from Sanity, so changes appear within about a minute of hitting **Publish**. There's no redeploy or developer needed.

If Sanity is ever unreachable, each page falls back to the content built into its `index.html`, so it never shows up blank.

## What editors can change

- **Service Card:** hero text, stats, the request-form link, service areas and deliverables (add, remove, reorder), process steps, the business-critical notice and contacts, SLA timings, and the request section.
- **Access guides:** hero, "why" section and benefits, "before you start" cards, each step's summary, "why we need it" text, highlighted box and instructions (with bold, links, screenshots and option cards), the website platforms and their steps (add, remove, reorder), the support email and phone, the help section and the footer.

Colours, logos, icons and layout stay in the code. The UK and US guides are separate documents, so a change to the steps needs making in both, as before.

## One-time setup (about 20 minutes)

You need Node.js 22.12 or newer.

1. **Create the Sanity project.** Sign up free at <https://www.sanity.io/get-started>. In <https://www.sanity.io/manage>, create a project with a `production` dataset, and keep the dataset **public** (the Free plan only offers public datasets). Copy the **Project ID**.

2. **Paste the Project ID** in place of `REPLACE_WITH_PROJECT_ID` in four files:
   - `studio/sanity.project.js` (this repo)
   - `index.html` in **marketing-service-card**, **add-people-ecom-access** and **add-people-ecom-us-access**. Search each file for `SANITY`.

3. **Allow the sites to read from Sanity.** In Manage → your project → **API → CORS origins**, add each site's address with "Allow credentials" **off**:
   - `https://add-people-ecom-access.vercel.app`
   - `https://add-people-ecom-us-access.vercel.app`
   - the Service Card's Netlify address (e.g. `https://your-site.netlify.app`)
   - any custom domains

4. **Install, load today's content, and publish the Studio:**
   ```bash
   cd studio
   npm install
   npx sanity login
   npm run seed      # imports the current content of all three pages
   npm run deploy    # publishes the Studio at https://addpeople-content.sanity.studio
   ```
   `npm run seed` skips any page that's already in Sanity, so it's safe to run again. `npm run seed:replace` overwrites whatever is in Sanity with the seed files. Only use that if you mean to throw away edits.

   If `addpeople-content` is taken, change `studioHost` in `sanity.cli.js`.

5. **Invite the team.** In Manage → **Members**, invite people as **Editor**. The Free plan includes 20 seats, and Viewer seats are free.

6. **Deploy the sites.** Merge the `add-sanity-cms` branch in each of the three repos. Netlify and Vercel deploy as usual.

## Day to day

Editors open the Studio URL, pick a page from the list, edit it and click **Publish**. Drafts aren't shown on the live sites until they're published.

## Notes

- Content is read through Sanity's CDN, so a published change can take up to about a minute to show up.
- To add another page: add a schema in `schemaTypes/`, add an entry to `singletons` in `schemaTypes/index.js`, and give the page's `SANITY.documentId` the same id.
