You are a senior frontend security engineer.

TASK:
Integrate admin authentication with existing backend auth APIs.

FEATURES:
- Admin login page
- JWT-based authentication
- Token storage (localStorage)
- Protected routes
- Logout support

FILES:
src/admin/pages/Login.jsx
src/context/AuthContext.jsx
src/admin/routes/AdminRoutes.jsx

RULES:
- Redirect unauthenticated users to /admin/login
- Auto-logout on token expiry
- Use Axios interceptor
