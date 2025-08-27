## Golden Thread - Clothing Store

An e-commerce web app built with Next.js (App Router) for a luxury fashion store.

### Tech Stack
- Next.js 13+ (App Router)
- React
- Tailwind CSS
- MongoDB + Mongoose
- JWT authentication (HTTP-only compatible API)

### Project Structure
```
app/
  api/
    auth/
      login/route.js
      signup/route.js
  components/
  context/
    AuthContext.js
    CartContext.js
  layout.jsx
  page.jsx
lib/
  db.js
models/
  User.js
```

### Prerequisites
- Node.js 18+
- MongoDB connection string

### Environment Variables
Create a `.env.local` in the project root with:
```
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
```

### Installation
PowerShell (Windows):
```bash
npm install
```

### Development
```bash
npm run dev
```
Then open `http://localhost:3000`.

### Auth API
- POST `/api/auth/login`
  - body: `{ email, password }`
  - returns: `{ token, user: { id, name, email, role } }`

- POST `/api/auth/signup`
  - body: `{ name, email, password }`
  - returns: `{ token, user: { id, name, email, role } }`

### Contexts
- `AuthContext`: `useAuth()` exposes `{ user, login, signup, logout, loading }` and persists `token`/`user` in `localStorage`.
- `CartContext`: Provides shopping cart state throughout the app.

### Database
- `lib/db.js` contains `connectDB()` used by API routes.
- `models/User.js` defines the user schema (email unique, hashed password).

### Scripts
- `dev`: Start development server
- `build`: Build for production
- `start`: Start production server

### Production Build
```bash
npm run build && npm start
```

### Troubleshooting
- Auth error "useAuth is undefined": ensure `AuthProvider` wraps the app in `app/layout.jsx` and `app/context/AuthContext.js` exports `useAuth` and `AuthProvider`.
- 500 on auth routes: verify `MONGODB_URI` and `JWT_SECRET` in `.env.local`, and that MongoDB is reachable.
- CORS (external clients): add headers and allowed methods if calling APIs from outside the same origin.

### License
MIT

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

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

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
