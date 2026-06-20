# Project Specification Document

## 1. Project Overview

This application is a Phone Repair Workflow System designed to manage customer repair requests, internal service staff communication, and repair status updates. It supports two main operational roles:

- **Sales View**: Create new repair vouchers for customers and submit staff notes to the technician.
- **Tech View**: Review submitted vouchers, add technician notes, and update repair status.

The current implementation is an MVP single-page application that centralizes form entry, voucher listing, and technician updates in one React UI.

## 2. Tech Stack & Architecture

### Core Technologies

- **React**: Version `^19.2.6`
- **Vite**: Version `^8.0.12`
- **Tailwind CSS v4**: Version `^4.3.1`
- **Supabase JS Client**: Version `^2.108.2`

### Supporting Tools

- **@tailwindcss/vite**: `^4.3.1`
- **React DOM**: `^19.2.6`
- **ESLint**: `^10.3.0`
- **PostCSS / Autoprefixer**: `^8.5.15`, `^10.5.0`
- **TypeScript type support for React**: `@types/react` and `@types/react-dom`

### Architecture

The current application is implemented as a monolithic single-page application (SPA):

- One main React component in `src/App.jsx` handles UI rendering, data fetching, form state, role toggling, and voucher updates.
- Supabase access is centralized in `src/supabaseClient.js` with a single `createClient` instance.
- The UI uses Tailwind CSS utility classes directly in JSX.
- There is no explicit routing or multi-page structure.

This means the entire workflow lives in one React component with role-specific UI sections rendered conditionally.

## 3. Database Schema

### `vouchers` Table

The application uses a Supabase table named `vouchers`.

Based on the current data access patterns, the table fields include:

- `id` — primary key (likely integer)
- `created_at` — timestamp of voucher creation
- `customer_name` — text
- `customer_address` — text
- `customer_phone` — text
- `phone_model` — text
- `repair_part` — text
- `staff_notes` — text
- `tech_notes` — text
- `status` — text

### Status Flow

The `status` field supports the following values in the current workflow:

- `pending` — implied initial state for new vouchers (not explicitly set by UI)
- `checking` — technician is reviewing the repair
- `repairing` — repair work is in progress
- `completed` — repair work is finished
- `cancelled` — supported as a documented flow state, though not yet exposed in the current UI

### RLS and Security

- Row-level security (RLS) is currently disabled for MVP testing.
- The project uses a public Supabase URL and anon key in `src/supabaseClient.js`, which is an MVP development setup.

## 4. Core Workflow & Logic

### Role Selection

- The application uses React state to manage role selection.
- `role` state is initialized as `sales`.
- A simple toggle in the header switches between `sales` and `tech` views.
- This is a client-side state toggle only; no authentication or route-based protection is implemented.

### Sales Workflow

- Sales staff see a voucher creation form when `role === "sales"`.
- The form captures:
  - Customer name
  - Customer address
  - Customer phone
  - Phone model
  - Repair part
  - Staff notes for the technician
- On submit, `handleCreateVoucher` inserts a new row into the `vouchers` table using Supabase.
- After successful creation, the form state resets and the voucher list reloads.

### Technician Workflow

- Tech users switch to the `tech` view by selecting the Service View toggle.
- The voucher list is shared across roles, but tech users additionally see an edit section on each voucher.
- When a technician clicks to edit a voucher, the app sets `editingId` and populates `techNotes` and `techStatus` from the selected voucher.
- The technician can update:
  - `tech_notes`
  - `status` using a select dropdown with values `checking`, `repairing`, and `completed`
- `handleTechUpdate` writes the updated fields back to the `vouchers` table and refreshes the voucher list.

## 5. Current Limitations (MVP Constraints)

### Authentication and Authorization

- User authentication is not implemented.
- There is no Sign In / Sign Out flow.
- Role-based route protection is not present.
- Role selection is only a soft client-side toggle via React state.

### Real-time and Sync Behavior

- The app fetches vouchers once on component mount and after write operations.
- Realtime Supabase subscriptions are not configured.
- The UI does not automatically receive updates from other users or devices.

### Additional MVP Constraints

- The application is a single-page monolith with all workflow logic in `src/App.jsx`.
- No separate services, routers, or component modularization exist yet.
- RLS is disabled, so data access is currently open for development purposes.

---

### Notes for Future Development

- Add authentication and role-based route protection.
- Implement Supabase realtime or polling updates for collaborative visibility.
- Normalize voucher status handling and ensure `pending` is explicitly managed.
- Split the app into smaller presentational and data-layer components.
- Secure Supabase keys and enable RLS for production.
