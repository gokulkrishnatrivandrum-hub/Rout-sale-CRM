# Route Sales CRM - Enterprise Distribution & Field Operations

A modern, full-featured CRM & Field Operations platform designed for route sales, van sales distribution, live warehouse inventory management, office billing POS with thermal printing, and sales force leaderboard analytics.

---

## 🌟 Key Features & Architecture

### 1. 👑 Super Admin Master Control
- **Full-Screen Responsive Canvas & Left Sidebar Navigation**: Designed for desktop and tablet screens with quick access to all operational modules.
- **Product List & Live Stock Dashboard (Kotez-Style Theme)**:
  - **Products Breakdown**: Categorized inventory distribution (Home Living, Electronic, Snacks, Bakery, etc.) with custom icon identifiers.
  - **Warehouse Capacity Tracker**: Live tracker monitoring item capacity (37,362 items / 75% capacity progress).
  - **Returns & Rejections Bar**: Multi-segment visual analytics tracking returns across Website, Ebay, Amazon / transit damage and expiry.
  - **Sales Recap Product Master Table**:
    - Real-time search with keyboard shortcut (`⌘F` / `Ctrl+F`).
    - SKU code, distributor, unit, quantity in stock, price (toggle between USD `$` and INR `₹`).
    - Multi-select batch actions and single-click CSV export.
    - Status filtering for In Stock, Low Stock, and Out of Stock.
    - One-click restock inventory modal.
- **Staff Performance & Leaderboard**:
  - Filter by Current Month, Current Year, or All Time.
  - 🏆 **Top Performer Spotlight Banner** featuring sales volume, order count, and store onboardings.
  - Detailed Sales Staff Rankings table with medal indicators (`🥇 1st`, `🥈 2nd`, `🥉 3rd`).
  - Dedicated Billing Specialists table.
- **Staff Management**:
  - Provision user accounts with distinct roles (`SUPER_ADMIN`, `FIELD_AGENT`, `BILLING_STAFF`).
  - Toggle active/disabled status instantly.
- **Stock Inflow & Annual Reports**:
  - Custom date-range financial summaries and warehouse restock audit logs.
- **Routes & Outlets Management**:
  - Territory mapping, retail client directories, and direct Google Maps geolocation links.

---

### 2. 🧾 Office Billing & Accounts Desk
- **Real-Time Order Queue**: Real-time incoming orders from field agents.
- **Critical Stock Shortage Warning**:
  - Clear red warning banner on orders containing depleted inventory pre-ordered on customer demand.
  - Quick "+ Restock Stock" button to intake warehouse goods immediately.
- **Dual Invoicing & Printing**:
  - 🖨️ **Thermal Receipt Print (58mm / 80mm ESC/POS)**: Formatted for standard continuous roll thermal receipt printers.
  - 📄 **A4 Tax Invoice**: Formal corporate tax invoice for records and accounting.
- **Order Editing & Cancellation**:
  - Modify item quantities with automatic inventory recalculation.
  - Cancel orders with automatic inventory restoration.

---

### 3. 📱 Field Sales Operations
- **Territory Route Selection**: Select active assigned routes and view all client stores.
- **Add New Stores with Live GPS**: Instant geolocation capture via browser Geolocation API.
- **Live Stock Search & Shortage Force Pre-Ordering**:
  - Real-time inventory status display.
  - Depleted goods can be force-booked as a Shortage Pre-Order.
- **Order Management & Cart**:
  - Real-time cart calculations and instant order submission.
  - History of placed orders with edit and cancellation support.
- **Daily Activity Summary**:
  - Today's sales revenue, unique stores visited, and new client accounts onboarded.

---

### 4. ☁️ Google Firebase Firestore Persistence
- Direct cloud synchronization with Google Cloud Firebase Firestore.
- Resilient offline fallback using browser local storage when offline.

---

## 🚀 Quick Start & Demo Logins

Open `index.html` in any modern web browser or serve via any static HTTP server:

```bash
# Example using Python:
python3 -m http.server 8080
```

### Pre-Configured Demo Credentials:
- 👑 **Super Admin:** `admin` / `admin123`
- 📱 **Field Sales Agent:** `agent1` / `pass123`
- 🧾 **Billing Officer:** `billing1` / `pass123`
