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

## Contact form
Messages are sent as email with [Resend](https://resend.com). Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`; set the same variable in Vercel. Until it is set, the form tells visitors to use the email address.

## Deploy
Vercel, framework preset Next.js, root directory at the top of the repo.
