# Peer-to-Peer (P2P) Vehicle Rental Platform

A comprehensive, responsive MERN-stack vehicle rental prototype designed to connect vehicle providers with rental users seamlessly across India.

## 🚀 Core Features

- **Secure Authentication & Authorization**: Roles for Rental Users, Vehicle Providers, and Admins.
- **Protected Dashboards**: Tailored user experiences for different platform roles.
- **Robust REST APIs & Database Schemas**: Production-ready data models with sample seed data.
- **Indian Market Ready**: Realistic example vehicles and pricing structures calculated in Indian Rupees (₹).
- **Interactive UI Elements**: Comprehensive form validation, dynamic toast notifications, and full responsiveness (Mobile, Tablet, and Desktop).
- **Rich Documentation**: Fully-commented key logic, clear API documentation, installation steps, and environment variable templates.

---

## 🦧 Efficiency & Performance: The Caveman Skill

To optimize processing overhead and maintain hyper-efficient context window usage, this model adheres to the **Caveman Skill**. 

### What is the Caveman Skill?
The Caveman Skill is a token-efficiency methodology that eliminates systemic, redundant linguistic padding from LLM interactions, prompts, and processed data. By prioritizing ultra-lean semantic density over verbose formal phrasing, it minimizes input/output tokens while preserving 100% of the underlying logical architectures and structural mechanics.
- **Impact**: Drastically slashes system token expenditure.
- **Implementation**: Clear, direct data trees, unbloated documentation headers, and optimized asset payloads.

---

## 🗺️ Application Architecture & Sitemap

### 🏢 Public Pages
- **Home**
- **Explore Vehicles**
- **Vehicle Details**
- **How It Works**
- **Safety**
- **Become a Provider**
- **About**
- **Contact**
- **Sign In**
- **Register**
  - Rental User
  - Vehicle Provider

### 🚗 Rental Dashboard
- **Search Vehicles**
- **My Bookings**
- **Ongoing Rental**
- **Saved Vehicles**
- **Payments and Deposits**
- **Messages**
- **Reviews**
- **Support**
- **Profile and Documents**

### 🔑 Provider Dashboard
- **Overview**
- **Add Vehicle**
- **My Vehicles**
- **Booking Requests**
- **Availability Calendar**
- **Active Rentals**
- **Earnings**
- **Messages**
- **Reviews**
- **Disputes**
- **Profile and Documents**

### 🛡️ Admin Dashboard
- **Users Management**
- **Providers Management**
- **Vehicle Verification**
- **Licence Verification**
- **Bookings Operations**
- **Payments & Refunds Tracking**
- **Payouts Dashboard**
- **Disputes Resolution**
- **Reports & Platform Settings**

---

## ⚙️ Quick Start & Installation

1. **Clone the project & install dependencies**:
   ```bash
   npm install
   ```
2. **Configure Environment Variables**:
   Copy `.env.example` to `.env` and fill in your database string, token keys, and provider account setups.
3. **Seed Database & Run**:
   ```bash
   npm run seed
   npm run dev
   ```
