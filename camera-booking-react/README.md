# Camera Booking Platform - Frontend

This is the **Frontend Client** for the Camera Booking SaaS Platform. It is a premium, high-performance **React** application built with **Vite** and styled using **Tailwind CSS**. It provides a role-based interface for Connect, Manage, and Transact.

## 🚀 Technology Stack

*   **Framework**: [React](https://react.dev/) (Functional Components + Hooks)
*   **Build Tool**: [Vite](https://vitejs.dev/) (Ultra-fast HMR)
*   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (Utility-first, `@theme` configuration)
*   **State Management**: [TanStack Query](https://tanstack.com/query/latest) (Server state caching & synchronization)
*   **Routing**: [React Router DOM](https://reactrouter.com/) (Client-side routing)
*   **HTTP Client**: [Axios](https://axios-http.com/) (Interceptors for Auth headers)
*   **Icons**: [Lucide React](https://lucide.dev/) (Clean, consistent SVG icons)
*   **Fonts**: [Outfit](https://fonts.google.com/specimen/Outfit) (Google Fonts)

---

## 🏛️ Architecture & Logic

### 1. Component-Based Design (`src/components/ui`)
We follow a strict **Atomic Design** principle where small, reusable UI components are built first:
*   **`Button.jsx`**: Polymorphic buttons with variants (Ghost, Outline, Primary) and loading states.
*   **`Input.jsx`**: Accessible form fields with error handling.
*   **`Card.jsx`**: Glassmorphism-ready containers.
*   **`Dropdown.jsx`**: Portal-based menus for complex actions (e.g., Delete Studio).
*   **`ConfirmationModal.jsx`**: A centralized modal for critical actions (avoids native browser alerts).

### 2. Multi-Tenant Authentication Logic
*   **Studio Context**: Users must provide a **Studio Code** (e.g., `zen_studio`) during login.
*   **Storage**:
    *   `X-TENANT` header is stored in `SessionStorage` to persist the tenant context across reloads.
    *   **JWT Access Token** is stored in memory/localStorage (handled via Axios interceptors).
*   **Routing**: The `useAuth` hook determines accessibility:
    *   `DEVELOPER` role -> `/developer`
    *   `ADMIN` role -> `/admin`
    *   `CUSTOMER` role -> `/dashboard`

### 3. Integrated Business Logic

#### **Registration & Validation**
*   **Duplicate Checks**: The registration form (`Register.jsx`) handles `409 Conflict` errors gracefully, showing a custom **Error Popup** if an email is already taken.
*   **Input Validation**: Real-time feedback for required fields and email formats.

#### **Studio Management (Developer)**
*   **Atomic Creation**: Admin creates a studio -> Frontend waits for Backend transactional success -> Updates UI.
*   **Deletion Safety**: Implemented a **Double-Confirmation Flow** using `ConfirmationModal` to prevent accidental studio deletion.

#### **Booking Flow**
*   **Dynamic Forms**: `Booking.jsx` adapts based on the available photographers and studio settings.
*   **Status Updates**: Photographers can mark bookings as `COMPLETED` directly from their dashboard via `PATCH /api/bookings/{id}/status`.

---

## 🎨 Design System

### Visual Identity
*   **Typography**: **"Outfit"** (Sans-serif) for modern, clean readability.
*   **Color Palette**: Defined in `index.css` using Tailwind's `@theme` directive.
    *   `--color-primary`: Deep Royal Blue (Trust, Professionalism)
    *   `--color-secondary`: Vibrant Purple (Creativity, Dynamic)
*   **Effects**:
    *   **Glassmorphism**: Translucent cards (`bg-white/80 backdrop-blur-sm`).
    *   **Micro-interactions**: Hover lifts, focus rings, and smooth transitions.

---

## 📂 Project Structure

```bash
src/
├── components/         # Reusable UI components
│   ├── ui/             # Atoms (Button, Input, Card, Modal, Dropdown)
│   └── Navbar.jsx      # Sticky Navigation with Auth state
├── pages/              # Main Application Screens
│   ├── Dashboard.jsx           # Public Landing Page (Hero, Services)
│   ├── Login.jsx               # Multi-tenant Login
│   ├── Register.jsx            # User Onboarding
│   ├── DeveloperDashboard.jsx  # SaaS Admin Console
│   ├── Booking.jsx             # Customer Booking Wizard
│   └── ...
├── services/           # Logic Layer
│   ├── api.js          # Axios Setup (Interceptors)
│   └── auth.js         # Login/Register API calls
├── hooks/              # Custom React Hooks
└── App.jsx             # Router & Context Providers
```

---

## 🚀 Future Roadmap (Frontend)

The following features are planned for the next iteration:

### 1. Client Portal
*   **Goal**: A dedicated view for customers to see their gallery.
*   **Tech**: React Grid Layout + Lightbox.
*   **Features**: Download High-Res photos, Share to Social Media.

### 2. AI Visual Selection
*   **Goal**: Interface for the AI culling service.
*   **UI**: "Before/After" slider to show AI enhancements.
*   **Logic**: Async polling to check status of AI processing.

### 3. Payment Integration UI
*   **Goal**: Complete the payment loop.
*   **UI**: Stripe Elements / Razorpay Checkout Modal integration.
*   **Flow**: Booking Summary -> Pay Now Button -> Success Page.
