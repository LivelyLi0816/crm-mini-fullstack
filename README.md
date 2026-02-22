# CRM Mini Full-Stack

A full-stack CRM demo built with React, Express, Prisma ORM, and PostgreSQL.

This project demonstrates RESTful API design, relational database modeling, and full CRUD operations in a modern web stack.

---

## Tech Stack

Frontend:
- React (Vite)
- Axios
- CSS

Backend:
- Node.js
- Express
- Prisma ORM
- PostgreSQL

---

## Features

- Create client
- View client list
- RESTful API architecture
- Relational data modeling (Client ↔ Transactions)
- Prisma migration workflow

---

## Project Structure

crm-mini-fullstack/
├── client/  (React frontend)
└── server/  (Express + Prisma backend)

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/LivelyLi0816/crm-mini-fullstack.git
cd crm-mini-fullstack
```

### 2. Setup Backend

```bash
cd server
npm install
npx prisma migrate dev
node server.js
```

### 3. Setup Frontend

```bash
cd client
npm install
npm run dev
```

---

## Future Improvements

- Authentication (JWT)
- Role-based access control
- Deployment (Render / Railway)
- Docker support
- Pagination & filtering

---

## Links

- Live Demo (Frontend): http://localhost:5173/
- API Base URL (Backend): http://localhost:4000/clients

---

## Author

LivelyLi0816
