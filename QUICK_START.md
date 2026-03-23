# HealthHub Mobile Quick Start

Get your HealthHub mobile app up and running in minutes!

## 🚀 Quick Start (5 minutes)

### Step 1: Install Dependencies
```bash
cd frontend
npm install
```

### Step 2: Configure Backend URL
```bash
# Copy example env file
cp .env.example .env

# Edit .env and set your backend URL
# Default for local development is already set:
# REACT_APP_API_URL=http://localhost:5000/api
```

### Step 3: Start Backend
```bash
cd backend
npm install  # if not already done
npm run dev
```

Backend will run on `http://localhost:5000`

### Step 4: Start Frontend
```bash
cd frontend
npm start
```

Frontend will open at `http://localhost:3000`

### Step 5: Test Login
1. Navigate to http://localhost:3000
2. You'll be redirected to /login
3. Register a new account or use test credentials
4. After login, you'll see the dashboard

## 📱 Testing Different User Roles

### Patient Account
- Register as Patient
- Can schedule appointments
- Can view health data
- Can chat with doctors

### Doctor Account
- Register as Doctor
- Can view patient appointments
- Can view medical records
- Can send messages to patients

### Admin Features
(Admin accounts created via backend seed script)
```bash
cd backend
npm run seed:admin
```

## 🛠️ Development Tips

### Hot Reload
Changes to code automatically reflect in browser:
- Edit `.tsx` file → saves → browser updates

### View API Requests
1. Open Chrome DevTools (F12)
2. Go to Network tab
3. Filter by XHR to see API requests
4. Check response to debug data

### Common Issues

**Port 3000 in use?**
```bash
npm start -- --port 3001
```

**Cannot connect to localhost from mobile?**
Use your computer's IP address:
```
REACT_APP_API_URL=http://192.168.1.100:5000/api
```

**Blank screen after login?**
Check browser console (F12) for JavaScript errors

## 📦 Project Structure

```
frontend/
├── src/
│   ├── pages/          - Page components
│   ├── services/       - API communication
│   ├── context/        - State management
│   ├── types/          - TypeScript definitions
│   ├── styles/         - CSS files
│   ├── routes/         - Route configuration
│   ├── App.tsx         - Main app component
│   └── index.tsx       - Entry point
├── package.json        - Dependencies
├── .env                - Environment config
└── README.md           - Full documentation
```

## 🔑 Key Features Implemented

- ✅ User Authentication (Login/Register)
- ✅ Role-based Access Control
- ✅ Dashboard with role-specific views
- ✅ Appointment Scheduling
- ✅ Health Data Tracking
- ✅ Chat System
- ✅ API Integration with JWT
- ✅ Ionic React UI Components

## 📝 Available Scripts

```bash
npm start          # Start development server
npm run build      # Create production build
npm test           # Run tests
npm run eject      # Eject from create-react-app (not recommended)
```

## 🔗 Important Files to Know

| File | Purpose |
|------|---------|
| `src/services/api.ts` | Base API client configuration |
| `src/context/AuthContext.tsx` | Authentication state management |
| `src/App.tsx` | Main app component with routing |
| `src/routes/AppRoutes.tsx` | All route definitions |
| `.env` | Environment variables |

## 🎨 Theming

Colors defined in `src/styles/variables.css`:
- Primary: `#667eea`
- Secondary: `#764ba2`
- Success: `#28a745`
- Danger: `#dc3545`

## 📚 Next Steps

1. **Explore the code**: Start with `src/App.tsx`
2. **Check existing pages**: Look in `src/pages/` for examples
3. **Understand services**: Review `src/services/` for API patterns
4. **Test features**: Create an account and explore the app
5. **Build your features**: Follow the existing patterns

## 🚢 Deployment

### Web Deployment
```bash
npm run build
# Deploy the 'build' folder to your hosting
```

### Mobile Deployment
See `MOBILE_SETUP_GUIDE.md` for Android/iOS build instructions

## 💡 Example: Creating a New API Service

```typescript
// src/services/example.service.ts
import api from './api';

class ExampleService {
  async getExamples() {
    return api.get('/examples');
  }
  
  async createExample(data: any) {
    return api.post('/examples', data);
  }
}

export default new ExampleService();
```

## 💬 Need Help?

1. Check `README.md` for detailed documentation
2. Review `MOBILE_SETUP_GUIDE.md` for backend connection
3. Check browser console for error messages
4. Verify backend is running on `http://localhost:5000`

## 🎯 Success Checklist

- [ ] Frontend installed and running
- [ ] Backend running on port 5000
- [ ] Login page visible
- [ ] Can create account
- [ ] Can login with account
- [ ] Dashboard loads
- [ ] Can see API calls in Network tab

Happy coding! 🎉
