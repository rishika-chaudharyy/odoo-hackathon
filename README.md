# VendorBridge ERP

## Overview

VendorBridge is a full-stack Procurement & Vendor Management ERP designed to streamline procurement operations through a centralized platform. The system enables organizations to manage vendors, create RFQs, receive quotations, compare vendor responses, process approvals, generate purchase orders, create invoices, and track procurement activities through analytics and audit logs.

The platform is built with a scalable enterprise architecture and role-based workflows to simulate real-world procurement processes.

---

## Features

### Authentication & Authorization

* Secure Login & Signup
* JWT-based Authentication
* Role-Based Access Control (RBAC)
* Forgot Password Support
* Session Management

### Dashboard

* Procurement Analytics
* Pending Approvals Overview
* Active RFQs
* Recent Purchase Orders
* Recent Invoices
* Quick Action Shortcuts

### Vendor Management

* Vendor Registration
* GST Information Management
* Vendor Categories
* Contact Details
* Vendor Status Tracking
* Search & Filtering

### RFQ Management

* Create RFQs
* Product & Service Requirements
* Quantity Management
* File Attachments
* Vendor Assignment
* Deadline Management

### Quotation Management

* Vendor Quotation Submission
* Pricing Details
* Delivery Timelines
* Vendor Notes
* Editable Quotations

### Quotation Comparison

* Side-by-Side Comparison
* Lowest Price Highlighting
* Delivery Timeline Comparison
* Vendor Performance Indicators

### Approval Workflow

* Approval & Rejection Actions
* Approval Remarks
* Workflow State Tracking
* Approval History Timeline

### Purchase Orders

* Auto-generated PO Numbers
* PO Creation from Approved Quotations
* Status Tracking

### Invoice Management

* Invoice Generation
* Tax Calculations
* Total Cost Calculations
* PDF Download
* Print Invoice
* Email Invoice

### Activity Logs & Notifications

* Procurement Activity Tracking
* Audit Logs
* RFQ Notifications
* Approval Alerts
* Invoice Updates

### Reports & Analytics

* Vendor Performance Reports
* Procurement Statistics
* Spending Analysis
* Monthly Procurement Trends
* Exportable Reports

---

## User Roles

### Admin

* Manage Users
* Manage Vendors
* View Analytics & Reports
* Monitor Procurement Operations

### Procurement Officer

* Create RFQs
* Compare Quotations
* Generate Purchase Orders
* Generate Invoices

### Vendor

* View Assigned RFQs
* Submit Quotations
* Track RFQ Status
* View Purchase Orders

### Manager / Approver

* Approve Procurement Requests
* Reject Procurement Requests
* Monitor Workflow Progress

---

## Tech Stack

### Frontend

* React
* TypeScript
* Vite
* Material UI
* React Router
* Axios

### Backend

* Node.js
* Express.js
* TypeScript
* Prisma ORM
* JWT Authentication

### Database

* MySQL

### Additional Tools

* PDF Generation
* Email Notifications
* Activity Logging
* Analytics Dashboard

---

## Project Structure

```text
vendorbridge/
│
├── client/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/
│   ├── prisma/
│   ├── src/
│   ├── package.json
│   └── tsconfig.json
│
└── README.md
```

---

## Installation & Setup

### Prerequisites

* Node.js v18+
* MySQL Server
* npm or yarn

---

## Backend Setup

Navigate to the server directory:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
DATABASE_URL="mysql://USER:PASSWORD@localhost:3306/vendorbridge"
JWT_SECRET="your-secret-key"
PORT=5000
```

Run database migrations:

```bash
npx prisma migrate dev --name init
```

Generate Prisma Client:

```bash
npx prisma generate
```

Start the backend server:

```bash
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

---

## Frontend Setup

Navigate to the client directory:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

---

## Procurement Workflow

```text
Procurement Officer Creates RFQ
            ↓
Vendor Receives RFQ
            ↓
Vendor Submits Quotation
            ↓
Quotation Comparison
            ↓
Manager Approval
            ↓
Purchase Order Generation
            ↓
Invoice Generation
            ↓
PDF / Print / Email Invoice
            ↓
Activity Tracking & Analytics
```

---

## Database Initialization

Apply database migrations:

```bash
npx prisma migrate dev
```

Open Prisma Studio:

```bash
npx prisma studio
```

---

## Development Commands

### Backend

```bash
npm run dev
npm run build
npm run start
```

### Frontend

```bash
npm run dev
npm run build
npm run preview
```

---

## Future Enhancements

* Real-Time Notifications
* Multi-Level Approval Workflows
* Vendor Performance Scoring
* Procurement Cost Savings Analytics
* SLA Tracking
* Advanced Reporting
* Multi-Organization Support
* Inventory Integration

---

## Security Features

* JWT Authentication
* Password Hashing
* Protected Routes
* Role-Based Access Control
* Input Validation
* Secure API Access

---

## License

This project was developed as part of a Procurement & Vendor Management ERP solution and is intended for educational, demonstration, and hackathon purposes.

---

## Contributors

VendorBridge ERP Development Team

Built with React, TypeScript, Node.js, Prisma, and MySQL.
