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

## One-time setup

The Sanity project is **7ybuwawk**, and its ID is already set in this Studio and all three pages. The Studio is deployed from GitHub by the **Sanity Studio** workflow (`.github/workflows/sanity-studio.yml`).

1. **Create a Sanity token.** In <https://www.sanity.io/manage/project/7ybuwawk/api>, go to **Tokens → Add API token**. Name it `GitHub deploy` and choose **Administrator** permissions (first-time setup needs to create the dataset, set CORS and import content). Copy the token. It's only shown once.

2. **Store it in GitHub.** In this repo, go to **Settings → Secrets and variables → Actions → New repository secret**. Name it `SANITY_AUTH_TOKEN` and paste the token.

3. **Merge** this repo's `add-sanity-cms` branch into `main`. GitHub only offers "Run workflow" for workflows on the default branch.

4. **Run the setup.** Go to **Actions → Sanity Studio → Run workflow**, tick **First-time setup**, paste the Service Card's Netlify address, and run it. It will:
   - create the public `production` dataset if it isn't there
   - allow both Vercel guides and the Service Card in CORS
   - import the current content of all three pages (pages already in Sanity are skipped)
   - deploy the Studio to <https://addpeople-content.sanity.studio>

5. **Invite the team.** In Manage → **Members**, invite people as **Editor**. The Free plan includes 20 seats, and Viewer seats are free.

6. **Merge** the `add-sanity-cms` branch in **add-people-ecom-access** and **add-people-ecom-us-access**. Vercel deploys them as usual.

After that, the Studio redeploys automatically whenever anything in `studio/` changes on `main`. Optionally, swap the secret for a token with **Deploy Studio** permission, which is all routine deploys need.

### Running it from your own computer instead

You need Node.js 22.12 or newer. Run `cd studio`, `npm install`, `npx sanity login`, `npm run seed`, then `npm run deploy`. You'll still need to add the CORS origins in Manage → API, with "Allow credentials" off.

`npm run seed` skips pages already in Sanity. `npm run seed:replace` overwrites them with the seed files, which throws away edits.

## Day to day

Editors open the Studio URL, pick a page from the list, edit it and click **Publish**. Drafts aren't shown on the live sites until they're published.

## Notes

- Content is read through Sanity's CDN, so a published change can take up to about a minute to show up.
- To add another page: add a schema in `schemaTypes/`, add an entry to `singletons` in `schemaTypes/index.js`, and give the page's `SANITY.documentId` the same id.
