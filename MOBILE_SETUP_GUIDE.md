# HealthHub Mobile - Backend Connection Guide

## Overview
This document explains how to properly configure the Ionic React mobile app to connect with your HealthHub backend API.

## Backend Configuration

### 1. Backend Setup
Ensure your backend is running:
```bash
cd backend
npm install
npm run dev
```

Backend will run on: `http://localhost:5000`

### 2. CORS Configuration
The backend already has CORS enabled in `src/server.ts`:
```typescript
app.use(cors());
```

This allows connections from any origin during development.

## Frontend Configuration

### 1. Environment Setup
Create a `.env` file in the frontend directory:
```bash
cp frontend/.env.example frontend/.env
```

Edit `frontend/.env`:
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ENV=development
```

### 2. API Service Configuration
The API service is configured in `src/services/api.ts`. It automatically:
- Uses the environment variable `REACT_APP_API_URL` if available
- Falls back to `http://localhost:5000/api`
- Adds JWT token to all authenticated requests
- Redirects to login on 401 Unauthorized

### 3. Authentication Flow
When user logs in:
1. Email and password sent to `POST /auth/login`
2. Backend validates and returns JWT token
3. Token stored in localStorage
4. Token added to Authorization header for all subsequent requests

## API Endpoints Used

### Authentication
```
POST /auth/login
POST /auth/register
POST /auth/refresh
```

Request/Response format:
```json
{
  "email": "user@example.com",
  "password": "password123",
  "fullName": "John Doe",
  "role": "patient"
}
```

### Appointments
```
GET /appointments
GET /appointments/:id
POST /appointments
PUT /appointments/:id
```

### Health Data
```
GET /health-data
GET /health-data/:id
POST /health-data
PUT /health-data/:id
DELETE /health-data/:id
```

### Chat
```
GET /chat/sessions
POST /chat/sessions
GET /chat/sessions/:id/messages
POST /chat/messages
```

### Users
```
GET /doctors
GET /patients
GET /users/:id/profile
PUT /users/:id/profile
```

## Developing with Hot Reload

### Development Server
```bash
cd frontend
npm start
```
The app will open at `http://localhost:3000` with hot reload enabled.

Changes to:
- `.tsx` files
- `.css` files
- API calls

are automatically reflected in the browser.

## Debugging API Calls

### Chrome DevTools
1. Open Developer Tools (F12)
2. Go to Network tab
3. Look for API requests to `localhost:5000`
4. Check request/response headers and body

### Network Issues
If you see CORS errors:
1. Ensure backend is running
2. Check `REACT_APP_API_URL` in `.env`
3. Verify port 5000 is accessible
4. Check browser console for detailed errors

## Building for Production

### Web Build
```bash
npm run build
```
Creates optimized bundle in `build/` folder

### Android Build
```bash
npm run build
ionic cap copy android
ionic cap open android
```

### iOS Build (Mac only)
```bash
npm run build
ionic cap copy ios
ionic cap open ios
```

## Mobile-Specific Configuration

### Android
Edit `android/app/src/main/AndroidManifest.xml` to allow cleartext (HTTP) traffic:
```xml
<domain-config cleartextTrafficPermitted="true">
    <domain includeSubdomains="true">localhost</domain>
</domain-config>
```

For production, use HTTPS endpoints.

### iOS
Update `capacitor.config.ts` if needed:
```typescript
{
  "server": {
    "url": "http://your-production-api.com",
    "cleartext": true // only for development/localhost
  }
}
```

## Troubleshooting Connection Issues

### Cannot connect to localhost from mobile device
If running on physical device, use the machine's IP address:
```
REACT_APP_API_URL=http://192.168.1.100:5000/api
```

### Blank white screen after login
1. Check browser console for JavaScript errors
2. Verify API responses in Network tab
3. Check that user data is returned from login endpoint

### 401 Unauthorized errors
1. Token might have expired
2. Check localStorage for authToken
3. Verify backend is validating tokens correctly
4. Check if token is included in Authorization header

### CORS errors
```
Access to XMLHttpRequest at 'http://localhost:5000/api/auth/login' 
has been blocked by CORS policy
```

Solution:
- Ensure backend has `app.use(cors());`
- Check API URL matches backend address
- Restart backend server

## Performance Optimization

### API Caching
Consider adding request caching in future versions:
```typescript
const cacheConfig = {
  '/doctors': 3600, // cache for 1 hour
  '/health-data': 600, // cache for 10 minutes
}
```

### Image Optimization
For profile pictures and documents:
- Use webp format
- Optimize size before upload
- Implement lazy loading

## Security Considerations

### Token Storage
Current implementation uses localStorage which is:
- ✅ Simple for development
- ❌ Vulnerable to XSS attacks
- ⚠️ Not recommended for sensitive data in production

For production, consider:
- Secure HttpOnly cookies
- Session-based authentication
- Token refresh mechanisms

### HTTPS
Always use HTTPS in production:
```
REACT_APP_API_URL=https://api.yourdomain.com
```

### Sensitive Data
Don't store in localStorage:
- ❌ Passwords
- ❌ SSN or ID numbers
- ❌ Medical records (except client-side cache)

## Testing Connection

### Postman Test
1. Start backend: `npm run dev`
2. Test endpoints in Postman:
   ```
   POST http://localhost:5000/api/auth/login
   Body: {"email": "test@example.com", "password": "password"}
   ```

### App Test
1. Start backend
2. Run frontend: `npm start`
3. Try login with test credentials
4. Check Network tab for successful login response

## Next Steps

1. ✅ Backend running and CORS enabled
2. ✅ Frontend configured with correct API URL
3. ✅ Authentication working
4. ✅ Start developing features

For questions or issues, refer to the main README.md or contact the development team.
