# Shelfverse - Full-Stack Smart Shopping Platform

A modern, full-stack web application for intelligent price comparison and shopping assistance. Built with React, TypeScript, Express.js, and MongoDB.

## 🚀 Features

### Frontend Features
- **Modern UI/UX**: Beautiful, responsive design with Tailwind CSS and shadcn/ui components
- **User Authentication**: Sign up, login, and secure session management
- **Product Search**: Real-time search with category filtering
- **Price Comparison**: Compare prices across competitors with savings tracking
- **User Preferences**: Save favorite products and track search history
- **Interactive Animations**: Smooth transitions with Framer Motion

### Backend Features
- **RESTful API**: Complete backend API with Express.js
- **JWT Authentication**: Secure token-based authentication
- **MongoDB Database**: Scalable data storage with Mongoose
- **User Preferences**: Track user selections, search history, and preferences
- **Product Management**: CRUD operations for products (Admin)
- **API Integration Ready**: Structured for real-time price API integration

## 📋 Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **shadcn/ui** - Component library
- **React Router** - Routing
- **TanStack Query** - Data fetching
- **Framer Motion** - Animations

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **TypeScript** - Type safety
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd "Working Project"
```

### 2. Backend Setup

Navigate to the server directory:
```bash
cd server
```

Install dependencies:
```bash
npm install
```

Create environment file:
```bash
cp .env.example .env
```

Update `.env` with your configuration:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/shelfverse
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:8080
```

Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### 3. Seed Database (Optional)

To populate the database with sample products:
```bash
npm run seed
```

### 4. Frontend Setup

Navigate back to the root directory:
```bash
cd ..
```

Install dependencies:
```bash
npm install
```

Create environment file:
```bash
# Create .env file in root directory
VITE_API_URL=http://localhost:5000/api
```

Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:8080`

## 📁 Project Structure

```
Working Project/
├── server/                 # Backend server
│   ├── src/
│   │   ├── config/        # Database configuration
│   │   ├── models/        # MongoDB models
│   │   ├── routes/        # API routes
│   │   ├── middleware/    # Auth middleware
│   │   ├── utils/         # Utility functions
│   │   ├── scripts/       # Seed scripts
│   │   └── server.ts      # Entry point
│   ├── package.json
│   └── tsconfig.json
├── src/                   # Frontend
│   ├── components/        # React components
│   ├── pages/             # Page components
│   ├── context/           # React context (Auth)
│   ├── lib/               # Utilities and API client
│   └── hooks/             # Custom hooks
├── public/                # Static assets
└── package.json
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user (Protected)

### Products
- `GET /api/products` - Get all products (with search, category, pagination)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)

### User Preferences
- `GET /api/preferences` - Get user preferences (Protected)
- `POST /api/preferences/products` - Add product to selections (Protected)
- `DELETE /api/preferences/products/:productId` - Remove product (Protected)
- `POST /api/preferences/search` - Add search to history (Protected)
- `PUT /api/preferences/categories` - Update favorite categories (Protected)
- `PUT /api/preferences/settings` - Update preference settings (Protected)

## 🎯 Key Features Implementation

### Authentication Flow
1. User signs up with name, email, and password
2. Password is hashed with bcrypt
3. JWT token is generated and stored in localStorage
4. Token is sent with each API request
5. Protected routes verify token validity

### User Preferences
- Selected products are saved to MongoDB
- Search history is tracked for better recommendations
- Favorite categories can be set
- Total savings are calculated automatically
- Preferences persist across sessions

### Product Management
- Products are stored in MongoDB with full schema
- Search functionality with text indexing
- Category-based filtering
- Pagination support
- Admin-only CRUD operations

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Protected API routes
- CORS configuration
- Input validation with express-validator
- Secure cookie handling

## 🚀 Deployment

### Backend Deployment
1. Build the TypeScript code:
```bash
cd server
npm run build
```

2. Set production environment variables
3. Deploy to your hosting service (Heroku, Railway, Render, etc.)

### Frontend Deployment
1. Build for production:
```bash
npm run build
```

2. Deploy the `dist` folder to Vercel, Netlify, or your preferred hosting

## 📝 Environment Variables

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

### Backend (server/.env)
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/shelfverse
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:8080
```

## 🧪 Testing

To test the application:

1. Start the backend server
2. Start the frontend development server
3. Navigate to `http://localhost:8080`
4. Sign up for a new account
5. Browse products and save selections
6. Check your preferences in the backend

## 📚 Next Steps

### Future Enhancements
- [ ] Real-time price API integration
- [ ] Email notifications for price drops
- [ ] Product comparison feature
- [ ] User reviews and ratings
- [ ] Admin dashboard
- [ ] Payment integration
- [ ] Social sharing features
- [ ] Mobile app version

## 🤝 Contributing

This is an internship project. For contributions, please follow standard Git workflow:
1. Create a feature branch
2. Make your changes
3. Submit a pull request

## 📄 License

This project is part of a summer training internship program.

## 👤 Author

Developed as part of the CostCo Internship program.

---

**Note**: This is a full-stack prototype demonstrating modern web development practices. For production use, additional security measures, error handling, and testing should be implemented.
