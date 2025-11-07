# Troubleshooting Guide - Products Not Showing

If you're not seeing products on the Costco Price Match page, follow these steps:

## 🔍 Quick Diagnostic Steps

### 1. Check Browser Console
Open your browser's Developer Tools (F12) and check the Console tab for errors:
- Look for `[API]` prefixed messages
- Check for network errors (red errors)
- Note any CORS errors

### 2. Verify Backend is Running
```bash
# In server directory
cd server
npm run dev
```

You should see:
```
🚀 Server running on port 5000
✅ MongoDB Connected: ...
```

### 3. Check API URL Configuration

**Frontend `.env` file** (in root directory):
```env
VITE_API_URL=http://localhost:5000/api
```

**Backend `.env` file** (in server directory):
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/shelfverse
FRONTEND_URL=http://localhost:8080
```

### 4. Test Backend API Directly

Open in browser or use curl:
```
http://localhost:5000/api/health
```

Should return:
```json
{
  "status": "OK",
  "message": "Shelfverse API is running",
  "timestamp": "..."
}
```

Test products endpoint:
```
http://localhost:5000/api/products
```

### 5. Check Database Connection

**For Local MongoDB:**
- Ensure MongoDB service is running
- Check connection string in `server/.env`

**For MongoDB Atlas:**
- Verify connection string includes username and password
- Check IP whitelist in Atlas dashboard
- Ensure cluster is running

### 6. Seed the Database

If products don't exist, seed them:
```bash
cd server
npm run seed
```

You should see:
```
✅ Cleared existing products
✅ Seeded 10 products
```

## 🐛 Common Issues & Solutions

### Issue: "Cannot connect to server"
**Solution:**
- Ensure backend server is running (`npm run dev` in server directory)
- Check if port 5000 is available (not used by another app)
- Verify `VITE_API_URL` in frontend `.env` matches backend URL

### Issue: CORS Error
**Symptoms:** Browser console shows CORS policy error
**Solution:**
- Check `FRONTEND_URL` in backend `.env` matches your frontend URL
- Ensure `credentials: 'include'` is set (already done in code)
- Restart backend server after changing `.env`

### Issue: Empty Products Array
**Symptoms:** API returns `{ success: true, data: { products: [] } }`
**Solution:**
- Run seed script: `cd server && npm run seed`
- Check MongoDB connection
- Verify products exist in database

### Issue: Network Error / Failed to Fetch
**Symptoms:** `TypeError: Failed to fetch`
**Solution:**
- Backend server not running - start it
- Wrong API URL - check `.env` file
- Firewall blocking connection
- Backend crashed - check server logs

### Issue: Products Show but Search/Filter Not Working
**Solution:**
- This is expected if using fallback mock data
- Connect to backend for full functionality
- Check browser console for API errors

## 🔧 Step-by-Step Fix

### Complete Reset (if nothing works):

1. **Stop all servers** (Ctrl+C in terminals)

2. **Reset Backend:**
```bash
cd server
# Install dependencies
npm install

# Create/update .env
cat > .env << EOF
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/shelfverse
JWT_SECRET=your-super-secret-jwt-key-change-this
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:8080
EOF

# Start backend
npm run dev
```

3. **In another terminal, seed database:**
```bash
cd server
npm run seed
```

4. **Reset Frontend:**
```bash
# In root directory
# Create/update .env
echo "VITE_API_URL=http://localhost:5000/api" > .env

# Start frontend
npm run dev
```

5. **Test:**
- Open http://localhost:8080/costco
- Check browser console (F12)
- Should see products loading

## 📊 Expected Console Output

### When Working:
```
[API] Requesting: http://localhost:5000/api/products
[API] Response from /products: { success: true, data: { products: [...] } }
```

### When Backend Not Running:
```
[API] Network error - is the backend server running?
Cannot connect to server. Please ensure the backend is running on http://localhost:5000/api
```

### When Database Empty:
```
[API] Response from /products: { success: true, data: { products: [] } }
Backend returned no products, using fallback data
```

## 💡 Tips

1. **Always check browser console first** - errors are usually logged there
2. **Use fallback mode** - The app now falls back to mock data if backend is unavailable
3. **Check both terminals** - Backend and frontend should both be running
4. **Restart after .env changes** - Environment variables need server restart
5. **Clear browser cache** - Sometimes cached responses cause issues

## 🆘 Still Not Working?

1. Check if MongoDB is installed and running
2. Verify all environment variables are set correctly
3. Check if ports 5000 and 8080 are available
4. Review server logs for detailed error messages
5. Try accessing API endpoints directly in browser/Postman

## ✅ Success Indicators

You'll know it's working when:
- ✅ Products appear on the Costco page
- ✅ Browser console shows `[API] Response from /products` with data
- ✅ No red errors in console
- ✅ Loading spinner appears briefly, then products show
- ✅ Search and filter work correctly

