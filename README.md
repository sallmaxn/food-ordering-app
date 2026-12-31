# Kovai Kitchen — Food Ordering App (Portfolio Demo)

A full-stack food ordering **demo project** built by **Salman Paris** to demonstrate end-to-end application development: menu browsing, cart, checkout, order tracking, and an admin dashboard. This is a portfolio demo, not a client/production system. No real payments are processed.

## Features
- Indian menu (INR prices) with category, search, and veg/non-veg filters
- Cart with quantity controls, GST (5%) and delivery-fee calculation
- Demo checkout that creates an order and an order-tracking timeline
- Admin dashboard: order stats, order-status updates, menu add / sold-out toggle
- Responsive, mobile-first UI in vanilla HTML/CSS/JavaScript

## Architecture
```
Frontend (index.html + styles.css + app.js)
        |  REST / JSON
API layer (ASP.NET Core minimal APIs — backend/Program.cs)
        |  EF Core / ADO.NET
Database (SQL Server — database/schema.sql)
```
- **Frontend:** static pages; in this repo the demo runs fully client-side with in-memory data so it can be opened anywhere.
- **API:** `backend/Program.cs` shows the equivalent ASP.NET Core minimal-API endpoints (`GET /api/menu`, `POST /api/orders`, `GET /api/orders/{id}`, `PATCH /api/orders/{id}/status`, `POST /api/menu`).
- **Database:** `database/schema.sql` defines SQL Server tables: `Categories`, `MenuItems`, `Customers`, `Orders`, `OrderItems`, with keys, constraints, and seed data.

### ASP.NET Core mapping
| Demo piece | Production equivalent |
|---|---|
| `app.js` menu/cart state | React/Angular frontend calling REST APIs |
| In-memory orders array | `Orders` + `OrderItems` tables via EF Core |
| Admin status buttons | Authenticated admin endpoints with role-based authorization |
| GST/delivery calculation | Server-side pricing service (never trust client totals) |

## Run instructions
**Frontend demo:** open `index.html` in a browser, or serve the folder:
```bash
npx serve .
```
**Backend sample (requires .NET 8 SDK):**
```bash
cd backend
dotnet run
# API at http://localhost:5000/api/menu
```
**Database:** run `database/schema.sql` in SQL Server Management Studio / Azure Data Studio.

## Tech stack
HTML5, CSS3, JavaScript, C#, ASP.NET Core (.NET 8), REST APIs, SQL Server, Git/GitHub.

## Author
**Salman Paris** — Coimbatore, India · GitHub: [@sallmaxn](https://github.com/sallmaxn)
