# HealthHub Mobile Architecture

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     MOBILE APP LAYER                         │
│                  (Ionic React Frontend)                      │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │ LoginPage    │  │ DashboardPage│  │ AppointmentPage     │
│  │ RegisterPage │  │ HealthPage   │  │ ChatPage    │       │
│  └──────────────┘  └──────────────┘  └──────────────┘       │
│         │                  │                │                │
│         └──────────────────┼────────────────┘                │
│                            ▼                                 │
│                   ┌──────────────────┐                       │
│                   │  AuthContext     │                       │
│                   │ (State Mgmt)     │                       │
│                   └────────┬─────────┘                       │
│                            │                                 │
└────────────────────────────┼─────────────────────────────────┘
                             │
┌────────────────────────────┼─────────────────────────────────┐
│              SERVICE LAYER (API Communication)               │
├────────────────────────────┼─────────────────────────────────┤
│                            │                                  │
│  ┌─────────────────────────▼────────────────────────────┐   │
│  │           API Client (api.ts)                         │   │
│  │  ┌────────────────────────────────────────────────┐  │   │
│  │  │ Axios Instance with Interceptors               │  │   │
│  │  │ • Request: Add JWT Token                        │  │   │
│  │  │ • Response: Handle Errors                       │  │   │
│  │  │ • 401: Redirect to Login                        │  │   │
│  │  └────────────────────────────────────────────────┘  │   │
│  └──────────────────────┬──────────────────────────────┘   │
│                         │                                    │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐        │
│  │AuthService   │ │AppointmentSvc│ │HealthDataSvc│        │
│  │             │ │              │ │             │        │
│  │• login()    │ │• get()       │ │• get()      │        │
│  │• register() │ │• create()    │ │• create()   │        │
│  │• logout()   │ │• update()    │ │• update()   │        │
│  └──────────────┘ └──────────────┘ └──────────────┘        │
│                                                             │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐        │
│  │ ChatService  │ │UserService   │ │PatientService│       │
│  │             │ │              │ │             │        │
│  │• getSessions│ │• getProfile()│ │• getMedicalRec│       │
│  │• sendMsg()  │ │• search()    │ │• getPrescript │       │
│  └──────────────┘ └──────────────┘ └──────────────┘        │
│                                                              │
└──────────────────────────────┬──────────────────────────────┘
                               │
                    HTTP/HTTPS (REST API)
                    JWT in Authorization Header
                               │
┌──────────────────────────────┼──────────────────────────────┐
│                     BACKEND API LAYER                       │
│                    (Express.js Server)                      │
├──────────────────────────────┼──────────────────────────────┤
│                              ▼                               │
│                    ┌──────────────────┐                      │
│                    │   Routes Layer   │                      │
│                    │ /api/auth        │                      │
│                    │ /api/appointments│                      │
│                    │ /api/health-data │                      │
│                    │ /api/chat        │                      │
│                    │ /api/users       │                      │
│                    └────────┬─────────┘                      │
│                             │                                │
│                    ┌────────▼────────┐                      │
│                    │  Controllers    │                      │
│                    │ (Business Logic)│                      │
│                    └────────┬────────┘                      │
│                             │                                │
│                    ┌────────▼────────┐                      │
│                    │   Services      │                      │
│                    │ (Domain Logic)  │                      │
│                    └────────┬────────┘                      │
│                             │                                │
│                    ┌────────▼────────┐                      │
│                    │ Middleware      │                      │
│                    │• verifyToken    │                      │
│                    │• authorizeRole  │                      │
│                    │• errorHandler   │                      │
│                    └────────┬────────┘                      │
│                             │                                │
└─────────────────────────────┼───────────────────────────────┘
                              │
┌─────────────────────────────┼───────────────────────────────┐
│                   DATABASE LAYER                            │
│                 (Prisma ORM + SQL Server)                  │
├─────────────────────────────┼───────────────────────────────┤
│                              ▼                               │
│           ┌──────────────────────────────┐                 │
│           │   Prisma Client              │                 │
│           │  (Database Abstraction)      │                 │
│           └──────────────────────────────┘                 │
│                      │                                      │
│           ┌──────────▼──────────┐                          │
│           │   SQL Server        │                          │
│           │   Database          │                          │
│           └─────────────────────┘                          │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Data Flow Example: User Login

```
1. User enters email/password
   ↓
2. LoginPage → AuthContext.login()
   ↓
3. AuthContext → AuthService.login()
   ↓
4. AuthService → API Client (api.ts)
   ↓
5. API Client → HTTP POST /auth/login
   ↓
6. Backend validates credentials
   ↓
7. Backend generates JWT token
   ↓
8. Backend returns {token, user}
   ↓
9. API Client stores token in localStorage
   ↓
10. AuthContext updates user state
    ↓
11. App redirects to /dashboard
    ↓
12. DashboardPage loads with user data
```

## Authentication Flow

```
START
  │
  ├─→ User Not Logged In?
  │     ├─→ Show LoginPage
  │     ├─→ User enters email/password
  │     └─→ Click "Sign In"
  │         │
  │         └─→ POST /auth/login
  │             │
  │             ├─→ Success: Get JWT token
  │             │   └─→ Store in localStorage
  │             │       └─→ Set user in Context
  │             │           └─→ Redirect to /dashboard
  │             │
  │             └─→ Error: Show error message
  │                 └─→ Stay on login page
  │
  └─→ User Logged In?
      ├─→ JWT token in localStorage?
      │   ├─→ Yes: Continue to dashboard
      │   └─→ No: Redirect to login
      │
      └─→ Token still valid?
          ├─→ Yes: Make API requests with token
          │   └─→ API adds token to Authorization header
          │       └─→ Backend validates token
          │
          └─→ No (401 Error):
              ├─→ Remove token from localStorage
              ├─→ Clear user state
              └─→ Redirect to login
```

## Request/Response Cycle

```
Frontend Component
    │
    ├─ Service.getAppointments(userId)
    │   │
    │   └─ api.get('/appointments?userId=123')
    │       │
    │       ├─ REQUEST INTERCEPTOR
    │       │  ├─ Get token from localStorage
    │       │  └─ Add to headers: 
    │       │     "Authorization": "Bearer eyJhb..."
    │       │
    │       └─ HTTP GET http://localhost:5000/api/appointments?userId=123
    │           ├─ Headers: {Authorization: "Bearer..."}
    │           │
    │           └─ Backend receives request
    │               ├─ verifyToken middleware
    │               │  └─ Decode JWT, validate
    │               │     ├─ Valid: Continue
    │               │     └─ Invalid: 401 Unauthorized
    │               │
    │               ├─ appointmentController.getAppointments()
    │               │  └─ Query database via Prisma
    │               │     └─ Return appointments array
    │               │
    │               └─ Response: {success: true, data: [...]}
    │
    │       └─ RESPONSE INTERCEPTOR
    │          ├─ Check status code
    │          ├─ If 401: Logout and redirect
    │          └─ If 2xx: Return response.data
    │
    ├─ setAppointments(data)
    │
    └─ Component re-renders with new appointments
```

## Component State Management

```
App Component
│
├─ AuthProvider (Context)
│  │
│  ├─ State:
│  │  ├─ user: User | null
│  │  ├─ token: string | null
│  │  ├─ isLoading: boolean
│  │  └─ isAuthenticated: boolean
│  │
│  ├─ Methods:
│  │  ├─ login(email, password)
│  │  ├─ register(data)
│  │  ├─ logout()
│  │  └─ setUser(user)
│  │
│  └─ Children (via useAuth hook):
│     │
│     ├─ LoginPage
│     │  ├─ Uses: useAuth().login()
│     │  └─ Local: email, password, loading, error
│     │
│     ├─ DashboardPage
│     │  ├─ Uses: useAuth().user
│     │  └─ Local: appointments, healthData, segment
│     │
│     └─ ProtectedRoute
│        └─ Uses: useAuth().isAuthenticated
```

## API Endpoint Organization

```
Base URL: http://localhost:5000/api

Public Endpoints (No Auth Required):
├─ POST   /auth/login
├─ POST   /auth/register
└─ GET    /appointments/queue-status

Protected Endpoints (JWT Required):
├─ APPOINTMENTS
│  ├─ GET    /appointments
│  ├─ GET    /appointments/:id
│  ├─ POST   /appointments
│  ├─ PUT    /appointments/:id
│  └─ DELETE /appointments/:id
│
├─ HEALTH DATA
│  ├─ GET    /health-data
│  ├─ GET    /health-data/:id
│  ├─ POST   /health-data
│  ├─ PUT    /health-data/:id
│  └─ DELETE /health-data/:id
│
├─ CHAT
│  ├─ GET    /chat/sessions
│  ├─ POST   /chat/sessions
│  ├─ GET    /chat/sessions/:id
│  ├─ GET    /chat/sessions/:id/messages
│  └─ POST   /chat/messages
│
├─ USERS
│  ├─ GET    /doctors
│  ├─ GET    /doctors/:id
│  ├─ GET    /patients
│  ├─ GET    /patients/:id
│  ├─ GET    /users/:id/profile
│  └─ PUT    /users/:id/profile
│
└─ MORE ENDPOINTS...
    ├─ /medical-records
    ├─ /prescriptions
    ├─ /feedbacks
    ├─ /payments
    └─ etc.
```

## TypeScript Type Flow

```
Backend Response
    ↓
API Client returns as Promise<T>
    ↓
Service method returns typed data
    ↓
Component receives fully typed data
    ↓
Full IDE autocomplete and type checking!

Example:
const appointments: Appointment[] = 
  await appointmentService.getAppointments(123);
// ✅ Full type safety, error checking, autocomplete
// ✅ Can't accidentally access wrong properties
// ✅ Can't pass wrong argument types
```

## Performance Considerations

```
Current Implementation:
├─ Synchronous API calls (Promise-based)
├─ Real-time token refresh
├─ Interceptor-based error handling
└─ localStorage for persistence

Future Optimizations:
├─ Request caching layer
├─ Pagination for large datasets
├─ Lazy loading for images
├─ Offline-first with sync
└─ Service Worker for PWA
```

## Security Layers

```
Request Security:
├─ HTTPS in production
├─ JWT token validation
├─ Role-based access control
├─ CORS configuration
└─ Input validation

Response Security:
├─ Sanitize sensitive data
├─ Error message obfuscation
├─ Rate limiting (backend)
└─ Session timeout

Client-side:
├─ Token stored (localStorage)
├─ No sensitive data in state
├─ XSS protection via React
└─ CSRF token handling
```

---

This architecture provides:
- ✅ Clean separation of concerns
- ✅ Type safety throughout
- ✅ Scalable service layer
- ✅ Secure authentication
- ✅ Easy to extend and maintain
