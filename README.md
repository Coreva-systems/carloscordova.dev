# carloscordova.dev

My portfolio, in English and Spanish. Next.js (App Router), TypeScript, plain CSS. No CMS and no database.

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # contact form checks
npm run typecheck
npm run build
```

## Change the content
All text and projects are in `lib/content.ts`, with English and Spanish side by side. Screenshots go in `public/shots/`.

## Latest work
The home page reads the Coreva-systems repositories on GitHub about once an hour and lists the products by last change (`lib/github.ts`).

- Repositories in `REPO_PROJECT` belong to a project on this site and show on their own.
- Any other repository shows only after you add the topic `portfolio` to it on GitHub. Its description becomes the text (`English | Español`) and its website becomes the link.
- For a repository with a project page, adding the topic also replaces the text with its description.
- Private repositories need `GITHUB_TOKEN` in Vercel (see `.env.example`). Repository names, branches and commits of private code are never shown for projects on this site.

## Contact form
Messages are sent as email with [Resend](https://resend.com). Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`; set the same variable in Vercel. Until it is set, the form tells visitors to use the email address.

## Deploy
Vercel, framework preset Next.js, root directory at the top of the repo.
