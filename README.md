# Lumière Travel Agency - Premium Frontend

Lumière is a production-ready, premium, minimal, and modern travel agency website built with React, Vite, Tailwind CSS (v4), and Material UI (MUI).

## Features

- **Modern Luxury Design**: Minimalistic UI focusing on high-quality visuals, soft shadows, and a premium aesthetic using a curated color palette (Dark Gray & Elegant Gold).
- **Responsive Architecture**: Fully responsive across mobile, tablet, and desktop devices.
- **Reusable Components**: Modular React architecture with dedicated components for Navbar, Footer, Cards, etc.
- **Client-Side Routing**: Handled seamlessly via React Router DOM.
- **Tailwind CSS v4 & MUI**: Blends Tailwind's utility-first classes for layout and spacing with MUI's robust component library for interactive elements (Buttons, Inputs, Icons, Snackbars).

## Tech Stack

- **React 18**
- **Vite** (Build Tool)
- **Tailwind CSS v4** (via `@tailwindcss/vite`)
- **Material UI (MUI)**
- **React Router DOM**
- **MUI Icons**

## Folder Structure

```
src/
├── assets/
├── components/
│   ├── DestinationCard.jsx
│   ├── Footer.jsx
│   ├── HeroSection.jsx
│   ├── Navbar.jsx
│   ├── PackageCard.jsx
│   └── TestimonialCard.jsx
├── data/
│   ├── destinations.js
│   └── packages.js
├── pages/
│   ├── About.jsx
│   ├── Contact.jsx
│   ├── Destinations.jsx
│   ├── Home.jsx
│   └── Packages.jsx
├── App.jsx
├── index.css
├── main.jsx
└── theme.js
```

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

## Design System

The application uses a custom Material UI theme that seamlessly integrates with Tailwind CSS variables to ensure consistency:

- **Primary Color**: `#111827` (Tailwind Gray-900)
- **Secondary Color**: `#cda434` (Elegant Gold)
- **Background**: `#fafafa`
- **Typography**: Inter / Roboto, sans-serif

## Next Steps for Full-Stack Integration

To transform this into a full MERN stack application:
1. **Connect to Backend API**: Replace the dummy data in `src/data` with `axios` or `fetch` calls to your Node.js/Express backend.
2. **Dynamic Routing**: Add routes for individual package or destination details (e.g., `/packages/:id`).
3. **Authentication**: Implement JWT-based auth for an Admin Panel to manage CMS content.
4. **Booking Forms**: Connect the contact form to your backend controllers to handle leads and booking inquiries.
