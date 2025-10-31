🧩 Micro-Frontend POC using React + Module Federation
🚀 Overview

This project is a Proof of Concept (POC) demonstrating a Micro-Frontend Architecture using React 18, TypeScript, and Webpack 5 Module Federation.

It’s developed as part of the React Frontend Developer assignment for Bluebash Consulting Pvt. Ltd. to showcase modularity, scalability, and micro-frontend communication.

🏗️ Project Structure
micro-frontend-poc/
│
├── host/          → Main container (manages design system + integration)
│   ├── src/
│   │   ├── App.tsx
│   │   ├── bootstrap.tsx
│   │   └── index.tsx
│   └── webpack.config.js
│
├── chat/          → Micro-frontend (Chat module)
│   ├── src/
│   │   ├── App.tsx
│   │   ├── bootstrap.tsx
│   │   └── index.tsx
│   └── webpack.config.js
│
├── email/         → Micro-frontend (Email module)
│   ├── src/
│   │   ├── App.tsx
│   │   ├── bootstrap.tsx
│   │   └── index.tsx
│   └── webpack.config.js
│
└── README.md

⚙️ Tech Stack

React 18 (Functional Components + Hooks)

TypeScript

Webpack 5 + Module Federation

Concurrently for multi-app run

Shared React & ReactDOM (singleton mode)

Lazy Loading with React.Suspense

Design System Ready

🧠 Concept

Each app is independently built and served but dynamically loaded by the Host app at runtime.

The Host app provides the base layout, routing, and design system.

The Chat and Email apps are federated modules exposed via remoteEntry.js.

All apps share the same React instance to prevent version conflicts.

🧩 Module Federation Setup
Host Configuration
new ModuleFederationPlugin({
  name: "host",
  remotes: {
    chat: "chat@http://localhost:3001/remoteEntry.js",
    email: "email@http://localhost:3002/remoteEntry.js",
  },
  shared: {
    react: { singleton: true, eager: false, requiredVersion: deps.react },
    "react-dom": { singleton: true, eager: false, requiredVersion: deps["react-dom"] },
  },
});

Chat / Email Configuration
new ModuleFederationPlugin({
  name: "chat",
  filename: "remoteEntry.js",
  exposes: {
    "./App": "./src/App",
  },
  shared: {
    react: { singleton: true, eager: false, requiredVersion: deps.react },
    "react-dom": { singleton: true, eager: false, requiredVersion: deps["react-dom"] },
  },
});

🧩 Communication Between Apps

This architecture supports multiple communication patterns:

Props-based communication

Custom event listeners

Shared global state (optional Redux/RxJS)

The current version demonstrates isolated module loading.
Global communication can be added via window.dispatchEvent or a shared store.

🧱 Scalability

Each micro-frontend can be developed, deployed, and versioned independently.

Adding a new app (like notifications/ or calendar/) requires minimal changes — just register a new remote in the host config.

🧩 Design System

The Host application defines base styling and UI tokens (colors, fonts, spacing) that can be imported by micro-frontends to maintain a consistent look & feel across all modules.

🛠️ Setup & Run Instructions
1️⃣ Clone the Repository
git clone https://github.com/<your-username>/micro-frontend-poc.git
cd micro-frontend-poc

2️⃣ Install Dependencies for All Apps
npm install
npm run install-all

3️⃣ Start All Apps Concurrently
npm run start


This runs all three applications simultaneously:

Application	Port	URL
Host	3000	http://localhost:3000

Chat	3001	http://localhost:3001

Email	3002	http://localhost:3002

Open http://localhost:3000
 in your browser —
you’ll see the Host App dynamically load both Chat and Email micro-frontends.

🧩 Run Each App Individually
Run Host
cd host
npm start

Run Chat
cd chat
npm start

Run Email
cd email
npm start

🧠 Future Enhancements

✅ Add routing and navigation between micro-frontends

✅ Implement shared global store (Redux Toolkit or Zustand)

✅ Add dynamic import of remote apps at runtime (lazy federation)

✅ Deploy each app on separate hosting (e.g., Vercel, Netlify)

📘 Architectural Decisions
Decision	Description
Module Federation	Chosen for runtime integration and shared dependencies
React 18 + TS	Ensures type safety and modern component patterns
Shared React Instance	Avoids multiple React roots
Bootstrap pattern	Ensures Webpack initializes before rendering React
Scoped CSS per app	Prevents style leakage between micro-frontends
💬 Bonus Deployment Idea

You can deploy each app independently (e.g., Vercel or Netlify) and update host remotes dynamically:

remotes: {
  chat: "chat@https://chat-app.vercel.app/remoteEntry.js",
  email: "email@https://email-app.vercel.app/remoteEntry.js",
}

👨‍💻 Author

Anshu Gangwar
Frontend Developer — MERN Stack
📧 [anshugangwar@example.com
]
💼 [LinkedIn Profile]
🌐 [Portfolio / GitHub Profile]
