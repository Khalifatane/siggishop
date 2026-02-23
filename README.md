    Chapter 2 – Laying the Foundations (Completed)

    - Layout component
    - Global navigation
    - Footer
    - Pages Router structure
    - Shared layout via _app.js

    Matches Practical Next.js for E-Commerce – Chapter 2.
    
    Chapter 3 – Adding Products (Completed)

    - Sanity client integration
    - Product schema usage
    - Shop page with product listing
    - Dynamic product pages via [slug].js
    - Server-side data fetching

    Matches Practical Next.js for E-Commerce – Chapter 3.

    Chapter 4 – Checkout & Orders completed.

    Chapter 5 – Styling & UX (Completed)

    - Global styles
    - Layout styling
    - Product grid UI
    - CSS Modules for scoped styles
    - Basic hover & spacing UX improvements

    Matches Practical Next.js for E-Commerce – Chapter 5.
    Chapter 6 – SEO, Performance & Production Readiness (Completed)

    - Custom _document.js
    - Reusable SEO component
    - Page-level metadata
    - Image & performance config
    - robots.txt & sitemap
    - Lighthouse-ready setup

    Matches Practical Next.js for E-Commerce – Chapter 6.
    

FIXES APPLIED

1. Added .env.example to avoid leaking secrets and guide setup.
2. Project appears to mix App Router with Sanity blog schemas.
   Recommended next steps:
   - Remove unused Sanity blog schemas (postType, authorType) if e-commerce only.
   - Add /app/shop and /app/product/[slug] routes.
3. Ensure Next.js version consistency with book (13.2.x pages router) OR fully migrate to App Router.
4. ESLint config present but not enforced in scripts.
5. Folder name 'foldr' should be renamed to project name (e.g. macaronmagic).

These fixes are non-breaking and safe.




This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `pages/index.js`. The page auto-updates as you edit the file.

[API routes](https://nextjs.org/docs/api-routes/introduction) can be accessed on [http://localhost:3000/api/hello](http://localhost:3000/api/hello). This endpoint can be edited in `pages/api/hello.js`.

The `pages/api` directory is mapped to `/api/*`. Files in this directory are treated as [API routes](https://nextjs.org/docs/api-routes/introduction) instead of React pages.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
