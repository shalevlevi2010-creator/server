This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The project now contains a small client UI ported from `app/client/index.html`; styles were converted to Tailwind utility classes in `app/page.tsx` and the JavaScript logic was implemented in the page component (client-side). The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
---

## New: Server-side auth and users API 🔐

This project now includes a small server API and JWT-based authentication using `bcryptjs` and `jsonwebtoken`.

- Endpoints:
  - `POST /api/auth/register` — register a new user (body: `{ username, password }`)
  - `POST /api/auth/login` — login (returns token and sets an httpOnly `token` cookie)
  - `GET /api/auth/me` — returns current authenticated user (cookie or Authorization header)
  - `GET /api/users` — returns list of users (protected, requires auth)

- Data store: `data/users.json` (simple JSON file with user records)
- Env: set `JWT_SECRET` in `.env.local` for production; the code falls back to `dev-secret` if not set (not secure).

After pulling changes, run:

```bash
npm install
npm run dev
```

Visit `/` to register / login, and `/dashboard` to view the users list (requires authentication).
