# 🏋️ GymPro — Enterprise Full-Stack Gym Management Platform

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Spring_Boot-3.x-6DB33F?style=for-the-badge&logo=springboot&logoColor=white" />
  <img src="https://img.shields.io/badge/MySQL-8.x-4479A1?style=for-the-badge&logo=mysql&logoColor=white" />
  <img src="https://img.shields.io/badge/Android-Kotlin-7F52FF?style=for-the-badge&logo=kotlin&logoColor=white" />
  <img src="https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white" />
  <img src="https://img.shields.io/badge/Developer-ddloi-58A6FF?style=for-the-badge&logo=github&logoColor=white" />
</p>

<p align="center">
  A production-grade, multi-role fitness & gym management system featuring a <strong>React 19 Web Admin</strong>, <strong>Spring Boot REST API</strong>, <strong>MySQL Database</strong>, and a native <strong>Android Mobile App</strong>, engineered by <strong>Đặng Đại Lợi (<a href="https://github.com/ddloi">@ddloi</a>)</strong>.
</p>

<p align="center">
  <a href="https://gym-pro-web-admin.vercel.app"><strong>🌐 Live Production Demo (Web Admin)</strong></a>
</p>

---

## 📸 Application Showcase

<p align="center">
  <img src="assets/dashboard_demo.png" alt="GymPro Dashboard Overview" width="95%" />
  <br/>
  <em>Overview Dashboard: Real-time financial metrics, member check-in queue, revenue balance charts, and KPI telemetry.</em>
</p>

---

## 🏗️ System Architecture

```text
gympro-management-system/
├── web-admin/          # React 19 + TypeScript + Vite + Tailwind CSS (Vercel)
├── backend/            # Spring Boot 3 RESTful API (Java 17 / Kotlin)
├── mobile-app/         # Native Android App (Kotlin + Jetpack Compose)
└── database/
    ├── schema.sql      # 3NF relational database schema & indexes
    └── data.sql        # Realistic sample seed data for testing
```

---

## 🌟 Key Functional Modules

### 1. Web Admin & Receptionist Dashboard
| Module | Features & Capabilities |
| :--- | :--- |
| **KPI Analytics** | Real-time income, expense tracking, net profit margin, and active membership counters |
| **Member Management** | Fast member search via RFID/QR code, membership renewal, check-in logs, account lock/unlock |
| **Class Scheduling** | Interactive weekly schedule management, booking capacity limits (Yoga, HIIT, Boxing) |
| **Payment Gateway** | Multi-step checkout with simulated QR payments (VNPay, MoMo, ZaloPay) |

### 2. Spring Boot Backend API
- **Authentication:** Stateless JWT Token with Role-Based Access Control (Admin, Receptionist, Trainer, Member).
- **ORM & Persistence:** Spring Data JPA with Hibernate, connection pooling, and transactional integrity.
- **Dockerized Environment:** 1-Command startup via `docker-compose.yml`.

### 3. Native Android Mobile App
- Member self-service mobile client with personal QR check-in, class booking, and subscription renewal alerts.

---

## 🚀 Quick Start Guide

### 1. Web Admin Only (Mock Mode - Instant Launch)

```bash
git clone https://github.com/ddloi/gympro-management-system.git
cd gympro-management-system/web-admin
npm install
npm run dev
```
Open **[http://localhost:5173](http://localhost:5173)** in your browser.

**Demo Accounts:**
- **Admin:** `admin` / `admin123`
- **Member:** `member1` / `admin123`

---

### 2. Full Stack Deployment with Docker

```bash
# Launch MySQL and Spring Boot backend
docker-compose up -d

# Start Web Admin interface
cd web-admin && npm install && npm run dev
```

---

## 👨‍💻 Author & Contact

- **Developer:** Đặng Đại Lợi
- **GitHub:** [@ddloi](https://github.com/ddloi)
- **Email:** [dangdailoi732006@gmail.com](mailto:dangdailoi732006@gmail.com)
- **LinkedIn:** [ddloi](https://www.linkedin.com/in/ddloi)
- **Institution:** HUFLIT (Ho Chi Minh City University of Foreign Languages & Information Technology)
