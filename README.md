# XPOOL – Dynamic Organization Chart & Role Management System

A fully interactive, editable, drag-and-drop Organizational Hierarchy and Role Management system for **XPOOL Technology Pvt. Ltd.** built with **React + Vite**, **JSX**, **Tailwind CSS**, **React Flow (`@xyflow/react`)**, and **Supabase PostgreSQL**.

---

## 🌟 Key Features

### 1. Interactive Organization Chart Canvas
- **Visual Canvas:** Built with `@xyflow/react` (React Flow v12) featuring custom enterprise card nodes.
- **Drag & Drop Reorganization:** Drag role cards across the canvas; connect or disconnect reporting lines dynamically.
- **Interactive Connector Lines:** Dynamic Bézier connector lines with directional arrow markers and disconnect capabilities.
- **Auto-Layout & Auto-Align:** One-click Dagre tree hierarchy layout engine (`Top-to-Bottom` and `Left-to-Right`).
- **Circular Hierarchy Prevention:** Graph cycle detection algorithm prevents any role from reporting to itself or any of its subordinates/descendants.
- **Branch Expand & Collapse:** Toggle department branches and subordinate subtrees with direct report badges.
- **Navigation Tools:** Minimap, zoom in/out, fit-to-screen, and HTML5 Full-screen canvas mode.
- **Undo / Redo History Stack:** 30-step snapshot undo/redo history (`Ctrl+Z` / `Ctrl+Y`).
- **Protected Positions:** Enterprise policy protects **Founder** and **Board of Directors** positions from accidental or unauthorized deletion.

### 2. Organizational Hierarchy
Default structure pre-configured:
```
FOUNDER & CHAIRMAN
  ↓
BOARD OF DIRECTORS (Multi-Member Advisory Council)
  ↓
CHIEF EXECUTIVE OFFICER (CEO)
  ↓
CHIEF OPERATING OFFICER (COO)
  ↓
DEPARTMENT HEADS & TEAMS:
  ├── 1. Technology & Engineering (CTO, Tech Lead, Frontend, Backend, Android, UI/UX, QA, DevOps)
  ├── 2. Marketing & Growth (CMO, Digital Marketing, Social Media, Graphic Designer, Content Creator)
  ├── 3. Operations (Operations Head, Operations Exec, Field Ops, Driver Ops)
  ├── 4. Human Resources (CHRO, HR Executive, Recruitment Executive)
  ├── 5. Finance & Accounts (CFO, Accountant, Finance Executive)
  ├── 6. Business Development (BD Head, Partnership Exec, Sales Exec, Corporate Relations)
  ├── 7. Legal & Compliance (Legal Head, Legal Executive, Compliance Executive)
  └── 8. Customer Support (Support Head, Customer Support, Driver Support, Customer Experience)
```

### 3. Role & Position Management
- **Add / Edit Role Modal:** Role designation, Department, Role Category, Reporting Manager, Assigned Employee, Job Description, Responsibilities, Employment Type, and Position Status.
- **Role Categories:** Founder, Board, Executive Leadership, C-Suite, Department Head, Team Lead, Senior Executive, Junior Executive, Intern / Trainee.
- **Vacant Positions:** Full support for vacant/unassigned positions with visual dashed badges and quick "Assign Employee" workflows.
- **Role Actions:** Create, Edit, Delete (with automatic subordinate re-parenting), Duplicate, Assign Employee, Reassign Employee, and Vacate Role.

### 4. Employee Management & Profile Drawer
- Displays initials/photo, name, designation, department, employee code (`XP-xxxx`), and status.
- Clicking any role opens the **Employee Profile Inspector** drawer showing:
  - Complete contact information (Email, Phone, Date Joined)
  - Reporting Manager with 1-click jump navigation
  - Direct Team Members list with subordinate counts
  - Job Responsibilities checklist
  - Activity & Role Change History audit logs

### 5. Multi-View Admin Dashboard
- **Organization Chart:** Visual canvas with real-time editing.
- **Departments:** Grid view of all functional divisions, departmental heads, and headcount statistics.
- **Roles & Positions:** Tabular inventory of all 33+ positions with status toggles and actions.
- **Employees Directory:** Talent pool directory with active roles and allocation states.
- **Reporting Structure:** Collapsible hierarchical outline tree.
- **Audit History:** Comprehensive audit trail tracking all actions (`CREATE_ROLE`, `UPDATE_ROLE`, `DELETE_ROLE`, `ASSIGN_EMPLOYEE`, `REASSIGN_PARENT`, etc.) with previous/new state diffs.

### 6. Export & Sharing
- **High-Resolution PNG:** 2x pixel density export for presentations and graphics.
- **Corporate PDF:** A3 Landscape PDF with XPOOL branding and timestamp.
- **JSON Data Backup:** Export and import complete normalized hierarchy structure.
- **Print-Friendly View:** CSS print media styling for office archiving.
- **Shareable Read-Only View:** Dedicated view (`?view=readonly`) allowing external stakeholders to inspect the chart without edit permissions.

---

## 🗄️ Supabase PostgreSQL Setup

The project includes dual-mode data persistence:
- **Offline / Local Engine:** Pre-seeds the complete default hierarchy into LocalStorage instantly.
- **Supabase Cloud:** Synchronizes to Supabase PostgreSQL with real-time replication.

### Applying Database Migration in Supabase:
1. Open your Supabase project dashboard: [https://supabase.com/dashboard/project/zuppuxrammhisswduryw/sql](https://supabase.com/dashboard/project/zuppuxrammhisswduryw/sql)
2. Copy the contents of [`supabase/schema.sql`](./supabase/schema.sql) (or click **SQL Schema** in the app header).
3. Paste into the SQL Editor and click **Run**.
4. In the app, click **Sync Now** to persist all roles and departments directly to PostgreSQL.

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start Vite development server
npm run dev

# 3. Build for production
npm run build

# 4. Run automated test suite
node test-org-logic.js
```
