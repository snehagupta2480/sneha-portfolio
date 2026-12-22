# Sneha Gupta: portfolio app

Built with Next.js, React and TypeScript.

## Run it on your computer

Install Node.js 22 or newer, then run these in this folder:

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Put it online with Vercel

1. Create a new GitHub repository and push this folder to it.
2. At vercel.com, choose **Add New > Project** and import the repository.
3. Press **Deploy**. No settings are needed.

Every later push to GitHub updates the site.

## Pages

| Address | What it shows |
| --- | --- |
| `/` | Software engineering view |
| `/data` | Data and ML view |
| `/product` | Product view |
| `/projects/routesarthi` | Case study with the ranking demo |
| `/projects/quickai` | Case study |
| `/projects/ids-evaluation` | Case study |
| `/api/contact` | Sends contact form messages |

## Turn on the contact form (optional)

The form stays hidden until this is done, and your email link shows instead.

1. Create a free account at resend.com with the email address that should receive messages.
2. Create an API key there.
3. In Vercel, open **Settings > Environment Variables** and add `RESEND_API_KEY` and `CONTACT_TO` (the same email address).
4. Redeploy.

Never commit the key to GitHub. To try the form on your computer, copy `.env.example` to `.env.local` and fill it in.

## Where things are

| Path | Purpose |
| --- | --- |
| `lib/content.ts` | All text, links and project order. Edit this to update the site |
| `components/RoleMap.tsx` | The railway map |
| `lib/ranking.ts` | Scoring used by the demo |
| `app/api/contact/route.ts` | Contact API |
| `app/globals.css` | Colours and layout |
| `public/` | Resume PDFs, without your phone number |
| `tests/` | Tests |

## Check your changes

```bash
npm test
npm run typecheck
npm run build
```
