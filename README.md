# Contract Management Platform

## Overview

This project is an end-to-end **Contract Management Platform** that demonstrates full-stack system design, backend rule enforcement, and frontend–backend integration.

The platform allows users to:

* Create reusable contract templates (**Blueprints**)
* Generate real contracts from those templates
* Manage contracts through a strictly enforced lifecycle
* Prevent illegal edits and invalid state transitions

The focus of this project is **correctness, clarity, and rule enforcement**, not visual polish.

---

## Tech Stack

### Backend

* **Node.js + Express (TypeScript)**
* **MongoDB** with **Mongoose**
* RESTful APIs

### Frontend

* **React.js + TypeScript**
* Vite for development

### Why this stack?

* Clear separation of concerns between frontend and backend
* Strong typing for reliability
* Explicit backend lifecycle enforcement
* Simple, interview-safe architecture

---

## Architecture Overview

```
Frontend (React + TS)
        ↓ REST APIs
Backend (Express + TS)
        ↓ Mongoose
MongoDB
```

* Frontend is responsible only for UI and user interaction
* Backend is the single source of truth for business rules
* Database stores state but does not enforce workflow logic

---

## Database Design

### Database Choice

The application uses **MongoDB (NoSQL)** as the primary database.

MongoDB was chosen because the domain model contains naturally nested data structures (Blueprint fields and Contract fields). These structures align well with document-oriented storage and allow the system to represent real-world ownership boundaries cleanly.

Schema validation is enforced using **Mongoose**, ensuring data consistency while retaining flexibility.

---

## Core Collections

The system uses two primary collections:

* **Blueprints** – reusable contract templates
* **Contracts** – instantiated agreements created from blueprints

Each collection represents a distinct domain entity with clear responsibility boundaries.

---

## Blueprint Schema

A **Blueprint** represents a reusable contract template. It defines structure only and never stores user-entered values.

### Blueprint Document Structure

```json
{
  "_id": "ObjectId",
  "name": "Job Offer Template",
  "fields": [
    {
      "type": "text",
      "label": "Employee Name",
      "position": { "x": 10, "y": 20 }
    },
    {
      "type": "date",
      "label": "Joining Date",
      "position": { "x": 10, "y": 40 }
    }
  ],
  "createdAt": "ISODate",
  "updatedAt": "ISODate"
}
```

### Design Decisions

* Blueprint fields are embedded because they do not exist independently of a blueprint
* Field types are strictly limited to `text`, `date`, `signature`, and `checkbox`
* No values are stored in blueprints, ensuring templates remain reusable and stateless

---

## Contract Schema

A **Contract** is a concrete instance created from a blueprint. It stores user-entered values and follows a strict lifecycle.

### Contract Document Structure

```json
{
  "_id": "ObjectId",
  "name": "Offer to Rahul",
  "blueprintId": "ObjectId",
  "status": "CREATED",
  "fields": [
    {
      "type": "text",
      "label": "Employee Name",
      "position": { "x": 10, "y": 20 },
      "value": "Rahul"
    },
    {
      "type": "date",
      "label": "Joining Date",
      "position": { "x": 10, "y": 40 },
      "value": "2026-02-01"
    }
  ],
  "createdAt": "ISODate",
  "updatedAt": "ISODate"
}
```

### Design Decisions

* Contract fields are **copied from the blueprint at creation time**, not referenced dynamically
* This guarantees historical accuracy and prevents blueprint changes from affecting existing contracts
* Contract fields are embedded because they are tightly coupled to the contract lifecycle
* The `status` field represents the contract’s lifecycle state

---

## Contract Lifecycle

Each contract follows a strictly enforced lifecycle:

```
CREATED → APPROVED → SENT → SIGNED → LOCKED
```

Additional terminal state:

```
REVOKED
```

### Lifecycle Rules

* Invalid transitions are rejected by the backend
* Locked contracts are immutable
* Revoked contracts cannot move forward

Lifecycle logic is enforced at the **backend service layer**, not in the database or frontend.

---

## API Design Summary

### Blueprint APIs

* `POST /api/blueprints` – Create a blueprint
* `GET /api/blueprints` – List all blueprints

### Contract APIs

* `POST /api/contracts` – Create contract from blueprint
* `GET /api/contracts` – List contracts
* `PATCH /api/contracts/:id/fields` – Update contract fields (only in CREATED state)
* `POST /api/contracts/:id/transition` – Move contract through lifecycle
* `POST /api/contracts/:id/revoke` – Revoke contract (only in allowed states)

All lifecycle validation is enforced on the backend.

---

## Frontend Responsibilities

The frontend:

* Consumes backend APIs
* Displays current contract status
* Shows only allowed lifecycle actions
* Never enforces business rules on its own

Backend responses are treated as the source of truth.

---

## Assumptions and Trade-offs

* Authentication is mocked / omitted as it is optional
* Blueprint updates after contract creation do not affect existing contracts
* UI prioritizes clarity and correctness over visual polish

---

## Setup Instructions

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## Conclusion

This project demonstrates:

* Strong backend lifecycle enforcement
* Clean separation of concerns
* Correct modeling of templates vs instances
* A scalable and auditable contract workflow system

The system is designed to prevent illegal states and ensure data integrity at all times.
