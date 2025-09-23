## Golden Thread - Clothing Store

<<<<<<< HEAD
An enterprise-grade e-commerce web app built with Next.js (App Router) for a luxury fashion store.

### Tech Stack
- Next.js 13+ (App Router)
- React 18
- Tailwind CSS
- MongoDB + Mongoose
- JWT authentication with security features
- Joi validation
- Nodemailer for emails
- Industry-standard middleware and logging
=======
An e-commerce web app built with Next.js (App Router) for a luxury fashion store.

### Tech Stack
- Next.js 13+ (App Router)
- React
- Tailwind CSS
- MongoDB + Mongoose
- JWT authentication (HTTP-only compatible API)
>>>>>>> 13832f58cee5dd212948586ad3c7364d8d9c9624

### Project Structure
```
app/
  api/
    auth/
<<<<<<< HEAD
      login/route.js         # Enhanced login with rate limiting
      signup/route.js        # Enhanced signup with validation
    products/
      route.js               # Product CRUD with filtering
      [id]/route.js          # Single product operations
    admin/
      dashboard/route.js     # Admin analytics dashboard
    cart/route.js            # Cart management
    orders/route.js          # Order processing
=======
      login/route.js
      signup/route.js
>>>>>>> 13832f58cee5dd212948586ad3c7364d8d9c9624
  components/
  context/
    AuthContext.js
    CartContext.js
<<<<<<< HEAD
  models/
    User.js                  # Enhanced user model
    Product.js               # Comprehensive product model
    Order.js                 # Order management
    Cart.js                  # Shopping cart
  layout.jsx
  page.jsx
lib/
  db.js                      # Optimized database connection
  middleware.js              # Authentication, rate limiting, CORS
  validation.js              # Joi schemas for input validation
  email.js                   # Email notification system
  logger.js                  # Comprehensive logging system
docs/
  API.md                     # Complete API documentation
=======
  layout.jsx
  page.jsx
lib/
  db.js
models/
  User.js
>>>>>>> 13832f58cee5dd212948586ad3c7364d8d9c9624
```

### Prerequisites
- Node.js 18+
- MongoDB connection string
<<<<<<< HEAD
- SMTP credentials (optional, for emails)
=======
>>>>>>> 13832f58cee5dd212948586ad3c7364d8d9c9624

### Environment Variables
Create a `.env.local` in the project root with:
```
<<<<<<< HEAD
# Required
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret

# Optional (Email notifications)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
FRONTEND_URL=http://localhost:3000

# Optional (Logging)
LOG_LEVEL=INFO
=======
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
>>>>>>> 13832f58cee5dd212948586ad3c7364d8d9c9624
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

<<<<<<< HEAD
### Industry-Ready Features

#### Security & Authentication
- JWT with enhanced payload and security
- Account lockout after failed attempts
- Rate limiting (configurable per endpoint)
- Input validation with Joi schemas
- Password strength requirements
- CORS handling

#### User Management
- Enhanced user profiles with addresses
- Loyalty points and spending tracking
- Email verification system
- Password reset functionality
- User preferences and wishlist

#### Product Management
- Comprehensive product model with variants
- Advanced search and filtering
- Product reviews and ratings
- Inventory management
- SEO-friendly URLs (slugs)

#### Admin Features
- Dashboard with analytics and charts
- User and order management
- Product CRUD operations
- Low stock alerts
- Revenue tracking

#### Email System
- Welcome emails with verification
- Order confirmations
- Password reset emails
- Responsive HTML templates

#### Logging & Monitoring
- Structured logging with levels
- API request/response logging
- Database operation logging
- Security event logging
- File-based logs in production

#### Performance & Scalability
- Database connection pooling
- Optimized queries with indexes
- Pagination for large datasets
- Caching strategies
- Error handling and recovery

### API Endpoints

#### Authentication
- POST `/api/auth/login` - Enhanced login with security
- POST `/api/auth/signup` - Registration with validation

#### Products
- GET `/api/products` - List products with filtering
- GET `/api/products/[id]` - Get single product
- POST `/api/products` - Create product (Admin)
- PUT `/api/products/[id]` - Update product (Admin)
- DELETE `/api/products/[id]` - Soft delete product (Admin)

#### Admin
- GET `/api/admin/dashboard` - Analytics dashboard (Admin)

See `docs/API.md` for complete API documentation.
=======
### Auth API
- POST `/api/auth/login`
  - body: `{ email, password }`
  - returns: `{ token, user: { id, name, email, role } }`

- POST `/api/auth/signup`
  - body: `{ name, email, password }`
  - returns: `{ token, user: { id, name, email, role } }`
>>>>>>> 13832f58cee5dd212948586ad3c7364d8d9c9624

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
