# 🏋️ GymPro — Enterprise Full-Stack Gym Management Platform

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/TypeScript-6.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Spring_Boot-4.1.0-6DB33F?style=for-the-badge&logo=springboot&logoColor=white" />
  <img src="https://img.shields.io/badge/MySQL-8.0-4479A1?style=for-the-badge&logo=mysql&logoColor=white" />
  <img src="https://img.shields.io/badge/Android-Kotlin-7F52FF?style=for-the-badge&logo=kotlin&logoColor=white" />
  <img src="https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white" />
  <img src="https://img.shields.io/badge/Developer-ddloi-58A6FF?style=for-the-badge&logo=github&logoColor=white" />
</p>

<p align="center">
  A multi-role fitness &amp; gym management platform featuring a <strong>React 19 Web Admin</strong>, <strong>Spring Boot REST API (Kotlin)</strong>, <strong>MySQL Database</strong>, and a native <strong>Android Mobile App</strong> prototype, engineered by <strong>Đặng Đại Lợi (<a href="https://github.com/ddloi">@ddloi</a>)</strong>.
</p>

<p align="center">
  <a href="https://gym-pro-web-admin.vercel.app"><strong>🌐 Live Production Demo (Web Admin)</strong></a>
</p>

---

## 📸 Application Showcase

<p align="center">
  <img src="assets/dashboard_demo.png" alt="GymPro Dashboard Overview" width="95%" />
  <br/>
  <em>Overview Dashboard: Financial metrics, member check-in queue, alerts, and member/class management views.</em>
</p>

---

## 🏗️ System Architecture

```text
gym-management-system/
├── web-admin/          # React 19 + TypeScript + Vite (custom CSS, Vercel config)
│   └── .env.example    # Environment template (VITE_API_URL)
├── backend/            # Spring Boot 4.1.0 + Kotlin 2.3.21 (Java 17 toolchain, Gradle)
├── mobile-app/         # Android Kotlin + Jetpack Compose UI prototype
└── database/
    ├── docker-compose.yml # MySQL 8.0 container setup
    ├── schema.sql         # Relational database schema
    └── data.sql           # Sample seed data
```

---

## 🌟 Functional Modules & Implementation Status

### 1. Web Admin & Member Portal (`web-admin/`)
| Module | Current Capabilities |
| :--- | :--- |
| **Authentication** | Calls `POST /api/auth/login` via `VITE_API_URL`, persists session in `localStorage`, restores Axios bearer header, and falls back to offline Demo Mode when backend is unreachable |
| **Role Dashboards** | Member view calls `GET /api/membership/info` (with loading/error/retry and demo fallback); Admin view displays operational KPIs, alerts, and recent check-ins |
| **Member Management** | Search, status filters (`ACTIVE`, `EXPIRED`, `FROZEN`, `LOCKED`), pagination (5/10/20 rows), profile modal, 30-day renewal, lock/unlock, and validated add-member form |
| **Class Schedule** | Weekly day tabs, class-type filters, live capacity progress bars, booking/cancellation modal |
| **Purchase Membership** | 3-step checkout flow with plan comparison, payment method selector (sandbox validation), and confirmation screen |

### 2. Spring Boot Backend API (`backend/`)
- **Security:** Stateless Spring Security + JWT (`JwtUtils`, `JwtAuthenticationFilter`) and BCrypt password encoder.
- **Implemented Endpoints:** `POST /api/auth/login`, `POST /api/auth/register`, `GET /api/membership/info`, plus Swagger UI (`/swagger-ui.html`).
- **Persistence:** Spring Data JPA entities for `Branch`, `Role`, `User`, `Package`, `Membership`, `Card`, `CheckIn`.

### 3. Database (`database/`)
- MySQL 8.0 schema covering branches, RBAC (`roles`, `permissions`), users, packages, memberships, RFID cards, check-ins, classes, PT sessions, lockers, inventory, orders, payments, tickets, reviews, surveys, maintenance, and commissions.

### 4. Native Android Mobile App (`mobile-app/`)
- Jetpack Compose UI prototype (`MainActivity.kt`) with dark theme, membership card, and QR/class/PT action buttons (Retrofit declared in `app/build.gradle.kts`, awaiting API wiring and Android resource/project files).

---

## 🚀 Running Each Component

### 1. Web Admin (`web-admin/`)

```bash
cd web-admin
cp .env.example .env.local   # Optional: customize VITE_API_URL (default: http://localhost:8080)
npm ci
npm run dev
```

Open **[http://localhost:5173](http://localhost:5173)** in your browser.

**Build & Quality Checks:**
```bash
cd web-admin
npm run lint          # Oxlint
npx tsc -b --noEmit   # TypeScript type-check
npm run build         # Production build (outputs to web-admin/dist)
npm run preview       # Preview built bundle locally
```

**Demo Accounts (Web Admin Offline Demo Mode):**
- **Admin:** `admin` / `admin123`
- **Member:** `member1` / `admin123`

> **Note on `database/data.sql` accounts:** `data.sql` seeds `admin`, `reception`, `pt1`, and `member1`, but its `password` column currently contains the placeholder string `'$2a$10$7Q9Q'` instead of a full 60-character BCrypt hash. Register a new account via `POST /api/auth/register` or update the password hashes in MySQL before authenticating against the live Spring Boot backend.

---

### 2. MySQL Database (`database/`)

```bash
cd database
docker compose up -d
```

This starts `mysql:8.0` (`gym_mysql`) on port `3306`, creates database `gym_db`, and automatically imports `schema.sql` and `data.sql` on first initialization.

---

### 3. Spring Boot Backend (`backend/`)

Requires **Java 17** and a running **MySQL** instance (`gym_db` on `localhost:3306`).

```bash
cd backend
# Linux / macOS
./gradlew test
./gradlew bootRun

# Windows PowerShell
.\gradlew.bat test
.\gradlew.bat bootRun
```

**Backend Configuration (`backend/src/main/resources/application.yml`):**
| Key | Default in `application.yml` | Notes |
| :--- | :--- | :--- |
| `server.port` | `8080` | HTTP port |
| `spring.datasource.url` | `jdbc:mysql://localhost:3306/gym_db?...` | MySQL connection string |
| `spring.datasource.username` | `root` | Override via env/profile in production |
| `spring.datasource.password` | `root` | Override via env/profile in production |
| `jwt.secret` | *(sample hex string)* | Must be moved to an environment variable before production |
| `jwt.expiration` | `86400000` | Access token TTL in ms (1 day) |
| `jwt.refresh-expiration` | `604800000` | Refresh token TTL config in ms (7 days; endpoint not yet implemented) |

---

### 4. Android Mobile App (`mobile-app/`)

`mobile-app/` currently contains Gradle module scripts (`build.gradle.kts`, `app/build.gradle.kts`), `AndroidManifest.xml`, and `MainActivity.kt`, without a Gradle wrapper (`gradlew`), `settings.gradle.kts`, or `app/src/main/res/` resources. Open and complete project configuration in Android Studio with Android SDK 34 before running `./gradlew assembleDebug`.

---

## 🔍 Environment & Verification Notes

- **Verified locally:** `web-admin/` (`npm ci`, `npm run lint`, `npx tsc -b --noEmit`, `npm run build`, and `npm run preview`).
- **Static audit only (not built/executed locally):** `backend/`, `database/`, and `mobile-app/` were audited statically without source modifications because Docker daemon, Java 17, Gradle runtime, MySQL, and Android SDK were not available in the local verification environment.

---

## 👨‍💻 Author & Contact

- **Developer:** Đặng Đại Lợi
- **GitHub:** [@ddloi](https://github.com/ddloi)
- **Email:** [dangdailoi732006@gmail.com](mailto:dangdailoi732006@gmail.com)
- **LinkedIn:** [ddloi](https://www.linkedin.com/in/ddloi)
- **Institution:** HUFLIT (Ho Chi Minh City University of Foreign Languages & Information Technology)
