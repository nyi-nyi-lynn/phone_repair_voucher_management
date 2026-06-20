# Project Specification Document

## 1. Project Overview

This application is a Phone Repair Workflow System used to manage customer repair requests, internal service communication, and repair status updates.

It supports two operational views:

- **Sales View**: Create repair vouchers and submit customer/device information to the technician.
- **Tech View**: Review submitted vouchers, add technician notes, and update repair status.

The current implementation is a modular single-page React application. The root controller manages shared state, fetches voucher data from Supabase, and switches between the Sales and Tech views using a client-side role toggle.

## 2. Tech Stack & Architecture

### Core Technologies

- **React**: `^19.2.6`
- **Vite**: `^8.0.12`
- **Tailwind CSS v4**: `^4.3.1`
- **Supabase JS Client**: `^2.108.2`

### Supporting Tools

- **@tailwindcss/vite**: `^4.3.1`
- **React DOM**: `^19.2.6`
- **ESLint**: `^10.3.0`
- **PostCSS / Autoprefixer**: `^8.5.15`, `^10.5.0`
- **TypeScript type support for React**: `@types/react` and `@types/react-dom`

### Architecture

The current application is organized as a modular SPA:

- `src/App.jsx` acts as the root orchestrator for app state, Supabase data fetches, and view switching.
- `src/supabase/supabaseClient.js` contains the Supabase client initialization.
- `src/components/PatternPad.jsx` provides the reusable 3x3 dot grid pattern input.
- `src/pages/SalesDashboard.jsx` contains the voucher creation form UI.
- `src/pages/TechDashboard.jsx` contains the voucher list, status badges, and technician update UI.
- There is no React Router DOM routing yet; view switching remains a client-side state toggle.
- Authentication is not implemented in the current codebase.

## 3. Database Schema

### `vouchers` Table

The application uses a Supabase table named `vouchers`.

Based on the current production code, the table fields include:

- `id` — primary key
- `created_at` — timestamp of voucher creation
- `customer_name` — text
- `customer_address` — text
- `customer_phone` — text
- `phone_model` — text
- `repair_part` — text
- `staff_notes` — text
- `tech_notes` — text
- `device_password` — text
- `status` — text

### Status Flow

The current workflow uses Myanmar-language status values only:

- `စစ်ဆေးနေဆဲ` — displayed with a BLUE badge style
- `ပြုပြင်ပြီး` — displayed with a GREEN badge style
- `ပြုပြင်မရပါ` — displayed with a RED badge style

The technician status dropdown in the UI is limited to these three values.

### Device Password Handling

- `device_password` stores either a plain text device password, a PIN, or a graphical pattern representation.
- When sales staff use the pattern pad, the selected nodes are converted to a string path format such as `Pattern: 1->4->7->8`.
- That generated string is saved directly into `device_password`.
- Existing records may still display as plain text if they were entered manually.

### RLS and Security

- Row-level security (RLS) is not part of the current MVP flow.
- Supabase is accessed through the anon client from the frontend, matching the current development setup.

## 4. Core Workflow & Logic

### Role Selection

- The application uses React state to manage role selection.
- `role` is initialized as `sales`.
- A simple toggle in the header switches between the Sales and Tech views.
- This is a client-side view switch only; there is no route protection or authentication gate.

### Sales Workflow

- Sales staff see the voucher creation form when `role === "sales"`.
- The form captures:
  - Customer name
  - Customer address
  - Customer phone
  - Phone model
  - Repair part
  - Staff notes for the technician
  - Device password or PIN
- The password field includes a dynamic 3x3 Dot Grid Pattern Pad component.
- Sales staff can interactively draw a lock pattern on the pad.
- The selected dot sequence is converted into a string path and stored in `device_password`.
- The pattern pad is touch-friendly and intended for mobile usage.
- On submit, the app inserts a new voucher row into Supabase and refreshes the list.
- After successful creation, the form resets and the voucher list reloads.

### Technician Workflow

- Tech users switch to the Tech view using the service toggle.
- The voucher list is visible in the Tech view as stacked cards.
- Each card shows:
  - Voucher ID
  - Creation date
  - `ဖုန်းပိုင်ရှင်`
  - Phone model
  - Repair part
  - Status badge
  - Staff notes
  - Device password
  - Technician notes
- The technician can open an inline edit section for a voucher.
- The technician can update:
  - `tech_notes`
  - `status`
- Status selection is limited to the Myanmar values defined in Section 3.
- After update, the voucher list is refreshed.

### UI Structure

- The layout uses responsive Tailwind grids and preserves mobile-first behavior.
- The main dashboard grid remains adaptive with `grid-cols-1 lg:grid-cols-3`.
- The Sales form and Tech cards are separated into page-level components for maintainability.
- Visual styling remains utility-driven in JSX and is preserved across the refactor.

## 5. Current Limitations (MVP Constraints)

### Authentication and Authorization

- Authentication is not implemented.
- There is no Sign In / Sign Out flow.
- Role-based access control is not implemented.
- `React Router DOM` is not used yet and is reserved for a future phase.

### Real-time and Sync Behavior

- The app fetches vouchers on mount and after insert/update operations.
- Supabase realtime subscriptions are not configured.
- The UI does not automatically sync changes from other users or devices.

### Additional MVP Constraints

- The application is still a single-page workflow controller with modular UI components.
- No routing layer has been introduced yet.
- No Supabase schema normalization beyond the current `vouchers` table is included.

### Future Notes

- Add `React Router DOM` in a future phase when moving from view switching to real routing.
- Add `Supabase Auth` in a future phase for sign-in and role protection.
- Add realtime updates or polling if collaborative visibility is required.
- Secure production Supabase access with RLS before launch.
- Continue extracting reusable UI blocks as additional workflow screens are added.

