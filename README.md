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

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Auth Setup (Email + Google)

This project now includes:

- Typed auth models aligned to your Prisma `User`, `Session`, `Account`, and `Verification` schema.
- Centralized HTTP client in `src/lib/axios/httpClient.ts`.
- Auth service layer in `src/lib/auth/auth.service.ts`.
- Integrated `Sign In` / `Sign Up` forms and Google OAuth button handling.

### 1) Configure environment

Copy `.env.example` to `.env` and set values:

```bash
cp .env.example .env
```

Required values:

- `NEXT_PUBLIC_API_BASE_URL`
- `NEXT_PUBLIC_AUTH_SIGNIN_PATH`
- `NEXT_PUBLIC_AUTH_SIGNUP_PATH`
- `NEXT_PUBLIC_AUTH_ME_PATH`
- `NEXT_PUBLIC_AUTH_REFRESH_TOKEN_PATH`
- `NEXT_PUBLIC_AUTH_CHANGE_PASSWORD_PATH`
- `NEXT_PUBLIC_AUTH_SIGNOUT_PATH`
- `NEXT_PUBLIC_AUTH_VERIFY_EMAIL_PATH`
- `NEXT_PUBLIC_AUTH_FORGET_PASSWORD_PATH`
- `NEXT_PUBLIC_AUTH_RESET_PASSWORD_PATH`
- `NEXT_PUBLIC_AUTH_GOOGLE_PATH`
- `NEXT_PUBLIC_AUTH_GOOGLE_SUCCESS_PATH`
- `NEXT_PUBLIC_AUTH_OAUTH_ERROR_PATH`

### 2) Backend expectations

The frontend expects:

- `POST /auth/regsiter` -> creates user (typo preserved to match your backend route).
- `POST /auth/login` -> returns authenticated user payload.
- `GET /auth/me` -> returns current authenticated user.
- `POST /auth/refresh-token` -> refreshes auth tokens.
- `POST /auth/change-password` -> changes current password.
- `POST /auth/logout` -> clears session.
- `POST /auth/verify-email` -> verifies email/otp.
- `POST /auth/forget-password` -> starts password reset flow.
- `POST /auth/reset-password` -> completes password reset.
- `GET /auth/login/google` -> starts Google OAuth flow.
- `GET /auth/google/success` -> OAuth callback success endpoint.
- `GET /auth/oauth/error` -> OAuth callback error endpoint.

### 3) Route usage

- `http://localhost:3000/signin`
- `http://localhost:3000/signup`

Navbar `Sign in` / `Sign up` buttons are already connected to these routes.
