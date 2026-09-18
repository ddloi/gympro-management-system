# GymPro — Comprehensive Gym Management System

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-8.x-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Spring_Boot-3.x-6DB33F?style=for-the-badge&logo=springboot&logoColor=white" />
  <img src="https://img.shields.io/badge/MySQL-8.x-4479A1?style=for-the-badge&logo=mysql&logoColor=white" />
  <img src="https://img.shields.io/badge/Android-Kotlin-7F52FF?style=for-the-badge&logo=kotlin&logoColor=white" />
  <img src="https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white" />
  <img src="https://img.shields.io/badge/Deployed-Vercel-000?style=for-the-badge&logo=vercel&logoColor=white" />
</p>

<p align="center">
  A full-stack gym management platform featuring a <strong>Web Admin Dashboard</strong>, <strong>Spring Boot REST API</strong>, <strong>MySQL Database</strong>, and an <strong>Android Mobile App</strong> — designed for multi-role operations: Admin, Receptionist, Personal Trainer, and Member.
</p>

<p align="center">
  <a href="https://gym-pro-web-admin.vercel.app"><strong>🌐 Live Demo (Web Admin)</strong></a>
</p>

---

## System Architecture

```
gym-management-system/
├── web-admin/          # React + TypeScript + Vite (Vercel)
├── backend/            # Spring Boot REST API (Java 17)
├── mobile-app/         # Android App (Kotlin + Jetpack Compose)
└── database/
    ├── schema.sql      # Full database schema
    └── data.sql        # Sample seed data
```

---

## Features

### Web Admin Dashboard
| Module | Features |
|---|---|
| **Dashboard** | Live stats, revenue overview, recent check-ins, system alerts |
| **Member Management** | CRUD, RFID/QR search, membership renewal, lock/unlock |
| **Class Schedule** | Weekly view, book/cancel group classes (Yoga, HIIT, Zumba, Boxing) |
| **Membership Purchase** | Multi-step checkout, payment gateway integration (VNPay, MoMo, ZaloPay) |

### Role-Based Access
- **Admin / Receptionist** — Full management dashboard
- **Member** — Personal dashboard, booking, membership purchase

### Backend API (Spring Boot)
- JWT Authentication & Authorization
- RESTful endpoints for members, classes, orders, check-ins
- MySQL database with Docker Compose

### Mobile App (Android)
- Member-facing app with class booking and QR check-in

---

## Quick Start

### Option 1: Web Admin Only (No Backend Required)

```bash
cd web-admin
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

**Demo Credentials:**
- Admin: `admin / admin123`
- Member: `member1 / admin123`

> If the backend is offline, the app automatically uses mock data for demo purposes.

---

### Option 2: Full Stack with Docker

```bash
# Start database + backend
docker-compose up -d

# Start web admin
cd web-admin && npm install && npm run dev
```

---

### Option 3: Manual Setup

#### 1. Database (MySQL)
```bash
mysql -u root -p
CREATE DATABASE gym_pro;
USE gym_pro;
SOURCE database/schema.sql;
SOURCE database/data.sql;
```

#### 2. Backend (Spring Boot)
```bash
cd backend
./mvnw spring-boot:run
# API runs on http://localhost:8080
```

#### 3. Web Admin (React + Vite)
```bash
cd web-admin
npm install
npm run dev
```

#### 4. Android App
Open `mobile-app/` in Android Studio, sync Gradle, and run on an emulator or device.

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19, TypeScript, Vite 8, React Router |
| **Styling** | Pure CSS with glassmorphism & CSS variables |
| **Icons** | Lucide React |
| **Backend** | Spring Boot 3, Java 17, Spring Security, JWT |
| **Database** | MySQL 8, Hibernate ORM |
| **Mobile** | Android (Kotlin), Jetpack components |
| **DevOps** | Docker, Docker Compose |
| **Deployment** | Vercel (web-admin) |

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/login` | Authenticate and get JWT token |
| GET | `/api/members` | List all members (Admin only) |
| POST | `/api/members` | Create new member |
| PUT | `/api/members/{id}` | Update member details |
| GET | `/api/classes` | Get class schedule |
| POST | `/api/checkin` | Record member check-in |
| GET | `/api/dashboard/stats` | Get dashboard statistics |

---

## Screenshots

> Run locally or visit the [live demo](https://gym-pro-web-admin.vercel.app) to see the full UI.

---

## Author

**DataZenLab**
- GitHub: [@DataZenLab](https://github.com/DataZenLab)

---

## License

This project is licensed under the **MIT License**.
