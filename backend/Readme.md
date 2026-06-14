# BillFlow Backend API

A lightweight and durable Node.js + Express backend service for BillFlow, an Invoice Management and Analysis application built using SQLite for local-first persistent storage.

## 📋 Table of Contents

* Overview
* Features
* Technology Stack
* Prerequisites
* Installation
* Environment Configuration
* Running the Application
* Project Structure
* Database Design
* API Documentation
* Business Logic
* Error Handling
* Testing Status
* Logging
* Future Improvements

---

# 🎯 Overview

BillFlow Backend provides REST APIs for managing:

* Customers
* Items
* Customer Specific Rates
* Invoices
* Invoice PDF Downloads
* Local SQLite Storage

The application is designed as a single-user local-first business application focused on simplicity, speed, durability, and maintainability.

---

# ✨ Features

* SQLite persistent local database
* WAL mode enabled
* ACID compliant invoice transactions
* Customer CRUD
* Item CRUD
* Invoice CRUD
* Automatic customer-specific last-rate tracking
* Invoice PDF download
* Foreign key integrity protection
* Structured service-controller architecture
* Request logging
* Global error handling

---

# 🛠️ Technology Stack

| Component      | Technology     |
| -------------- | -------------- |
| Runtime        | Node.js        |
| Framework      | Express.js     |
| Database       | SQLite         |
| SQLite Driver  | better-sqlite3 |
| PDF Generation | PDFKit         |
| Logging        | Morgan         |
| Environment    | dotenv         |
| CORS           | cors           |

---

# 📦 Prerequisites

* Node.js
* npm

No external database server is required.

---

# 🚀 Installation

## Clone Repository

```bash
git clone <repository-url>
cd backend
```

## Install Dependencies

```bash
npm install
```

## Run Development Server

```bash
npm run dev
```

---

# 🔐 Environment Configuration

Create .env

```env
PORT=3000

NODE_ENV=development

CORS_ORIGIN=http://localhost:5173

DB_PATH=/database/database.sqlite

BILLER_NAME=The Company
```

---

# ▶️ Running Application

Development:

```bash
npm run dev
```

Production:

```bash
npm start
```

Server:

```text
http://localhost:3000
```

API Base:

```text
http://localhost:3000/api/v1
```

---

# 📁 Project Structure

```text
backend
│
├── database
│   └── database.sqlite
│
├── logs
│   └── insights.json
│
├── src
│
│   ├── app.js
│   ├── main.js
│
│   ├── constants
│   ├── controllers
│   ├── db
│   ├── middlewares
│   ├── routers
│   ├── services
│   └── utils
│
├── .env
├── package.json
└── README.md
```

---

# 🗄️ Database Design

## customers

```sql
customer_id INTEGER PRIMARY KEY
name TEXT
address TEXT
contact TEXT
```

---

## items

```sql
item_id INTEGER PRIMARY KEY
name TEXT
qty_type TEXT
rate REAL
mrp REAL
```

---

## invoices

```sql
invoice_id INTEGER PRIMARY KEY
customer_id INTEGER
total_amount REAL
created_at TEXT
updated_at TEXT
```

---

## invoice_items

```sql
invoice_item_id INTEGER PRIMARY KEY
invoice_id INTEGER
item_id INTEGER
qty REAL
qty_type TEXT
rate REAL
mrp REAL
```

---

## custom_rates

```sql
custom_rate_id INTEGER PRIMARY KEY
customer_id INTEGER
item_id INTEGER
last_rate REAL
```

---

# 🔌 API Documentation

## Health

### GET /api/v1/me

Returns:

* Application Info
* Version
* Environment
* Node Version
* Uptime

---

## Customers

### POST /api/v1/customers

Create customer.

Request:

```json
{
  "name": "ABC Traders",
  "address": "Mumbai",
  "contact": "9876543210"
}
```

### GET /api/v1/customers

Get all customers.

### GET /api/v1/customers/:id

Get single customer.

### PUT /api/v1/customers/:id

Update customer.

### DELETE /api/v1/customers/:id

Delete customer.

---

## Items

### POST /api/v1/items

Create item.

```json
{
  "name": "Rice",
  "qty_type": "KG",
  "rate": 50,
  "mrp": 60
}
```

### GET /api/v1/items

Get all items.

### GET /api/v1/items/:id

Get single item.

### PUT /api/v1/items/:id

Update item.

### DELETE /api/v1/items/:id

Delete item.

---

## Customer Specific Rate

### GET /api/v1/items/:itemId/customer/:customerId

Returns:

```json
{
  "item_id": 1,
  "name": "Rice Premium",
  "qty_type": "KG",
  "rate": 55,
  "mrp": 65,
  "last_rate": 58
}
```

---

## Invoices

### POST /api/v1/invoices

Create invoice.

### GET /api/v1/invoices

Get all invoices.

### GET /api/v1/invoices/:id

Get invoice details.

### PUT /api/v1/invoices/:id

Update invoice.

### DELETE /api/v1/invoices/:id

Delete invoice.

---

## PDF

### GET /api/v1/invoices/:id/pdf

Downloads invoice PDF.

---

## Custom Rates

### GET /api/v1/custom-rates

Get all custom rates.

### PUT /api/v1/custom-rates/:id

Update customer-item rate.

---

# ⚙️ Business Logic

## Invoice Creation

1. Validate customer.
2. Validate items.
3. Calculate total.
4. Create invoice.
5. Create invoice items.
6. Update custom rates.
7. Commit transaction.

---

## Last Rate System

Whenever an invoice is saved:

```text
Customer + Item + Rate
```

becomes:

```text
custom_rates.last_rate
```

Future invoice creation automatically retrieves this rate.

---

## Foreign Key Integrity

Referenced entities cannot be deleted.

Example:

```text
Item used in invoice
↓
Deletion blocked
```

```text
Customer used in invoice
↓
Deletion blocked
```

This preserves invoice history.

---

# ⚠️ Error Handling

Standard Response:

```json
{
  "success": false,
  "message": "Human readable error",
  "errors": []
}
```

Examples:

```text
Item not found.
Invoice must contain at least one item.
Customer not found.
Invoice not found.
```

---

# ✅ Testing Status

Current API V1 status:

| Module                | Status |
| --------------------- | ------ |
| Health API            | PASS   |
| Customer CRUD         | PASS   |
| Item CRUD             | PASS   |
| Invoice CRUD          | PASS   |
| Custom Rate Logic     | PASS   |
| PDF Generation        | PASS   |
| Validation Tests      | PASS   |
| Foreign Key Integrity | PASS   |

Backend Status:

```text
READY FOR FRONTEND DEVELOPMENT
```

---

# 📝 Logging

Morgan request logging enabled.

Metrics stored in:

```text
logs/insights.json
```

Tracks:

* API requests
* Response timings
* Service execution metrics

---

# 🚀 Future Improvements (API V2)

* Database indexing
* Analytics APIs
* Dashboard metrics
* Debounced search support
* Database backup download
* Soft delete support
* Improved PDF layouts

---

Version: 1.0.0

Status: Stable

Last Updated: June 2026
