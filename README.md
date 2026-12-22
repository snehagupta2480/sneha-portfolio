# Sneha Gupta: portfolio

My personal portfolio, built with Next.js, React and TypeScript.

**Live site:** https://sneha-portfolio-three-opal.vercel.app

## Links

| Page | Link |
| --- | --- |
| Software engineering (home) | https://sneha-portfolio-three-opal.vercel.app |
| Data and ML | https://sneha-portfolio-three-opal.vercel.app/data |
| Product | https://sneha-portfolio-three-opal.vercel.app/product |
| RouteSarthi case study and demo | https://sneha-portfolio-three-opal.vercel.app/projects/routesarthi |
| QuickAI case study | https://sneha-portfolio-three-opal.vercel.app/projects/quickai |
| IDS research case study | https://sneha-portfolio-three-opal.vercel.app/projects/ids-evaluation |
| Source code | https://github.com/snehagupta2480/sneha-portfolio |
| Vercel dashboard (owner only) | https://vercel.com/dashboard |

## Deploy a new version

Run these commands in the project folder, the one that contains `package.json`.

**1. Make your changes and save the files.** Most text is in `lib/content.ts`.

**2. Check that the app still works:**

```bash
npm install
npm test
npm run build
```

If a command shows an error, fix it before you continue.

**3. Save the changes to GitHub:**

```bash
git add .
git commit -m "Describe what changed"
git push
```

**4. Publish to the live site:**

```bash
npx vercel --prod
```

Wait for **Ready**. The address next to **Aliased** is the live site.

**5. Open the live site and refresh it.** If you still see the old version, press `Ctrl + Shift + R`.

Pushing to GitHub does not update the live site by itself, because the repository is not connected to Vercel. Step 4 is always needed until it is connected under **Settings > Git** in the Vercel project.

### Preview before publishing

This creates a separate test link and leaves the live site unchanged:

```bash
npx vercel
```

### Go back to the previous version

```bash
npx vercel rollback
```

## Run it locally

Needs [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Press `Ctrl + C` to stop.

## What to edit

| To change | Edit |
| --- | --- |
| Text, links, skills and project order | `lib/content.ts` |
| Intro paragraph | `components/Home.tsx` |
| Colours and layout | `app/globals.css` |
| Railway map | `components/RoleMap.tsx` |
| Resumes | Replace the PDFs in `public/` and keep the same file names |

## Contact form (optional)

The form stays hidden until these are set. An email link shows instead.

1. Create an account at [resend.com](https://resend.com) with the email address that should receive messages, then create an API key.
2. In the Vercel project, open **Settings > Environment Variables** and add `RESEND_API_KEY` and `CONTACT_TO` (the same email address).
3. Run `npx vercel --prod` again.

Never commit the API key to GitHub.

## Fix common problems

| Problem | What to do |
| --- | --- |
| `npx` or `npm` is not recognized | Install Node.js, then open a new terminal |
| `package.json` not found | You are in the wrong folder. Open the one that contains `package.json` |
| Vercel asks which project | Choose `sneha-portfolio`. Do not create a new one |
| Vercel asks you to sign in | Run `npx vercel login` |
| The build fails | Run `npm run build` locally and read the first error |
