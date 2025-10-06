# 🛒 E-commerce Lite (Next.js & TypeScript)

This is a minimalist e-commerce project focused on defining robust data structures with **TypeScript** and dynamically rendering a product catalog using **Next.js (App Router)**.

## ✨ Key Features

* **Tech Stack:** Next.js (App Router), TypeScript, Tailwind CSS.
* **Data Models:** Strongly-typed interfaces for `Product` (including `currency`, `isActive`, `imageUrl`) and `User` (including nested `address` and `role`).
* **Dynamic Rendering:** The main page (`src/app/page.tsx`) uses the `.map()` method to iterate and display over 15 product cards.
* **Modularity:** The `ProductCard` component is separated into `src/components/ProductCard.tsx` for clean code organization.
* **Internationalization:** Price formatting utility for both `COP` and `USD` using the native `Intl.NumberFormat` API.

---

## 🚀 Setup and Usage

Follow these steps to get the project running:

1.  **Clone and Install:**
    ```bash
    git clone [REPOSITORY_URL] ecommerce-lite
    cd ecommerce-lite
    npm install
    ```

2.  **Run the Development Server:**
    ```bash
    npm run dev
    ```

The product catalog will be available at [http://localhost:3000](http://localhost:3000).
