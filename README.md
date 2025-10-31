# Bluebash Micro-Frontend POC

This is a Proof of Concept micro-frontend architecture built using **React**, **TypeScript**, and **Webpack Module Federation**.

## Structure
- **host/** – Main container app
- **chat/** – Chat micro-frontend
- **email/** – Email micro-frontend

## Setup

In each folder (`host`, `chat`, `email`):
```bash
npm install
npm start
```

- Host runs on **http://localhost:3000**
- Chat runs on **http://localhost:3001**
- Email runs on **http://localhost:3002**
