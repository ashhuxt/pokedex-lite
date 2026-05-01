# 🔴 Pokédex Lite

A responsive and scalable Pokémon exploration web app built using **React, TypeScript, and Tailwind CSS v4**.

This project was developed with a strong focus on **clean UI design, modular architecture, and readable code**, aligning with the core expectations of a production-ready frontend system.

---

## 🎯 Objective

The goal of this project is to implement a **feature-complete and user-friendly Pokédex interface** that demonstrates:

* Efficient data fetching
* Clear component structure
* Scalable state management
* Responsive UI across devices

---

## 🚀 Features Implemented

### 1. ⚡ Data Fetching

* Integrated with PokéAPI for dynamic Pokémon data
* Implemented loading and error states for better UX

---

### 2. 📋 Listing & UI

* Pokémon displayed in a responsive grid layout
* Each card includes:

  * Pokémon name
  * Image
  * Favorite toggle

---

### 3. 🔍 Search Functionality

* Real-time search by Pokémon name
* Filters results dynamically as user types

---

### 4. 🎛️ Filter by Type

* Users can filter Pokémon by type (Fire, Water, Grass, etc.)
* Implemented using type-based API endpoints and mapping logic

---

### 5. 📄 Pagination

* Offset-based pagination for efficient data handling
* Prevents unnecessary data loading

---

### 6. ❤️ Favorites (Persistent)

* Users can mark/unmark Pokémon as favorites
* Favorites stored in **localStorage**
* Data persists across refresh

---

### 7. 📊 Detail View

* Modal-based detailed view including:

  * Base stats (HP, Attack, Defense, etc.)
  * Abilities
  * Type information

---

### 8. 📱 Responsive Design

* Fully responsive across:

  * Mobile
  * Tablet
  * Desktop

---

## 🛠️ Tech Stack

* **React 18+** (Functional Components, Hooks)
* **TypeScript** (Type safety and maintainability)
* **Tailwind CSS v4** (Utility-first styling)
* **Vite** (Fast development and build performance)

---

## 🏗️ Code Structure & Design Approach

The project follows a **modular and maintainable structure**:

```bash id="y4wq3k"
src/
├── components/   # Reusable UI components (Card, Modal, Filters)
├── hooks/        # Custom hooks (data fetching, logic)
├── services/     # API interaction layer
├── types/        # TypeScript interfaces
└── App.tsx       # Main application entry
```

### Key Design Decisions

* **Separation of Concerns**

  * UI and logic are clearly separated
* **Custom Hooks**

  * Encapsulate reusable logic (API, state handling)
* **Minimal State Complexity**

  * Used local state and localStorage instead of heavy libraries
* **Readable Code**

  * Prioritized clarity and maintainability

---

## ⚡ Challenges & Approach

### 🔸 Filtering by Type

* PokéAPI does not directly support paginated filtering
* Solved by fetching type-specific data and mapping results

---

### 🔸 Handling Large Dataset

* Avoided fetching all Pokémon at once
* Implemented pagination to optimize performance

---

### 🔸 State Persistence

* Favorites maintained using localStorage with controlled updates

---

## 📦 Installation & Setup

### Clone Repository

```bash id="p8y4nr"
git clone https://github.com/YOUR_USERNAME/pokedex-lite.git
cd pokedex-lite
```

### Install Dependencies

```bash id="9dfk2n"
npm install
```

### Run Development Server

```bash id="m2r9pt"
npm run dev
```

---

## 🔮 Optional Enhancements (Future Scope)

* Infinite scrolling
* Animations for better UX
* Server-side rendering (Next.js)
* Backend caching layer

---

## 👨‍💻 About Me

I am a **3rd-year Computer Science and Engineering student** with a focus on building **clean, scalable, and efficient systems**.

### Notable Project

**Advanced Code Plagiarism Detection Framework (ACPDF)**

* Hybrid approach using AST and TF-IDF
* Detects structural and logical similarities in code

---

## 🎯 Final Note

This project was built with emphasis on:

* **Clean and maintainable code**
* **Scalable frontend architecture**
* **Responsive and user-friendly UI**

The goal was not just to complete the assignment, but to implement it in a way that reflects **real-world engineering practices**.
