
# Kovai Kitchen — Food Ordering Platform

A responsive food ordering application that demonstrates an end-to-end restaurant ordering experience, including menu discovery, cart management, checkout, order tracking, and an administrative dashboard.

**Live Demo:** https://sallmaxn.github.io/food-ordering-app/

**Repository:** https://github.com/sallmaxn/food-ordering-app

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![C#](https://img.shields.io/badge/C%23-239120?style=flat-square&logo=csharp&logoColor=white)
![ASP.NET Core](https://img.shields.io/badge/ASP.NET_Core-.NET_8-512BD4?style=flat-square&logo=dotnet&logoColor=white)
![SQL Server](https://img.shields.io/badge/SQL_Server-CC2927?style=flat-square&logo=microsoftsqlserver&logoColor=white)
![Status](https://img.shields.io/badge/Status-Portfolio_Project-blue?style=flat-square)

---

## Overview

Kovai Kitchen is a restaurant food ordering application inspired by modern online food delivery platforms.

The project focuses on building a complete ordering workflow and demonstrating practical frontend development, application state management, REST API design, backend implementation, and relational database modelling.

The application provides an interactive customer-facing interface alongside an administrative dashboard for managing menu availability and order status.

> **Project scope:** This is a portfolio demonstration. The deployed frontend operates using client-side in-memory data. No real orders, payments, authentication, or production customer transactions are supported.

## Live Application

Explore the deployed application:

**[Launch Kovai Kitchen](https://sallmaxn.github.io/food-ordering-app/)**

The demo allows users to:
- Browse restaurant menu items.
- Search and filter dishes.
- Add items to a shopping cart.
- Calculate order totals.
- Complete a simulated checkout.
- Follow an order-status timeline.
- Manage demo orders and menu availability through the admin dashboard.

## Key Features

### 1. Menu Management and Discovery
- Dynamic menu rendering.
- Category-based filtering.
- Dish search functionality.
- Vegetarian filtering.
- Dish pricing and availability indicators.

### 2. Shopping Cart
- Add and remove menu items.
- Dynamic quantity management.
- Automatic subtotal calculation.
- GST calculation (5%).
- Delivery fee calculation.
- Automatic free delivery eligibility calculation.

### 3. Checkout Workflow
- Customer information collection.
- Input validation.
- Order creation in the demo application.
- Automatic order ID generation.
- Order summary calculation.

### 4. Order Tracking
- Order status timeline.
- Status progression:
  - Placed
  - Preparing
  - On the way
  - Delivered
- Dynamic tracking interface.

### 5. Administrative Dashboard
- View demo order statistics.
- Monitor order status.
- Advance orders through workflow stages.
- Add new menu items.
- Manage dish availability.
- View demo revenue calculations.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | HTML5, CSS3, JavaScript (ES6+) |
| Backend API sample | C#, ASP.NET Core Minimal APIs |
| Runtime | .NET 8 |
| Database design | Microsoft SQL Server |
| API architecture | REST, JSON |
| Version Control | Git, GitHub |
| Deployment | GitHub Pages |

## Application Architecture

The project is organized into three logical layers.

```text
                 CUSTOMER
                    |
                    v
        +------------------------+
        |      FRONTEND          |
        |                        |
        | HTML5, CSS3, JavaScript|
        | Menu, Cart, Checkout   |
        | Order Tracking, Admin  |
        +------------------------+
                    |
                    | REST / JSON
                    v
        +------------------------+
        |      BACKEND API       |
        |                        |
        | ASP.NET Core (.NET 8)  |
        | Minimal API Endpoints  |
        | Request Validation     |
        | Order Processing       |
        +------------------------+
                    |
                    v
        +------------------------+
        |       DATABASE         |
        |                        |
        | Microsoft SQL Server   |
        | Categories             |
        | MenuItems              |
        | Customers              |
        | Orders                 |
        | OrderItems             |
        +------------------------+
```

**Implementation note:** The frontend, backend API sample, and SQL Server schema are separate components in this repository. The deployed frontend currently uses client-side in-memory state. The ASP.NET Core API sample also uses in-memory collections. The SQL schema is provided separately and is not currently wired into the API.

## Backend API Design

The ASP.NET Core project demonstrates RESTful endpoint design for common restaurant operations.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/menu` | Retrieve available menu items |
| POST | `/api/menu` | Add a menu item |
| POST | `/api/orders` | Create an order |
| GET | `/api/orders/{id}` | Retrieve order details |
| PATCH | `/api/orders/{id}/status` | Update order status |

### Example API Request

Create an order:

```http
POST /api/orders
Content-Type: application/json
```

```json
{
  "customerName": "John",
  "phone": "9876543210",
  "address": "Coimbatore",
  "items": [
    {
      "menuItemId": 2,
      "quantity": 1
    }
  ]
}
```

The API sample validates menu availability and calculates subtotal, GST, delivery charges, and the final order total on the server.

## Database Design

The SQL Server schema defines the following relational entities:

| Table | Responsibility |
|---|---|
| Categories | Stores menu categories |
| MenuItems | Stores dish details and pricing |
| Customers | Stores customer information |
| Orders | Stores order information and status |
| OrderItems | Stores individual items associated with orders |

The schema includes primary keys, foreign keys, constraints, default values, and indexes to demonstrate relational database design.

**Database script:** [`database/schema.sql`](database/schema.sql)

## Project Structure

```text
food-ordering-app/
│
├── backend/
│   └── Program.cs
│
├── database/
│   └── schema.sql
│
├── index.html
├── styles.css
├── app.js
│
└── README.md
```

## Getting Started

### Prerequisites

- A modern web browser.
- Node.js (optional, for serving the frontend).
- .NET 8 SDK (for running the backend sample).
- SQL Server Management Studio or Azure Data Studio (for the database script).

### 1. Clone the Repository

```bash
git clone https://github.com/sallmaxn/food-ordering-app.git

cd food-ordering-app
```

### 2. Run the Frontend

You can open `index.html` directly in your browser.

Alternatively, use a local development server:

```bash
npx serve .
```

Open the local URL provided by the server.

### 3. Run the ASP.NET Core API Sample

```bash
cd backend

dotnet run
```

Use the API URL printed by the .NET application.

### 4. Set Up the Database Schema

1. Open SQL Server Management Studio.
2. Connect to your SQL Server instance.
3. Open `database/schema.sql`.
4. Execute the script to create the database and its tables.

## Engineering Considerations

This project demonstrates several practical application development concepts:

- Separation of frontend, backend, and database concerns.
- Client-side state management.
- Dynamic UI rendering.
- RESTful API endpoint design.
- Server-side order total calculation in the API sample.
- Input validation and error handling.
- Relational database modelling.
- Responsive interface development.

## Current Limitations

The repository is a portfolio demonstration rather than a production-ready ordering platform.

| Area | Current implementation |
|---|---|
| Frontend data | In-memory JavaScript state |
| Backend storage | In-memory C# collections |
| Database | Standalone SQL Server schema |
| Authentication | Not implemented |
| Payment integration | Not implemented |
| Persistent order storage | Not implemented |
| Production deployment | Not configured |

Refreshing the frontend resets its demo data. Restarting the API sample also resets its in-memory data.

## Potential Improvements

- Integrate the frontend with the ASP.NET Core API.
- Connect the API to SQL Server using Entity Framework Core.
- Implement authentication and role-based authorization.
- Introduce persistent order and customer management.
- Add automated API and integration tests.
- Implement a payment gateway using a secure payment provider.
- Add deployment and CI/CD automation.

## Author

**Salman Paris**

B.Sc. Artificial Intelligence and Machine Learning

Coimbatore, Tamil Nadu, India

- GitHub: [@sallmaxn](https://github.com/sallmaxn)
- Project Repository: [food-ordering-app](https://github.com/sallmaxn/food-ordering-app)
- Live Application: [Kovai Kitchen](https://sallmaxn.github.io/food-ordering-app/)

---

*Developed as a portfolio project to demonstrate practical software development, application architecture, and full-stack engineering concepts.*
