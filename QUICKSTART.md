# Quick Start Guide - Shelfverse Full-Stack Application

## 🚀 Quick Setup (5 minutes)

### Step 1: Install MongoDB
- **Local**: Install MongoDB Community Edition from [mongodb.com](https://www.mongodb.com/try/download/community)
- **Cloud**: Use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free tier available)

### Step 2: Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create .env file (copy from .env.example)
# Edit .env and add your MongoDB connection string
# For local: mongodb://localhost:27017/shelfverse
# For Atlas: mongodb+srv://username:password@cluster.mongodb.net/shelfverse

# Start backend server
npm run dev

# In another terminal, seed the database (optional)
npm run seed
```

### Step 3: Frontend Setup

```bash
# Navigate back to root directory
cd ..

# Install dependencies
npm install

# Create .env file in root
echo "VITE_API_URL=http://localhost:5000/api" > .env

# Start frontend server
npm run dev
```

### Step 4: Access the Application

- Frontend: http://localhost:8080
- Backend API: http://localhost:5000/api
- Health Check: http://localhost:5000/api/health

## 🧪 Test the Application

1. **Sign Up**: Create a new account at http://localhost:8080/signup
2. **Browse Products**: Navigate to "Costco Deals" page
3. **Search**: Try searching for products
4. **Select Products**: Check products to save them
5. **View Preferences**: Check your selected products and total savings

## 📝 Default Test Account

You can create a test account with:
- Email: test@example.com
- Password: test123456

## 🔧 Troubleshooting

### Backend won't start
- Check if MongoDB is running
- Verify MongoDB connection string in `.env`
- Check if port 5000 is available

### Frontend can't connect to backend
- Verify backend is running on port 5000
- Check `VITE_API_URL` in frontend `.env`
- Check CORS settings in backend

### Products not showing
- Run `npm run seed` in the server directory
- Check MongoDB connection
- Verify products exist in database

### Authentication not working
- Check JWT_SECRET in backend `.env`
- Verify token is being stored in localStorage
- Check browser console for errors

## 📚 Next Steps

1. Read the full [README.md](README.md) for detailed documentation
2. Explore the API endpoints using Postman or similar tool
3. Customize the product data in `server/src/scripts/seedProducts.ts`
4. Add real price API integration
5. Deploy to production

## 🎯 Key Features to Test

- ✅ User registration and login
- ✅ Product search and filtering
- ✅ Saving product selections (requires login)
- ✅ Total savings calculation
- ✅ Search history tracking
- ✅ User preferences persistence

Happy coding! 🎉

