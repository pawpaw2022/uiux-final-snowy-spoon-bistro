# Snowy Spoon Bistro 🎄

A Christmas-themed direct ordering web application for small restaurants, built with React, TypeScript, and TailwindCSS.

## 🎯 Project Overview

**Snowy Spoon** is a full-stack web application designed to help small, family-owned restaurants escape pay-to-play delivery platforms (like DoorDash) and own their customer relationships. The app features a festive Christmas theme and serves two main user groups:

- **Customers** - Easy, festive, and friendly way to order food directly
- **Restaurant Owners** - Simple dashboard with AI assistance for menu management

## ✨ Features

### Customer Features
- 🎄 Festive Christmas-themed UI with animations
- 🍽️ Browse menu by categories
- 🛒 Shopping cart with real-time updates
- 🎅 AI Meal Elf - Personalized meal recommendations
- 📦 Order tracking with Santa's sleigh timeline
- 📜 Order history with one-click reorder

### Owner Features
- 📊 Dashboard with KPIs (orders, revenue, popular dishes)
- 📋 Real-time order management
- ✏️ Menu editor with availability toggle
- 🤖 AI Copy Assistant for menu descriptions

## 🛠️ Tech Stack

- **Frontend:** React 18 + TypeScript
- **Build Tool:** Vite
- **Styling:** TailwindCSS
- **Routing:** React Router DOM
- **State Management:** React Context API
- **Markdown Rendering:** react-markdown + remark-gfm

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🐳 Docker

### Build Image
```bash
docker build -t snowy-spoon-bistro .
```

### Run Container
```bash
docker run -d -p 3000:80 --name snowy-spoon-app snowy-spoon-bistro
```

### AWS ECR
The image is also available on AWS ECR:
```
820620315768.dkr.ecr.us-east-1.amazonaws.com/snowy-spoon-bistro:latest
```

## 📱 Screens

### Customer Screens (9)
1. Home / Landing Page (`/`)
2. Menu Categories (`/menu`)
3. Menu List (`/menu/:categoryId`)
4. Dish Detail (`/dish/:dishId`)
5. Cart (`/cart`)
6. Checkout (`/checkout`)
7. Order Confirmation (`/order/:orderId/confirmation`)
8. Order History (`/orders`)
9. AI Meal Elf (`/ai-meal-elf`)

### Owner Screens (3)
10. Owner Dashboard (`/owner`)
11. Orders Management (`/owner/orders`)
12. Menu Editor (`/owner/menu`)

## 🎨 Design System

### Colors
- **Christmas Red:** `#c41e3a`
- **Dark Red:** `#8b0000`
- **Christmas Green:** `#165b33`
- **Dark Green:** `#0d3d23`
- **Gold:** `#ffd700`
- **Cream:** `#fffaf0`

### Typography
- **Display Font:** Playfair Display (serif)
- **Body Font:** Nunito (sans-serif)

## 🤖 AI Features

1. **AI Meal Elf** - Personalized meal recommendations based on:
   - Number of people
   - Budget per person
   - Spice level preferences
   - Dietary restrictions
   - Additional notes

2. **AI Menu Copy Assistant** - Generate improved menu descriptions:
   - Make descriptions more appealing
   - Add Christmas/winter vibes
   - Translate to English/Chinese

## 📄 Deliverable

View the complete project deliverable at: `/deliverable.md` (or `http://localhost:3000/deliverable.md` when running)

## 🚀 Deployment

The application is containerized and ready for deployment to:
- AWS ECS
- AWS EKS
- Any Docker-compatible platform

## 📝 License

This project is part of a UI/UX Design course final project.

## 👨‍💻 Development

Developed with Cursor AI • December 2025

---

**Note:** This is a prototype application. AI features use mocked responses for demonstration purposes.

