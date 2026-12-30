# PICA Employee Portal

A responsive **React + Vite + Tailwind CSS** web application for submitting, tracking, and approving employee expense vouchers.

> **Demo Storage Notice:** Authentication and voucher records are persisted client-side in `localStorage` so the portal works as an interactive frontend prototype without a backend server. Do not use client-side storage for production credentials or financial approvals.

## Features

- **Authentication & Demo Access** — Sign up with validation (valid email, `PICA####` employee ID, phone number, strong password), sign in with email/username/employee ID, or launch the one-click **Explore Demo Workspace**.
- **Dashboard Overview** — Live KPIs for total vouchers, pending approval count, total approved spend (`₦`), rejected count, recent vouchers, and employee profile summary.
- **Voucher Management** — View, search, and filter vouchers by status (`All`, `Pending`, `Approved`, `Rejected`).
- **Create Voucher** — Validated form for Capital, Personnel, and Overhead expenditures persisted across routes via shared React Context.
- **Approval Workflow** — Approve or reject pending vouchers and review processed decision history with reviewer attribution.
- **Responsive Layout** — Collapsible mobile navigation drawer, scrollable tables, and accessible controls.

## Tech Stack

- **React 18** & **React Router 7**
- **Vite 8**
- **Tailwind CSS 3**
- **Lucide React** icons

## Project Structure

```text
src/
  components/
    layout/       # AppLayout, AuthLayout, Header, Sidebar
    ui/           # Button, Card, Input, Select
  context/        # AuthContext, VoucherContext (localStorage-backed)
  hooks/          # useAuth, useVouchers
  pages/          # Login, Signup, Dashboard, Vouchers, CreateVoucher, Approvals
  styles/         # Tailwind entrypoint & shared input utilities
  utils/          # constants, validators & currency formatter
```

## Getting Started

```bash
npm ci
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Improvements Made

- Removed committed `node_modules/` (7,106 files) and `dist/` build artifacts from git tracking and added a full `.gitignore`.
- Fixed authentication state bugs (duplicate `AuthProvider`, login bypassing context, plaintext password stored in session).
- Added missing `/vouchers/create` route and shared `VoucherContext` so data persists across pages.
- Fixed double `ml-64` layout offset on `Header`, removed duplicate header/logout on `Dashboard`, fixed broken `/logo.svg` favicon, and removed empty placeholder files.
- Added responsive mobile drawer navigation, status filtering, search, validation, and processed approvals history.
