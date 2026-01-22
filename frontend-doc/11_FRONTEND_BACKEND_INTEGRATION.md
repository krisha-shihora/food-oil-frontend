You are a senior full-stack engineer.

TASK:
Integrate the completed React frontend with the Node.js + MySQL backend APIs.

This integration must follow best practices for:
- API consumption
- Error handling
- Environment configuration
- Production readiness

---

## 1. INTEGRATION RULES (MANDATORY)

- Use Axios for API calls
- No hardcoded URLs
- Use environment variables
- No direct fetch calls inside components
- Centralized API service layer
- Graceful loading & error states

---

## 2. ENVIRONMENT SETUP

Create environment files:

Frontend:
.env
VITE_API_BASE_URL=http://localhost:5000/api

Ensure Vite reads env variables correctly.

---

## 3. API SERVICE LAYER

Create a centralized API handler.

FILES TO CREATE:
src/services/api.js

REQUIREMENTS:
- Axios instance
- Base URL from env
- Timeout configuration
- Global error interceptor

Expose helper methods:
- get()
- post()
- put()
- delete()

---

## 4. API MODULES (SEPARATION OF CONCERNS)

Create API modules for each domain.

FILES:
src/services/
- product.api.js
- blog.api.js
- testimonial.api.js
- inquiry.api.js
- certification.api.js
- auth.api.js

RULES:
- One file per resource
- No UI logic
- Clean function names

---

## 5. FRONTEND → BACKEND MAPPING

### 5.1 PRODUCTS

Backend:
GET /api/products
GET /api/products/:slug

Frontend:
- Products.jsx → fetch all products
- ProductDetails.jsx → fetch by slug

REPLACE:
Static data usage → API data

---

### 5.2 BLOGS

Backend:
GET /api/blogs
GET /api/blogs/:slug

Frontend:
- Blog.jsx
- BlogDetails.jsx

---

### 5.3 TESTIMONIALS

Backend:
GET /api/testimonials

Frontend:
- Home.jsx (testimonials section)

---

### 5.4 CERTIFICATIONS

Backend:
GET /api/certifications

Frontend:
- Quality.jsx

---

### 5.5 BULK ORDER (B2B)

Backend:
POST /api/inquiries/bulk

Frontend:
- BulkOrder.jsx

INTEGRATION:
- Form submit
- Validation
- Success / error UI
- No page reload

---

### 5.6 CONTACT FORM

Backend:
POST /api/inquiries/contact

Frontend:
- Contact.jsx

---

## 6. LOADING & ERROR STATES

MANDATORY UI STATES:
- Loading spinner
- Empty state
- Error message

RULES:
- No blank screens
- User-friendly messages
- Console logging only in dev

---

## 7. AUTH (ADMIN – FUTURE SAFE)

Prepare frontend for admin auth (even if admin UI not built).

FILES:
src/context/AuthContext.jsx

FEATURES:
- Token storage
- Login/logout helpers
- Axios auth header injection

Do NOT build admin UI yet.

---

## 8. SECURITY & SANITIZATION

Frontend must:
- Sanitize user input
- Prevent XSS via controlled rendering
- Handle backend validation errors

---

## 9. PERFORMANCE OPTIMIZATION

- Use useEffect properly
- Avoid unnecessary re-renders
- Cache non-changing data (certifications)
- Lazy load heavy pages

---

## 10. FINAL CHECKLIST (MUST PASS)

- All pages load dynamic data
- No static mock data remains
- API errors handled
- Forms submit successfully
- Mobile & desktop tested
- Console has no critical errors

---

## 11. PRODUCTION CONFIGURATION

Prepare frontend for production:

- Update API base URL
- Enable build optimization
- Disable dev logs
- Verify CORS settings

---

## 12. POST-INTEGRATION FLOW

Final execution order:
Frontend UI → API Integration → QA → Deployment

This completes the full-stack oil business website.
