# 🚀 Angular Pro Starter

> **Angular Pro Starter** is a production-ready Angular application starter designed with modern best practices: standalone architecture, authentication, role-based access, testing, and Dockerized deployment with NGINX.

This project is ideal as:
- a **portfolio project**
- a **real-world Angular starter**
- a base for **enterprise or SaaS applications**

---

## 🚀 Quick Start

### Run locally
```bash
npm install
ng serve
```

### Run with Docker
```bash
docker compose up --build
```

---

## ✨ Features

### 🔐 Authentication & Security
- Login & Register pages
- Password strength indicator
- Show / hide password
- Mock authentication mode (no backend required)
- AuthGuard & AdminGuard
- Role-based access (USER / ADMIN)

### 🧭 Application Structure
- Angular **standalone components** (Angular 17+)
- Clean folder architecture
- Shared components (Navbar)
- Dashboard & Admin panel
- Ready for backend integration

### 🧪 Testing
- Unit tests for:
  - AuthService
  - Guards
  - Login flow
- Router testing with modern `provideRouter`
- Stable and meaningful tests (no legacy hacks)

### 🐳 Production & Deployment
- Angular production build
- **Docker multi-stage build**
- **NGINX** configured for SPA routing
- SSR / prerender compatible build
- One command to run in production

---

## 🛠️ Tech Stack

- **Angular** 17+ (standalone)
- **TypeScript**
- **RxJS**
- **SCSS**
- **Docker**
- **NGINX**
- **Karma / Jasmine**

---

## 📁 Project Structure

```text
src/
├── app/
│   ├── core/          # Auth, guards, services
│   ├── features/      # auth, dashboard, admin
│   ├── shared/        # shared components (navbar)
│   └── app.routes.ts
├── environments/
Dockerfile
docker-compose.yml
nginx.conf
```

---

## 🔧 Local Development

```bash
npm install
ng serve
```

Application available at:
```
http://localhost:4200
```

---

## 🧪 Run Tests

```bash
ng test
```

Specific test:
```bash
ng test --include=src/app/core/auth/auth.service.spec.ts
```

With coverage:
```bash
ng test --code-coverage
```

---

## 🐳 Docker Production

```bash
docker compose up --build
```

Application available at:
```
http://localhost:8080
```

---

## 🔌 Backend Integration

This project works **out of the box without a backend** thanks to a mock authentication mode.

### Mock authentication (default)
```ts
mockAuth: true
```

Mock auth is useful for frontend-only development and testing protected routes without requiring a backend.

### Connect a real backend
1. Set `mockAuth` to `false`
2. Configure `apiUrl` in `environment.ts`
3. Implement endpoints:
   - `POST /auth/login`
   - `POST /auth/register`

---

## 🎯 Project Focus

This project focuses on:
- Clean and scalable frontend architecture
- Testability and maintainability
- Production-ready deployment practices
- Real-world Angular patterns rather than tutorial shortcuts

---

## 🖼️ Screenshots

> Coming soon

---

## 👤 Author

**Malika Choubri**  
Frontend / Full-Stack Developer  
Angular • React • Docker • NGINX

---

## 📄 License

MIT — free to use, modify, and extend.
