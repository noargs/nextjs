This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started.    

First, run the development server:     
    
- Create following directory structure `app/api/users` (our url in browser will automatically follow the directory structure as `http://localhost:3000/api/user/`) and place the code in `route.ts` which is the only name accepted by Next.JS.    
```ts
import { NextResponse } from "next/server";

export const GET = () => {
  return new NextResponse("This is my first api.");
}
```

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000/api/users](http://localhost:3000/api/users) with your browser to see the result.     
     
### Setup MongoDB     
    
- install `npm install mongodb` and `npm install mongoose`
- `.env` created and contain mongo url `MONGODB_URI="mongodb://localhost:27017/"`.  
- create folder in root level and file `lib/db.ts`    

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
