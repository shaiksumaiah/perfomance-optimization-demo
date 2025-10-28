# ⚡ Performance Optimization Project

This project demonstrates key **React performance optimization techniques** — focusing on bundle size analysis, lazy loading, performance profiling, and memory leak detection.

---

## 🚀 Project Overview

The main goal is to understand and apply performance best practices in modern React applications.

### 🧩 Covered Concepts
1. **Bundle Size Analysis** — Identify large dependencies and reduce bundle size.
2. **Lazy Loading Implementation** — Load components only when needed.
3. **Performance Profiling** — Measure component render performance.
4. **Memory Leak Detection** — Identify and fix unnecessary memory usage.

---

## 📁 Folder Structure

performance-optimization-demo/
├── public/ # Static assets
├── src/
│ ├── components/ # Reusable UI components
│ ├── pages/ # Page-level components (e.g., Home, Dashboard)
│ ├── hooks/ # Custom hooks for performance tracking
│ ├── App.jsx # Main app entry
│ ├── main.jsx # React DOM render entry
│ └── utils/ # Helper functions
├── package.json # Project metadata and dependencies
└── README.md # Project documentation

yaml
Copy code

---

## 🛠️ Setup Instructions

Follow these steps to run the project locally:

### 1️⃣ Clone the repository
```bash
git clone https://github.com/shaiksumaiah/perfomance-optimization-demo.git
cd perfomance-optimization-demo
2️⃣ Install dependencies
bash
Copy code
npm install
3️⃣ Start the development server
bash
Copy code
npm run dev
👉 Then open your app in Chrome at: http://localhost:5173/

🔍 Performance Optimization Steps
🧠 1. Bundle Size Analysis
Use the command:

bash
Copy code
npm run build
Then analyze bundle size using:

bash
Copy code
npm run preview
You can also install tools like:

bash
Copy code
npm install --save-dev source-map-explorer
npx source-map-explorer dist/*.js
🧾 Goal: Find large libraries and optimize imports.

💤 2. Lazy Loading Implementation
jsx
Copy code
import React, { lazy, Suspense } from "react";
const Dashboard = lazy(() => import("./components/Dashboard"));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Dashboard />
    </Suspense>
  );
}
export default App;
🧾 Goal: Load components only when needed.

⚙️ 3. Performance Profiling
Open your app in Chrome.

Open DevTools → React tab → Profiler.

Click “Start Profiling”, then interact with your app.

Stop profiling and review the render time.

🧾 Goal: Identify slow components.

🧹 4. Memory Leak Detection
Use Chrome DevTools → Performance → Memory tab to:

Record heap snapshots.

Track unmounted components that still persist in memory.

🧾 Goal: Ensure components clean up effects and subscriptions properly.

🧠 Example Optimization Hook
jsx
Copy code
// src/hooks/useRenderCount.js
import { useRef } from "react";

export default function useRenderCount() {
  const renders = useRef(0);
  console.log("Render count:", ++renders.current);
}
Use it inside components to detect unnecessary re-renders:

jsx
Copy code
useRenderCount();
💡 Tools & Libraries
Vite – Fast build tool.

React Developer Tools – Profiling and debugging.

Source Map Explorer – Bundle analysis.

Chrome DevTools – Memory and performance inspection.

👨‍💻 Author
Shaik Sumaiah
📧 [shaiksumaiah@example.com]
💼 LinkedIn
💻 GitHub

🏁 Conclusion
This project provides a hands-on understanding of how to:

Reduce bundle size.

Load components efficiently.

Profile and optimize rendering.

Detect and fix memory leaks.

