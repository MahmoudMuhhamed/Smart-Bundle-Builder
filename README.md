Smart Bundle Builder

A responsive Smart Bundle Builder application built with React, TypeScript, Ant Design, and Zustand.

Features
Product selection by category
Budget management with a $1000 limit
Real-time build summary
Compatibility validation between components
Undo / Redo functionality
Responsive design for desktop and mobile
Tech Stack
React
TypeScript
Ant Design
Zustand
CSS Modules
Installation
npm install
npm run dev
Undo / Redo Architecture

The application uses a custom history-based state management approach with three state containers: past, present, and future. Each user action saves the current state, allowing users to undo and redo their build changes.

Live Demo

https://mahmoudmuhhamed.github.io/Smart-Bundle-Builder/
